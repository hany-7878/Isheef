
import type { ReferralSource } from "../types";

export const referralSources: {
  id: ReferralSource;
  title: string;
}[] = [
  { id: "friend-family", title: "Friend or family member" },
  { id: "community", title: "Community member" },
  { id: "school", title: "School or educational institution" },
  { id: "health-facility", title: "Health facility" },
  { id: "social-media", title: "Social media" },
  { id: "radio-tv", title: "Radio or television" },
  { id: "website", title: "ISHEEF website" },
  { id: "organization", title: "Support organization" },
  { id: "other", title: "Other" },
  { id: "prefer-not-to-say", title: "Prefer not to say" },
];

export const reportingSafetyGuidance = [
  {
    title: "You do not need to prove abuse",
    description:
      "A person can raise a concern without having photographs, documents, witnesses, or other evidence.",
  },
  {
    title: "Children need a protected pathway",
    description:
      "Do not require a child to provide a detailed account, confront the suspected person, or contact an unsafe guardian.",
  },
  {
    title: "Respect mental health and disability",
    description:
      "Offer accessible communication, additional time, and appropriate support. Never assume someone cannot make decisions because of a disability or mental health condition.",
  },
  {
    title: "Respect consent and privacy",
    description:
      "Explain what information is collected, who can access it, and what happens before sharing information with another organization.",
  },
  {
    title: "Never promise absolute confidentiality",
    description:
      "Explain any safeguarding or legal limits to confidentiality before collecting sensitive information.",
  },
];
