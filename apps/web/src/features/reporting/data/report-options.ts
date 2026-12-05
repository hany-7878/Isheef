
import type {
  AbuseCategory,
  ReportingOption,
  ReportingSupportNeed,
} from "../types";

export const reportingOptions: ReportingOption[] = [
  {
    id: "self",
    title: "I want to report my experience",
    description: "I am experiencing something harmful and want to share it.",
    guidance:
      "You can share only what feels safe. You do not need to explain everything or prove what happened to ask for support.",
    icon: "user",
  },
  {
    id: "someone-else",
    title: "I am concerned about someone",
    description: "I witnessed abuse or am worried about another person.",
    guidance:
      "Share only what you know. Do not investigate, confront the suspected person, or expose the affected person's identity unnecessarily.",
    icon: "users",
  },
  {
    id: "child-safety",
    title: "I am concerned about a child",
    description: "A child may be experiencing abuse, neglect, exploitation, or danger.",
    guidance:
      "A child can ask for help without having to provide a detailed account. If possible, involve a safe and trusted adult or qualified child-protection professional.",
    icon: "baby",
  },
  {
    id: "disability-related",
    title: "I need disability-related support",
    description: "I need an accessible way to report or I am concerned about abuse involving a person with a disability.",
    guidance:
      "You can request accessible communication, additional time, an interpreter, or assistance from a person you trust.",
    icon: "accessibility",
  },
  {
    id: "unsure",
    title: "I am not sure what to report",
    description: "Something feels wrong, but I do not know how to describe it.",
    guidance:
      "You do not need to know the correct label. You can describe your concern in your own words or explore the learning resources first.",
    icon: "help-circle",
  },
];

export const abuseCategories: {
  id: AbuseCategory;
  title: string;
  description: string;
}[] = [
  {
    id: "physical",
    title: "Physical abuse",
    description: "Hitting, pushing, beating, choking, or causing physical injury.",
  },
  {
    id: "sexual",
    title: "Sexual abuse or exploitation",
    description: "Unwanted sexual contact, coercion, exploitation, or activity without consent.",
  },
  {
    id: "emotional",
    title: "Emotional abuse",
    description: "Humiliation, intimidation, threats, isolation, or repeated harmful treatment.",
  },
  {
    id: "psychological",
    title: "Psychological abuse",
    description: "Manipulation, fear, intimidation, or behaviour that harms someone's psychological well-being.",
  },
  {
    id: "economic",
    title: "Economic abuse",
    description: "Controlling money, taking someone's earnings, or preventing access to basic needs.",
  },
  {
    id: "verbal",
    title: "Verbal abuse",
    description: "Insults, degrading language, threats, or repeated verbal intimidation.",
  },
  {
    id: "digital",
    title: "Digital abuse",
    description: "Online threats, monitoring devices, account control, or sharing private images without consent.",
  },
  {
    id: "harassment",
    title: "Harassment",
    description: "Repeated unwanted behaviour, intimidation, or contact.",
  },
  {
    id: "stalking",
    title: "Stalking",
    description: "Repeatedly following, monitoring, or tracking someone without consent.",
  },
  {
    id: "coercive-control",
    title: "Coercive control",
    description: "A pattern of controlling someone's movement, relationships, choices, or freedom.",
  },
  {
    id: "neglect",
    title: "Neglect",
    description: "Failure to provide necessary care, protection, or basic needs.",
  },
  {
    id: "exploitation",
    title: "Exploitation",
    description: "Taking advantage of someone through force, deception, dependency, or vulnerability.",
  },
  {
    id: "discrimination",
    title: "Disability-related abuse or discrimination",
    description: "Abuse, exclusion, or harmful treatment connected to a person's disability.",
  },
  {
    id: "other",
    title: "Another experience",
    description: "Something harmful that is not listed here.",
  },
  {
    id: "unsure",
    title: "I am not sure",
    description: "I need help understanding what happened.",
  },
];

export const reportingSupportNeeds: ReportingSupportNeed[] = [
  {
    id: "immediate-safety",
    title: "Help with immediate safety",
    description: "I am worried about danger or further harm.",
  },
  {
    id: "medical",
    title: "Medical assistance",
    description: "I need healthcare or medical attention.",
  },
  {
    id: "psychological",
    title: "Psychological or emotional support",
    description: "I want someone qualified to listen and support me.",
  },
  {
    id: "child-protection",
    title: "Child protection",
    description: "I need help protecting a child.",
  },
  {
    id: "disability-access",
    title: "Accessible support",
    description: "I need communication or accessibility assistance.",
  },
  {
    id: "legal",
    title: "Legal information",
    description: "I want to understand my rights and possible options.",
  },
  {
    id: "safe-accommodation",
    title: "Safe accommodation",
    description: "I may need somewhere safer to stay.",
  },
  {
    id: "counselling",
    title: "Counselling",
    description: "I want ongoing emotional or psychological support.",
  },
  {
    id: "digital-safety",
    title: "Digital safety",
    description: "I need help with online abuse, threats, or monitoring.",
  },
  {
    id: "information-only",
    title: "Information only",
    description: "I want to understand my options before deciding.",
  },
];
