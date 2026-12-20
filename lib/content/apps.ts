/**
 * The two deployed applications.
 *
 * `demo` is the only part that changes once the services are live: fill in the
 * URL and the seeded credentials and the case-study pages switch from "not
 * deployed yet" to a working demo block. Nothing else needs editing, and no
 * page ever renders a dead link to a service that does not exist.
 *
 * Every figure below comes from a test suite in the relevant repository. If a
 * number here cannot be traced to a passing test, it does not belong here.
 */

export type Demo = {
  /** Live URL. Empty until the service is deployed. */
  url: string;
  /** Seeded login a visitor can actually use. Empty until seeded. */
  email: string;
  password: string;
  /**
   * Render's free tier sleeps after 15 minutes. Where true, the page warns
   * the visitor instead of letting the first click look like a hang.
   */
  sleeps: boolean;
  note?: string;
};

export type AppCaseStudy = {
  slug: string;
  name: string;
  category: string;
  /** Omitted where the source is not public. */
  repo?: string;
  title: string;
  lede: string[];
  demo: Demo;
  evidence: { test: string; detail: string; outcome: string }[];
  decisions: { title: string; body: string }[];
  stack: { k: string; v: string }[];
  limits: string[];
};

export const catPrep: AppCaseStudy = {
  slug: "cat-prep",
  name: "CAT Prep Platform",
  category: "Adaptive testing · FastAPI, PostgreSQL, Gemini",
  repo: "https://github.com/HarshalShah0508/cat-prep-platform",
  title: "A weak-concept ledger that actually changes the next test.",
  lede: [
    "Every test-prep product shows you a chart of your weak areas. Almost none of them do anything with it — the next mock test is the same mock test, and the chart is decoration.",
    "Here the ledger is wired into question selection from the first test onward. Score badly on a concept and it appears more often, weighted, until it stops being weak.",
  ],
  demo: {
    url: "https://cat-prep-nu.vercel.app",
    email: "demo@catprep.example",
    password: "CatPrepDemo2026",
    sleeps: true,
    note: "A pre-verified student account. Signup is unavailable here because it sends an email OTP and no mail provider is attached, so this account was written straight to the database. It starts with no test history — run a mock test and the weak-concept ledger begins filling from the first one, which is the thing worth watching.",
  },
  evidence: [
    {
      test: "Weak-concept weighting",
      detail: "Mock test generation reads the per-student ledger",
      outcome:
        "Question selection is biased toward concepts the student has got wrong, from the first test rather than after an arbitrary warm-up period.",
    },
    {
      test: "Onboarding calibration",
      detail: "Academic background sets the initial section weighting",
      outcome:
        "An engineering student and a humanities student do not get the same first test. Calibration happens before failure rather than being inferred from it.",
    },
    {
      test: "Blended question sources",
      detail: "Real past-paper questions seeded alongside generated ones",
      outcome:
        "Past papers from 2020 to 2023 across VARC and DILR are loaded from seed scripts, so a mock is not entirely synthetic.",
    },
    {
      test: "One dashboard",
      detail: "Mock performance and interview readiness on a single trajectory",
      outcome:
        "The two halves of the product are shown together rather than as two disconnected tools with separate scores.",
    },
  ],
  decisions: [
    {
      title: "The ledger drives selection, not just display",
      body: "A weak-areas chart that does not change what you are asked next is a progress bar with extra steps. The weighting is applied at question-selection time.",
    },
    {
      title: "Interview practice sits beside the mock tests",
      body: "Personal interview readiness and test performance surface on one dashboard, because a candidate preparing for both is one person with one timeline.",
    },
    {
      title: "Deferred features are written down",
      body: "The repository keeps an explicit list of what was left out and why — the WAT module, institute-specific interview personas, real percentile calibration. Scope that is deliberately deferred is not the same as scope that was forgotten.",
    },
    {
      title: "Optional integrations no longer block startup",
      body: "Google sign-in and transactional email used to be required before the service would boot at all. They are now checked at the point of use, so a deployment without them runs and only those two features report themselves unavailable.",
    },
  ],
  stack: [
    { k: "API", v: "FastAPI, SQLAlchemy, Alembic, PostgreSQL" },
    { k: "Frontend", v: "React and Vite, seventeen screens" },
    { k: "Generation", v: "Google Gemini for questions and interview prompts" },
    { k: "Schema", v: "Seventeen migrations, seeded past-paper question banks" },
  ],
  limits: [
    "The API sleeps when idle. A measured cold start took twenty seconds; allow up to a minute before deciding it is broken. The frontend itself is static and always instant — it is the first data request that waits.",
    "Google sign-in and email are not configured here, so signup and password reset do not work. Use the seeded account above.",
    "Percentile figures are illustrative. Real percentile calibration needs a real candidate population, and the repository says so rather than implying otherwise.",
  ],
};

/**
 * HotSeat is the only entry here that is a real product with real users
 * rather than a portfolio build, so every claim is either visible on
 * hotseatai.in today or already published on the engineering portfolio.
 * Nothing on this page was written to sound good — if a number is here, it
 * is one Harshal has already stated publicly and stands behind.
 */
export const hotseat: AppCaseStudy = {
  slug: "hotseat",
  name: "HotSeat",
  category: "Live product · FastAPI, React, PostgreSQL",
  title: "An interview platform that reads your actual resume, then digs in.",
  lede: [
    "Generic mock-interview tools ask a generic candidate generic questions. HotSeat parses the PDF you upload — your projects, your stack, the thing you claim you scaled last summer — and asks questions that could only be put to you.",
    "Answer weakly and it does not move on politely. It follows up on the specific claim, the way a sharp interviewer would. Voice, written notes and code written in a real editor are graded together as one response.",
  ],
  demo: {
    url: "https://hotseatai.in",
    email: "",
    password: "",
    sleeps: false,
    note: "A live product in beta, not a demo build. Sign up free, upload a resume, and take a full interview — no credentials needed from me.",
  },
  evidence: [
    {
      test: "Prompt injection through an uploaded resume",
      detail: "A resume PDF can carry text the candidate cannot see but the model can",
      outcome:
        "Found during development: a resume could carry instructions the model would follow. Closed with visibility-aware PDF sanitisation, so invisible text never reaches the prompt.",
    },
    {
      test: "Resume-to-job-description matching",
      detail: "Deterministic keyword and fuzzy matching, with scoped LLM verification only for quoted evidence",
      outcome:
        "Reproducible and auditable rather than one opaque model judgment — a match can be traced to the line that justified it, and an ATS-compatibility score is kept separate.",
    },
    {
      test: "Three answer modes, one score",
      detail: "Spoken answer, typed notes, and code written in a six-language live sandbox",
      outcome:
        "Combined into a single AI-scored submission validated against verified source evidence, instead of three disconnected scores the candidate has to reconcile.",
    },
    {
      test: "In front of real users",
      detail: "Live at hotseatai.in with 70+ pre-launch users across 10 interview domains",
      outcome:
        "Shipped, not prototyped — JWT auth, secure REST APIs for upload, generation and history, running on Render and Neon.",
    },
  ],
  decisions: [
    {
      title: "The injection vector was the interesting bug",
      body: "A resume is an untrusted document that a model is asked to read carefully. White text on a white background is invisible to the recruiter and perfectly legible to the parser. Sanitising by visibility rather than by content is what actually closes it.",
    },
    {
      title: "Matching is deterministic first, model second",
      body: "Keyword and fuzzy matching run first and are reproducible. The model is scoped to verifying quoted evidence, so a candidate can be shown why something matched. A single opaque judgment would be easier to build and impossible to argue with.",
    },
    {
      title: "Follow-ups are triggered by score, not by script",
      body: "Dropping below the bar on an answer is what provokes a targeted follow-up on that specific claim. A fixed question list cannot do that, and it is the difference between a quiz and an interview.",
    },
    {
      title: "Beta is stated on the page",
      body: "The site says features and scoring are still being tuned, in the footer and in the header badge, rather than implying a finished product.",
    },
  ],
  stack: [
    { k: "API", v: "FastAPI, PostgreSQL, JWT auth, Docker" },
    { k: "Frontend", v: "React, Monaco editor with real execution" },
    { k: "Hosting", v: "Render and Neon, on a custom domain" },
    { k: "Scope", v: "10 interview domains — software, finance, consulting, sales, marketing" },
  ],
  limits: [
    "It is in beta and says so on the page. Scoring is still being tuned, and the product does not pretend otherwise.",
    "The source is not public, so unlike the other work here you cannot read the code — what you can do instead is use it.",
    "The user figure is pre-launch. It is a real number of real people, not a revenue or retention claim, and it is not presented as one.",
  ],
};

export const apps: AppCaseStudy[] = [hotseat, catPrep];
