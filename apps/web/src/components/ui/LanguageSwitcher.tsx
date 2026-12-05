
"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { languageOptions } from "@/i18n";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Languages size={18} className="text-[#9d174d]" />

      <select
        aria-label="Choose language"
        value={language}
        onChange={(event) =>
          setLanguage(event.target.value as typeof language)
        }
        className="max-w-[145px] cursor-pointer rounded-xl border border-[#f5cde0] bg-white px-3 py-2 text-sm font-semibold text-[#573647] outline-none focus:ring-2 focus:ring-[#e11d74]"
      >
        {languageOptions.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
