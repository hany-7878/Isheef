
"use client";

import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: t.navigation.home },
    { href: "/learn", label: t.navigation.learn },
    { href: "/support", label: t.navigation.support },
    { href: "/#about", label: t.navigation.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#f5cde0] bg-[#fff8fb]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9d174d] text-white">
            <ShieldCheck size={25} />
          </div>

          <div>
            <span className="block text-2xl font-extrabold tracking-tight text-[#2c1322]">
              ISHEEF
            </span>
            <span className="text-[10px] font-semibold tracking-widest text-[#703255]">
              SAFETY • SUPPORT • AWARENESS
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#573647] transition hover:text-[#e11d74]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />

          <Link
            href="/report"
            className="rounded-xl bg-[#9d174d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#703255]"
          >
            {t.navigation.report}
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#9d174d] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#f5cde0] bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-[#573647]"
              >
                {link.label}
              </Link>
            ))}

            <LanguageSwitcher />

            <Link
              href="/report"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#9d174d] px-5 py-3 text-center font-bold text-white"
            >
              {t.navigation.report}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
