
"use client";

import { Languages, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n";

const languageOptions: {
  value: Language;
  label: string;
}[] = [
  { value: "en", label: "English" },
  { value: "om", label: "Afaan Oromo" },
  { value: "am", label: "አማርኛ" },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative flex items-center gap-2">
      <Languages size={18} className="text-[#9d174d]" />

      <select
        value={language}
        onChange={(event) =>
          setLanguage(event.target.value as Language)
        }
        aria-label="Select language"
        className="cursor-pointer appearance-none rounded-lg border border-[#f5cde0] bg-white py-2 pl-3 pr-8 text-sm font-semibold text-[#573647] outline-none transition focus:border-[#9d174d] focus:ring-2 focus:ring-[#fce7f3]"
      >
        {languageOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-2 text-[#9d174d]"
      />
    </div>
  );
}
