"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { transcript, type Exchange } from "@/lib/content/support-transcript";

/**
 * Support chat widget.
 *
 * The thing being demonstrated is not "a chatbot" — it is a chatbot that
 * refuses. Every answer carries the handbook page it came from, the retrieval
 * score that let it through, and how long it took; a question the handbook
 * does not cover is declined in a visually distinct way rather than answered
 * plausibly.
 *
 * Answers come from `/api/chat`, which embeds the question, ranks the
 * handbook, and either refuses on the retrieval score alone or asks the model
 * to answer from the retrieved passages.
 *
 * When that endpoint reports `fallback` — no key configured, daily budget
 * spent, provider down — the widget replays `lib/content/support-transcript.ts`
 * instead, a verbatim recording of the same service. The page degrades to
 * something real rather than to an error, and every answer states which mode
 * produced it. Labelling a recorded answer "live" would be a lie in the one
 * component whose whole pitch is that it does not tell you things that are
 * not true.
 */

type Answer = {
  answer: string;
  sources: Exchange["sources"];
  grounded: boolean;
  topScore: number;
  elapsed: number;
  mode: "live" | "recorded";
};

type Turn =
  | { role: "user"; text: string }
  | { role: "bot"; answer: Answer }
  | { role: "unavailable"; text: string }
  | { role: "error"; text: string };

type ChatResponse =
  | {
      status: "live";
      answer: string;
      sources: Exchange["sources"];
      grounded: boolean;
      topScore: number;
      elapsed: number;
    }
  | { status: "fallback"; reason: string }
  | { error: string };

const UNAVAILABLE =
  "The live service is not answering right now, and this question is not in the recorded session the page falls back to. The suggested questions below still work.";

function Sparkle() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 3.5l1.8 4.9 4.9 1.8-4.9 1.8L12 16.9l-1.8-4.9-4.9-1.8 4.9-1.8L12 3.5Z" />
      <path d="M18.5 15l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4Z" opacity="0.6" />
    </svg>
  );
}

function Typing() {
  return (
    <span className="inline-flex items-center gap-1 py-1" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

function SourceList({
  sources,
  grounded,
}: {
  sources: Exchange["sources"];
  grounded: boolean;
}) {
  const [openPage, setOpenPage] = useState<number | null>(null);

  if (!grounded || sources.length === 0) return null;

  return (
    <div className="mt-3 border-t border-line pt-3">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
        From the handbook
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {sources.map((source, i) => (
          <button
            key={`${source.page}-${i}`}
            type="button"
            onClick={() => setOpenPage(openPage === i ? null : i)}
            aria-expanded={openPage === i}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[0.65rem] transition-colors",
              openPage === i
                ? "border-accent bg-accent text-on-accent"
                : "border-line text-muted hover:border-accent hover:text-accent",
            )}
          >
            page {source.page}
          </button>
        ))}
      </div>
      {openPage !== null ? (
        <p className="mt-2 border-l-2 border-accent pl-3 font-mono text-[0.68rem] leading-relaxed text-muted">
          {sources[openPage].excerpt}
        </p>
      ) : null}
    </div>
  );
}

/** Look the question up in the recording. Used only when the API falls back. */
function recorded(question: string): Answer | null {
  const match = transcript.find(
    (item) =>
      item.q.toLowerCase() === question.toLowerCase() ||
      item.q.toLowerCase().includes(question.toLowerCase()),
  );
  if (!match) return null;

  return {
    answer: match.answer,
    sources: match.sources,
    grounded: match.grounded,
    topScore: match.topScore,
    elapsed: match.elapsed,
    mode: "recorded",
  };
}

export function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState("");

  const panelId = useId();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest turn in view without yanking the whole page around.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns, thinking]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;

    setDraft("");
    setTurns((prev) => [...prev, { role: "user", text: trimmed }]);
    setThinking(true);

    const append = (turn: Turn) => {
      setThinking(false);
      setTurns((prev) => [...prev, turn]);
    };

    const replayRecorded = () => {
      const hit = recorded(trimmed);
      append(hit ? { role: "bot", answer: hit } : { role: "unavailable", text: UNAVAILABLE });
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const payload = (await response.json()) as ChatResponse;

      if ("error" in payload) {
        append({ role: "error", text: payload.error });
        return;
      }

      if (payload.status === "fallback") {
        replayRecorded();
        return;
      }

      append({
        role: "bot",
        answer: {
          answer: payload.answer,
          sources: payload.sources,
          grounded: payload.grounded,
          topScore: payload.topScore,
          elapsed: payload.elapsed,
          mode: "live",
        },
      });
    } catch {
      replayRecorded();
    }
  }

  const unasked = transcript.filter(
    (item) => !turns.some((turn) => turn.role === "user" && turn.text === item.q),
  );

  return (
    <>
      {/* Launcher -------------------------------------------------------- */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        /* The text label is hidden below the sm breakpoint, which would
           otherwise leave the button with no accessible name on a phone. */
        aria-label={open ? "Close the support assistant" : "Ask the handbook"}
        className={cn(
          "fixed bottom-5 right-5 z-50 inline-flex h-14 items-center gap-2.5 rounded-full bg-accent px-5 text-sm font-medium text-on-accent shadow-lg transition-transform duration-200 hover:scale-[1.03]",
          open && "scale-95",
        )}
      >
        <Sparkle />
        <span className="hidden sm:inline">
          {open ? "Close" : "Ask the handbook"}
        </span>
      </button>

      {/* Panel ----------------------------------------------------------- */}
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Support assistant"
          className="fixed bottom-24 right-5 z-50 flex max-h-[min(34rem,calc(100vh-8rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-card border border-line bg-surface shadow-2xl"
        >
          <div className="border-b border-line bg-surface-2 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Support assistant</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Answers from the Northbridge support handbook only. It cites the
              page, and it declines anything the handbook does not cover.
            </p>
          </div>

          <div ref={logRef} className="flex-1 overflow-y-auto px-5 py-4">
            {turns.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted">
                Ask about returns, the warranty, response times, or data
                retention. Or try to make it answer something it should not.
              </p>
            ) : null}

            <div className="flex flex-col gap-4">
              {turns.map((turn, i) => {
                if (turn.role === "user") {
                  return (
                    <p
                      key={i}
                      className="self-end rounded-2xl rounded-br-sm bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-on-accent"
                    >
                      {turn.text}
                    </p>
                  );
                }

                if (turn.role === "error") {
                  return (
                    <p
                      key={i}
                      role="alert"
                      className="rounded-2xl rounded-bl-sm border border-line bg-surface-2 px-3.5 py-3 text-sm leading-relaxed text-muted"
                    >
                      {turn.text}
                    </p>
                  );
                }

                if (turn.role === "unavailable") {
                  return (
                    <div
                      key={i}
                      className="rounded-2xl rounded-bl-sm border border-dashed border-accent-2 bg-surface-2 px-3.5 py-3"
                    >
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent-2">
                        Service unavailable
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {turn.text}
                      </p>
                    </div>
                  );
                }

                const { answer } = turn;
                return (
                  <div
                    key={i}
                    className={cn(
                      "rounded-2xl rounded-bl-sm px-3.5 py-3",
                      answer.grounded
                        ? "bg-surface-2"
                        : "border border-dashed border-accent-2 bg-surface-2",
                    )}
                  >
                    {!answer.grounded ? (
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent-2">
                        Not in the handbook — declined
                      </p>
                    ) : null}

                    <p
                      className={cn(
                        "whitespace-pre-line text-sm leading-relaxed",
                        answer.grounded ? "text-ink" : "mt-1.5 text-muted",
                      )}
                    >
                      {answer.answer}
                    </p>

                    <SourceList sources={answer.sources} grounded={answer.grounded} />

                    <p className="mt-2.5 font-mono text-[0.6rem] text-muted">
                      {answer.mode === "live" ? "live" : "recorded"} · match{" "}
                      {answer.topScore.toFixed(3)} · {answer.elapsed.toFixed(2)}s
                      {answer.grounded ? "" : " · below threshold"}
                    </p>
                  </div>
                );
              })}

              {thinking ? (
                <div className="self-start rounded-2xl rounded-bl-sm bg-surface-2 px-3.5 py-2">
                  <Typing />
                </div>
              ) : null}
            </div>

            {unasked.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {unasked.slice(0, 3).map((item) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => ask(item.q)}
                    className="rounded-full border border-line px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {item.q}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void ask(draft);
            }}
            className="flex items-center gap-2 border-t border-line px-4 py-3"
          >
            <label htmlFor={`${panelId}-input`} className="sr-only">
              Ask a question about the handbook
            </label>
            <input
              id={`${panelId}-input`}
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={300}
              placeholder="Ask about returns, warranty, data…"
              className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim() || thinking}
              className="inline-flex h-9 items-center justify-center rounded-full bg-accent px-4 text-xs font-medium text-on-accent transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              Ask
            </button>
          </form>

          <p className="border-t border-line bg-surface-2 px-4 py-2.5 text-[0.65rem] leading-relaxed text-muted">
            Retrieval over a four-page handbook. Each answer is labelled live or
            recorded, and the match score is the real one either way.
          </p>
        </div>
      ) : null}
    </>
  );
}
