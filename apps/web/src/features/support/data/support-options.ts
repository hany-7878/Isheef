import type {
  AbuseType,
  SupportOption,
} from "@/features/support/types";

export const abuseTypes: {
  id: AbuseType;
  title: string;
  description: string;
}[] = [
  {
    id: "physical",
    title: "Physical Abuse",
    description: "Hitting, pushing, beating, choking, or other physical harm.",
  },
  {
    id: "emotional",
    title: "Emotional or Psychological Abuse",
    description: "Threats, intimidation, humiliation, isolation, or controlling behaviour.",
  },
  {
    id: "sexual",
    title: "Sexual Abuse",
    description: "Unwanted sexual contact, pressure, exploitation, or activity without consent.",
  },
  {
    id: "economic",
    title: "Economic Abuse",
    description: "Controlling money, preventing someone from working, or withholding basic needs.",
  },
  {
    id: "digital",
    title: "Digital Abuse",
    description: "Monitoring devices, online threats, sharing private images, or controlling accounts.",
  },
  {
    id: "verbal",
    title: "Verbal Abuse",
    description: "Insults, degrading language, threats, or repeated intimidation.",
  },
  {
    id: "coercive-control",
    title: "Coercive Control",
    description: "A repeated pattern of controlling someone's choices, movements, relationships, or freedom.",
  },
  {
    id: "harassment",
    title: "Harassment or Stalking",
    description: "Repeated unwanted contact, following, intimidation, or threats.",
  },
  {
    id: "child-abuse",
    title: "Child Abuse",
    description: "Physical, emotional, or sexual harm, exploitation, or abuse involving a child.",
  },
  {
    id: "neglect",
    title: "Neglect",
    description: "Failure to provide necessary care, protection, or basic needs.",
  },
  {
    id: "other",
    title: "Another Experience",
    description: "Something harmful that does not fit the categories above.",
  },
  {
    id: "unsure",
    title: "I'm Not Sure",
    description: "I need help understanding what I am experiencing.",
  },
];

export const supportOptions: SupportOption[] = [
  {
    id: "safety",
    title: "Immediate Safety",
    description: "Explore steps to protect yourself if you feel unsafe.",
    category: "immediate-safety",
    icon: "shield-alert",
    steps: [
      "Move to a safer place if you can do so without increasing danger.",
      "Contact someone you trust.",
      "Seek emergency assistance from an appropriate local service.",
      "Avoid confronting the person if doing so could increase danger.",
    ],
  },
  {
    id: "medical",
    title: "Medical Support",
    description: "Find guidance on seeking medical attention after physical or sexual harm.",
    category: "medical",
    icon: "heart-pulse",
    steps: [
      "Seek medical attention as soon as possible if injured or concerned.",
      "Tell a healthcare professional what care you need.",
      "You can ask questions about confidentiality and available options.",
    ],
  },
  {
    id: "emotional",
    title: "Emotional Support",
    description: "Talk through your experience without judgement or pressure.",
    category: "emotional",
    icon: "heart-handshake",
    steps: [
      "Choose someone you feel safe talking to.",
      "Share only what you feel comfortable sharing.",
      "Consider professional counselling if available.",
    ],
  },
  {
    id: "legal",
    title: "Legal Guidance",
    description: "Understand possible legal options and where to seek advice.",
    category: "legal",
    icon: "scale",
    steps: [
      "Write down questions you want answered, if safe.",
      "Seek advice from a qualified legal professional or support organization.",
      "Ask about your rights, confidentiality, and available protections.",
    ],
  },
  {
    id: "shelter",
    title: "Safe Accommodation",
    description: "Explore options if you cannot safely remain where you are.",
    category: "shelter",
    icon: "house",
    steps: [
      "Consider a trusted person or safe location.",
      "Ask a verified support organization about safe accommodation.",
      "Do not share your location with anyone who may put you at risk.",
    ],
  },
  {
    id: "child",
    title: "Child Protection",
    description: "Guidance for children and people concerned about a child's safety.",
    category: "child-protection",
    icon: "baby",
    steps: [
      "If a child is in immediate danger, seek appropriate emergency help.",
      "Contact a trusted, safe adult or child-protection professional.",
      "Listen without blaming or pressuring the child.",
    ],
  },
  {
    id: "digital",
    title: "Digital Safety",
    description: "Guidance for online threats, monitoring, and technology-based abuse.",
    category: "digital-safety",
    icon: "smartphone",
    steps: [
      "Use a device that the person monitoring you cannot access, if possible.",
      "Review account and location-sharing settings only if it is safe.",
      "Seek specialist help before changing settings if doing so could alert the person.",
    ],
  },
  {
    id: "reporting",
    title: "Understand Reporting Options",
    description: "Learn about possible reporting routes without being pressured to report.",
    category: "reporting-guidance",
    icon: "file-text",
    steps: [
      "Understand your available options.",
      "Ask about confidentiality and what happens after a report.",
      "Choose whether and when to proceed, where legally possible.",
    ],
  },
];