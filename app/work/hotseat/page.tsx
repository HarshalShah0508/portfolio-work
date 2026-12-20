import type { Metadata } from "next";
import { AppCaseStudyPage } from "@/components/work/app-case-study";
import { hotseat } from "@/lib/content/apps";

export const metadata: Metadata = {
  title: "HotSeat — interview practice built from your resume",
  description:
    "A live AI interview platform that parses your resume, asks questions only you could be asked, and follows up when an answer is vague. Voice, text and code graded as one response.",
  alternates: { canonical: "/work/hotseat" },
  openGraph: {
    type: "article",
    title: "HotSeat — interview practice built from your resume",
    description:
      "Live product, 70+ pre-launch users, 10 interview domains. Closed a prompt-injection vector carried inside uploaded resumes.",
  },
};

export default function HotSeat() {
  return <AppCaseStudyPage app={hotseat} />;
}
