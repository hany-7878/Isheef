
import en from "./en";
import om from "./om";
import am from "./am";

export const translations = { en, om, am };

export type Language = keyof typeof translations;

export const languageOptions = [
  { code: "en", label: "English" },
  { code: "om", label: "Afaan Oromo" },
  { code: "am", label: "አማርኛ" },
] as const;
