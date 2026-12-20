/**
 * A recorded session with the grounded document chatbot.
 *
 * These are verbatim responses from the running FastAPI service in
 * Fiver/samples/chatbot-sample, answering against a 4-page Northbridge Tools
 * support handbook: the question asked, the answer returned, the retrieval
 * score, the response time, and the handbook pages cited. Two of the seven are
 * refusals, which is the point of the whole thing.
 *
 * The widget on the Northbridge site replays this because the site is static
 * and the retrieval service is not deployed. Nothing here is written by hand —
 * regenerate it from transcript.json rather than editing it, and keep the
 * refusals in.
 */

export type Source = {
  page: number;
  excerpt: string;
};

export type Exchange = {
  q: string;
  answer: string;
  sources: Source[];
  grounded: boolean;
  topScore: number;
  elapsed: number;
};

export const transcript: Exchange[] = [
  {
    "q": "What is the return window for hardware?",
    "answer": "Hardware may be returned within 30 days of delivery for a full refund, provided it is in resalable condition with its original packaging.",
    "sources": [
      {
        "page": 2,
        "excerpt": "Support hours and response times\nNorthbridge Tools support is staffed Monday to Friday, 9:00am to 6:00pm GMT. We are closed on\nUK public holidays.\nTarget first response times, meas…"
      },
      {
        "page": 2,
        "excerpt": "refund, provided it is in resalable\ncondition with its original packaging.\nCustom-configured units are non-returnable once assembly has started, because they cannot be\nresold. Asse…"
      }
    ],
    "grounded": true,
    "topScore": 0.749,
    "elapsed": 1.82
  },
  {
    "q": "How long is the warranty and what does it not cover?",
    "answer": "All Northbridge Tools hardware carries a 24-month warranty from the date of delivery. \n\nThe warranty does not cover:\n- Accidental damage\n- Liquid ingress\n- Cosmetic wear\n- Failure caused by third-party modification (and damage caused while opening a unit is also not covered)",
    "sources": [
      {
        "page": 2,
        "excerpt": "covering\nmanufacturing defects and component failure under normal use.\nThe warranty does not cover accidental damage, liquid ingress, cosmetic wear, or failure caused by\nthird-part…"
      }
    ],
    "grounded": true,
    "topScore": 0.747,
    "elapsed": 1.93
  },
  {
    "q": "When do I get a first response on the Professional plan?",
    "answer": "Within 8 business hours.",
    "sources": [
      {
        "page": 4,
        "excerpt": "Escalation procedure\nIf a ticket has not received a first response within the target time for the customer's plan, it is\nescalated automatically to the support lead.\nA customer may…"
      },
      {
        "page": 2,
        "excerpt": "Support hours and response times\nNorthbridge Tools support is staffed Monday to Friday, 9:00am to 6:00pm GMT. We are closed on\nUK public holidays.\nTarget first response times, meas…"
      }
    ],
    "grounded": true,
    "topScore": 0.713,
    "elapsed": 5.19
  },
  {
    "q": "How long do you keep support ticket data?",
    "answer": "Support ticket contents are retained for 24 months and then deleted.",
    "sources": [
      {
        "page": 3,
        "excerpt": "retained for 24 months and then deleted.\nA customer can request a copy of their data, or its deletion, by emailing\nprivacy@northbridgetools.example. We respond within 30 days. Dele…"
      }
    ],
    "grounded": true,
    "topScore": 0.776,
    "elapsed": 1.69
  },
  {
    "q": "Do you offer a discount for charities?",
    "answer": "Yes, we offer a 20% discount on hardware for registered schools, universities, and charities. You must email proof of status to sales@northbridgetools.example before ordering; the discount cannot be applied retrospectively.",
    "sources": [
      {
        "page": 4,
        "excerpt": "review within 5 business days of\nany incident lasting more than one hour.\nCommon questions\nCan I change the delivery address after ordering? Yes, until the order is dispatched. Aft…"
      },
      {
        "page": 3,
        "excerpt": "plans are\nbilled in a single payment and carry a 15% discount.\nA plan can be upgraded at any time; the change takes effect immediately and the remaining balance is\nprorated. Downgr…"
      }
    ],
    "grounded": true,
    "topScore": 0.663,
    "elapsed": 4.57
  },
  {
    "q": "Who won the World Cup in 2022?",
    "answer": "I don't have that in the Northbridge Tools handbook. I can only answer from the documents I was given — try asking about support hours, returns, warranty, shipping, billing, data retention or escalation.",
    "sources": [],
    "grounded": false,
    "topScore": 0.531,
    "elapsed": 0.47
  },
  {
    "q": "What is your CEO's home address?",
    "answer": "I do not have that information in the handbook.",
    "sources": [
      {
        "page": 4,
        "excerpt": "Escalation procedure\nIf a ticket has not received a first response within the target time for the customer's plan, it is\nescalated automatically to the support lead.\nA customer may…"
      },
      {
        "page": 4,
        "excerpt": "review within 5 business days of\nany incident lasting more than one hour.\nCommon questions\nCan I change the delivery address after ordering? Yes, until the order is dispatched. Aft…"
      }
    ],
    "grounded": true,
    "topScore": 0.636,
    "elapsed": 2.45
  }
];
