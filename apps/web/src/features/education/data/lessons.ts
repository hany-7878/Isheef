
import type { LearnLesson } from "@/types/education";

export const lessons: LearnLesson[] = [
  {
    id: "understanding-abuse",
    title: "Understanding Abuse",
    description:
      "Learn what abuse means and understand that harmful treatment is not something you have to accept.",
    category: "understanding-abuse",
    readTime: 5,
    featured: true,
    content: [
      {
        heading: "What is abuse?",
        body:
          "Abuse is behavior used to harm, control, intimidate, or take away another person's freedom and dignity.",
      },
      {
        heading: "It is not always physical",
        body:
          "Harmful behavior can also involve threats, humiliation, isolation, controlling money, or monitoring someone's movements.",
      },
      {
        heading: "You deserve respect",
        body:
          "Being in a relationship or marriage does not mean you must accept violence, fear, threats, or controlling behavior.",
      },
    ],
  },
  {
    id: "warning-signs",
    title: "Recognizing Warning Signs",
    description:
      "Understand behaviors that may indicate an unhealthy or abusive relationship.",
    category: "warning-signs",
    readTime: 4,
    featured: true,
    content: [
      {
        heading: "Controlling behavior",
        body:
          "Someone may try to control who you meet, where you go, what you wear, or how you communicate.",
      },
      {
        heading: "Threats and intimidation",
        body:
          "Threatening, frightening, or repeatedly humiliating someone can be warning signs of abuse.",
      },
    ],
  },
  {
    id: "rights-and-safety",
    title: "Your Rights and Personal Safety",
    description:
      "Explore personal boundaries, dignity, and ways to think about your safety.",
    category: "rights-and-safety",
    readTime: 5,
    featured: false,
    content: [
      {
        heading: "Your dignity matters",
        body:
          "Every person deserves to be treated with dignity, respect, and safety.",
      },
      {
        heading: "Think about your safety",
        body:
          "If you feel unsafe, consider identifying a trusted person and a safe place you could reach.",
      },
    ],
  },
  {
    id: "getting-support",
    title: "How to Seek Support",
    description:
      "Learn about reaching trusted people and exploring available support services.",
    category: "getting-support",
    readTime: 4,
    featured: false,
    content: [
      {
        heading: "You do not have to face it alone",
        body:
          "You may choose to speak with someone you trust or contact a verified support organization.",
      },
      {
        heading: "Choose what feels safe",
        body:
          "Think carefully about privacy and personal safety when deciding how and when to seek support.",
      },
    ],
  },
];
