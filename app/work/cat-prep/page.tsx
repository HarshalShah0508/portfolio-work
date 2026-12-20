import type { Metadata } from "next";
import { AppCaseStudyPage } from "@/components/work/app-case-study";
import { catPrep } from "@/lib/content/apps";

export const metadata: Metadata = {
  title: "Adaptive test prep driven by a weak-concept ledger",
  description:
    "Most test-prep products chart your weak areas and change nothing. Here the ledger weights question selection from the first mock test onward. FastAPI, PostgreSQL, Gemini.",
  alternates: { canonical: "/work/cat-prep" },
  openGraph: {
    type: "article",
    title: "Adaptive test prep driven by a weak-concept ledger",
    description:
      "The weak-concept ledger drives question selection, not just a chart. Onboarding calibrates before failure rather than after it.",
  },
};

export default function CatPrep() {
  return <AppCaseStudyPage app={catPrep} />;
}
