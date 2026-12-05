
import type { Language } from "../../../i18n";

export type FAQItem = {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
};
