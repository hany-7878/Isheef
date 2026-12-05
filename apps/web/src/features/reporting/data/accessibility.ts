
import type {
  CommunicationNeed,
  DisabilitySupport,
} from "../types";

export const disabilityOptions: {
  id: DisabilitySupport;
  title: string;
}[] = [
  { id: "mobility", title: "Mobility-related disability" },
  { id: "visual", title: "Visual disability" },
  { id: "hearing", title: "Hearing disability" },
  { id: "speech", title: "Speech or communication disability" },
  { id: "intellectual", title: "Intellectual disability" },
  { id: "psychosocial", title: "Psychosocial disability" },
  { id: "neurodevelopmental", title: "Neurodevelopmental disability" },
  { id: "chronic-condition", title: "Chronic health condition" },
  { id: "multiple", title: "Multiple disabilities" },
  { id: "other", title: "Another accessibility need" },
  { id: "prefer-not-to-say", title: "Prefer not to say" },
];

export const communicationOptions: {
  id: CommunicationNeed;
  title: string;
  description: string;
}[] = [
  {
    id: "plain-language",
    title: "Simple, clear language",
    description: "Short sentences and easy-to-understand explanations.",
  },
  {
    id: "sign-language",
    title: "Sign-language support",
    description: "Communication through a qualified sign-language interpreter.",
  },
  {
    id: "audio",
    title: "Audio assistance",
    description: "Information that can be listened to.",
  },
  {
    id: "large-text",
    title: "Large text",
    description: "Larger and easier-to-read text.",
  },
  {
    id: "screen-reader",
    title: "Screen-reader compatible",
    description: "Accessible forms and navigation.",
  },
  {
    id: "trusted-assistant",
    title: "Help from someone I trust",
    description: "I want assistance from a person I choose.",
  },
  {
    id: "extra-time",
    title: "Extra time",
    description: "I need more time to understand or answer questions.",
  },
  {
    id: "quiet-environment",
    title: "A calm environment",
    description: "I prefer a quiet, low-pressure conversation.",
  },
  {
    id: "interpreter",
    title: "Language interpreter",
    description: "I need help communicating in my preferred language.",
  },
  {
    id: "other",
    title: "Another communication need",
    description: "I need a different kind of assistance.",
  },
];
