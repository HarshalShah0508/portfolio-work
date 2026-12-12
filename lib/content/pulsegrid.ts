import type { FaqItem } from "@/components/ui/faq";
import type { Plan } from "@/components/ui/pricing";
import type { Logo } from "@/components/ui/logos";

export const nav = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  badge: "Now with session replay",
  title: "Know which features actually get used.",
  blurb:
    "Pulsegrid turns raw product events into answers your team can act on — without a data analyst, a warehouse, or a six-week integration.",
  primary: "Start free trial",
  secondary: "Watch 2-min demo",
  note: "Free for 30 days · No credit card · SOC 2 Type II",
};

export const logos: Logo[] = [
  { name: "Northbeam", mark: "circle" },
  { name: "Clearloop", mark: "ring" },
  { name: "Tessera", mark: "triangle" },
  { name: "Highmark", mark: "bars" },
  { name: "Voltline", mark: "slash" },
  { name: "Parcelhq", mark: "square" },
];

export const stats = [
  { value: "2.4B", label: "events processed monthly" },
  { value: "180ms", label: "median query response" },
  { value: "4,100+", label: "product teams onboarded" },
  { value: "99.98%", label: "uptime over 12 months" },
];

export const features = [
  {
    icon: "funnel" as const,
    title: "Funnels that explain themselves",
    body: "Drop in any sequence of events and get a funnel in seconds. Pulsegrid flags the step where users leave and shows you the five properties most correlated with dropping off.",
  },
  {
    icon: "cohort" as const,
    title: "Retention by cohort, not by vibe",
    body: "Compare week-one retention across signup sources, plans, and feature adoption. Every chart is a filter away from the exact user list behind it.",
  },
  {
    icon: "replay" as const,
    title: "Replay the session behind the number",
    body: "Click any data point to watch what the user actually did. Console errors, rage clicks, and network failures are marked on the timeline.",
  },
  {
    icon: "alert" as const,
    title: "Alerts that fire before churn does",
    body: "Set thresholds on any metric and route them to Slack, PagerDuty, or a webhook. Anomaly detection learns your weekly seasonality in 14 days.",
  },
  {
    icon: "sql" as const,
    title: "Drop to SQL whenever you need it",
    body: "Every chart has a Show SQL button. Edit the query, save it as a tile, and share the dashboard. No separate BI seat required.",
  },
  {
    icon: "shield" as const,
    title: "Privacy controls that pass review",
    body: "Field-level redaction, EU data residency, and per-property access rules. Your security questionnaire is mostly answered already.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Install the SDK",
    body: "One npm package and one init call. Autocapture picks up pageviews, clicks, and form submits on day one, so you get data before you have defined a single custom event.",
    code: `npm i @pulsegrid/sdk

import { pulse } from "@pulsegrid/sdk";

pulse.init({ key: process.env.PULSE_KEY });`,
  },
  {
    n: "02",
    title: "Name the moments that matter",
    body: "Define the handful of events that represent real value in your product — activated, invited teammate, first export. Pulsegrid builds the funnels and retention curves around them automatically.",
    code: `pulse.track("workspace_created", {
  plan: "pro",
  seats: 4,
  source: "onboarding",
});`,
  },
  {
    n: "03",
    title: "Ship the fix, watch the line move",
    body: "Every release is annotated on every chart. When a number moves, you can see which deploy it moved after and which cohort it moved for.",
    code: `pulse.annotate({
  type: "release",
  version: "2024.11.3",
  note: "New onboarding checklist",
});`,
  },
];

export const testimonial = {
  quote:
    "We had six months of events sitting in a warehouse nobody queried. Pulsegrid gave the whole product team answers in an afternoon. Our activation rate is up 23% because we finally knew which step was broken.",
  name: "Marguerite Osei",
  role: "VP Product, Clearloop",
  initials: "MO",
};

export const plans: Plan[] = [
  {
    name: "Starter",
    blurb: "For small teams putting their first product metrics in place.",
    monthly: 49,
    annual: 39,
    cta: "Start free trial",
    features: [
      "Up to 1M events per month",
      "Unlimited dashboards and charts",
      "Funnels, retention, and trends",
      "3 seats included",
      "90-day data history",
    ],
  },
  {
    name: "Growth",
    blurb: "For product teams running weekly experiments.",
    monthly: 199,
    annual: 159,
    featured: true,
    cta: "Start free trial",
    features: [
      "Up to 20M events per month",
      "Session replay and error tracking",
      "Anomaly alerts to Slack and PagerDuty",
      "Unlimited seats",
      "2-year data history",
      "SQL access and scheduled exports",
    ],
  },
  {
    name: "Scale",
    blurb: "For companies with compliance teams and procurement cycles.",
    monthly: 640,
    annual: 512,
    cta: "Talk to sales",
    features: [
      "Custom event volume",
      "EU or US data residency",
      "SSO, SCIM, and audit logs",
      "Field-level PII redaction",
      "99.99% uptime SLA",
      "Named support engineer",
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    q: "How long does it take to get our first chart?",
    a: "Most teams see live data within fifteen minutes. Autocapture starts collecting pageviews and clicks as soon as the SDK initialises, so you have funnels to look at before you have written any custom events.",
  },
  {
    q: "Do we need to move off our warehouse?",
    a: "No. Pulsegrid runs alongside it. You can stream events to both, and the SQL tab queries the same tables your analysts already use, so numbers do not disagree between tools.",
  },
  {
    q: "What happens when we exceed our event limit?",
    a: "Nothing breaks. We keep collecting, flag the overage in the billing page, and give you a week to either upgrade or adjust sampling. We never silently drop data.",
  },
  {
    q: "Is session replay going to slow our app down?",
    a: "The recorder is 19kb gzipped, loads after first paint, and batches uploads during idle time. It is off by default on any route you exclude, and respects Do Not Track.",
  },
  {
    q: "Can we self-host?",
    a: "Scale customers can run Pulsegrid in their own VPC on AWS or GCP. You get the same container images we run, plus a Terraform module and upgrade support.",
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: ["Funnels", "Retention", "Session replay", "Alerts", "SQL console"],
  },
  {
    title: "Developers",
    links: ["Documentation", "SDK reference", "Changelog", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Security", "Privacy"],
  },
];
