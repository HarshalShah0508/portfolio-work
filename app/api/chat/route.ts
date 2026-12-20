import { NextResponse } from "next/server";
import {
  CHAT_MODEL,
  EMBED_MODEL,
  MAX_OUTPUT_TOKENS,
  REFUSAL,
  TEMPERATURE,
  retrieve,
  systemInstruction,
} from "@/lib/chatbot/retrieval";

/**
 * Live endpoint for the grounded support chatbot.
 *
 * Ported from `Fiver/samples/chatbot-sample/app.py`. The retrieval and prompt
 * behaviour lives in `lib/chatbot/retrieval.ts`; this file owns the two Gemini
 * calls, the abuse controls, and the fallback contract with the widget.
 *
 * The fallback matters more than it looks. This route never throws a 500 at
 * the widget: a missing key, a spent daily budget, or a provider outage all
 * return `{ status: "fallback" }`, and the widget replays the recorded
 * session instead. The recording is real output from this same service, so a
 * degraded page is still showing the truth — it just stops being interactive.
 */

const GEMINI = "https://generativelanguage.googleapis.com/v1beta/models";

/** A question longer than this is padding, an injection attempt, or both. */
const MAX_QUESTION_CHARS = 300;

const RATE_LIMIT = { questions: 8, windowMs: 10 * 60 * 1000 };

/** Bounds the worst case for the day if someone scripts against the endpoint. */
const DAILY_CAP = 300;

/**
 * Counters live in the instance's memory. They are therefore per-instance and
 * reset on redeploy, so a determined attacker spreading across cold starts can
 * exceed the daily cap. That is a real hole and it is accepted on purpose: the
 * honest fix is a shared store, and standing up Redis for a portfolio demo
 * costs more than the traffic it would protect. The output ceiling and the
 * pre-model refusal keep the worst case small regardless.
 */
const hits = new Map<string, number[]>();
const day = { date: "", count: 0 };

function overDailyCap(): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (day.date !== today) {
    day.date = today;
    day.count = 0;
  }
  if (day.count >= DAILY_CAP) return true;
  day.count += 1;
  return false;
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);

  if (recent.length >= RATE_LIMIT.questions) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(key);
    }
  }

  return false;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function fallback(reason: string) {
  return NextResponse.json({ status: "fallback", reason });
}

/** Retry transient provider failures rather than degrading on a blip. */
async function withRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const message = String(error);
      const transient = ["429", "503", "500", "deadline"].some((code) =>
        message.includes(code),
      );
      if (!transient || attempt === attempts - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2 ** attempt * 1000));
    }
  }

  throw lastError;
}

async function embed(question: string, key: string): Promise<number[]> {
  const response = await fetch(`${GEMINI}/${EMBED_MODEL}:embedContent?key=${key}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: `models/${EMBED_MODEL}`,
      content: { parts: [{ text: question }] },
      taskType: "RETRIEVAL_QUERY",
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) throw new Error(`embed ${response.status}`);

  const payload = (await response.json()) as { embedding?: { values?: number[] } };
  const values = payload.embedding?.values;

  // The index was built at 3072 dimensions. A shorter vector means the model
  // defaulted differently and every score would be meaningless.
  if (!values?.length) throw new Error("embed returned no vector");

  return values;
}

async function generate(
  question: string,
  context: string,
  key: string,
): Promise<string> {
  const response = await fetch(`${GEMINI}/${CHAT_MODEL}:generateContent?key=${key}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction(context) }] },
      contents: [{ role: "user", parts: [{ text: question }] }],
      generationConfig: {
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        temperature: TEMPERATURE,
        // 2.5 Flash reasons before answering by default, and those tokens come
        // out of the same 450-token ceiling the Python service used — which
        // can leave a MAX_TOKENS finish and an empty answer. This is
        // extractive question answering over four short passages; there is
        // nothing to reason about, so the budget is spent on the answer.
        thinkingConfig: { thinkingBudget: 0 },
      },
    }),
    signal: AbortSignal.timeout(25000),
  });

  if (!response.ok) throw new Error(`generate ${response.status}`);

  const payload = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };

  const text = payload.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!text) throw new Error("generate returned no text");

  return text;
}

export async function POST(request: Request) {
  // Request validation runs before the key check on purpose: a malformed or
  // oversized request is the client's error whether or not this deployment
  // has a key, and answering it with "fallback" would hide a real bug.
  let body: { message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const question = typeof body.message === "string" ? body.message.trim() : "";

  if (!question) {
    return NextResponse.json({ error: "Ask something first." }, { status: 400 });
  }

  if (question.length > MAX_QUESTION_CHARS) {
    return NextResponse.json(
      {
        error: `Keep it under ${MAX_QUESTION_CHARS} characters — this is a demo, and a question that long is usually someone testing the limits.`,
      },
      { status: 400 },
    );
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) return fallback("no key configured");

  if (rateLimited(clientIp(request))) {
    return NextResponse.json(
      { error: "That is a lot of questions. Give it ten minutes." },
      { status: 429 },
    );
  }

  if (overDailyCap()) return fallback("daily cap reached");

  const started = Date.now();

  let embedding: number[];
  try {
    embedding = await withRetry(() => embed(question, key));
  } catch {
    return fallback("embedding failed");
  }

  const result = retrieve(embedding);
  const elapsed = () => Number(((Date.now() - started) / 1000).toFixed(2));

  // Refused on retrieval alone. No model call happens, so this costs one
  // embedding and nothing else.
  if (!result.grounded) {
    return NextResponse.json({
      status: "live",
      answer: REFUSAL,
      sources: [],
      grounded: false,
      topScore: Number(result.topScore.toFixed(3)),
      elapsed: elapsed(),
    });
  }

  let answer: string;
  try {
    answer = await withRetry(() => generate(question, result.context, key));
  } catch {
    return fallback("generation failed");
  }

  return NextResponse.json({
    status: "live",
    answer,
    sources: result.sources,
    grounded: true,
    topScore: Number(result.topScore.toFixed(3)),
    elapsed: elapsed(),
  });
}
