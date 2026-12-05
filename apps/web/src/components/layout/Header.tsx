"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ShieldCheck,
  LogIn,
  FileText,
  BookOpen,
  HeartHandshake,
  Home,
  Info,
  Smartphone,
  PhoneCall,
  Globe,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n";

const copy: Record<Language, Record<string, string>> = {
  en: {
    home: "Home",
    learn: "Learn",
    report: "Report",
    support: "Support",
    about: "About",
    signIn: "Sign in",
    ussd: "USSD",
    tagline: "Safe support for every woman",
    language: "Language",
    emergency: "Emergency",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  om: {
    home: "Mana",
    learn: "Baradhu",
    report: "Himadhu",
    support: "Deeggarsa",
    about: "Waa'ee keenya",
    signIn: "Seeni",
    ussd: "USSD",
    tagline: "Dubartoota hundaaf deeggarsa nageenya qabu",
    language: "Afaan",
    emergency: "Balaa hatattamaa",
    openMenu: "Menu bani",
    closeMenu: "Menu cufi",
  },
  am: {
    home: "ዋና",
    learn: "ይማሩ",
    report: "ሪፖርት",
    support: "ድጋፍ",
    about: "ስለ እኛ",
    signIn: "ግባ",
    ussd: "USSD",
    tagline: "ለእያንዳንዷ ሴት ደህንነቱ የተጠበቀ ድጋፍ",
    language: "ቋንቋ",
    emergency: "አስቸኳይ",
    openMenu: "ምናሌ ክፈት",
    closeMenu: "ምናሌ ዝጋ",
  },
};

const LANGUAGES: { value: Language; short: string; full: string }[] = [
  { value: "en", short: "EN", full: "English" },
  { value: "om", short: "OM", full: "Afaan Oromo" },
  { value: "am", short: "አማ", full: "አማርኛ" },
];

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const t = copy[language];
  const current = LANGUAGES.find((l) => l.value === language) ?? LANGUAGES[0];

  const links = [
    { href: "/", label: t.home, icon: Home },
    { href: "/learn", label: t.learn, icon: BookOpen },
    { href: "/report", label: t.report, icon: FileText },
    { href: "/support", label: t.support, icon: HeartHandshake },
    { href: "/about", label: t.about, icon: Info },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close the menu after navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close the menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#f5cde0] bg-[#fff8fb]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-5 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9d174d] text-white shadow-md shadow-[#9d174d]/20">
            <ShieldCheck size={22} />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-none tracking-tight text-[#2c1322] sm:text-xl">
              ISHEEF
            </span>
            <span className="mt-1 hidden text-[10px] font-bold tracking-[0.1em] text-[#703255] xl:block">
              {t.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`border-b-2 pb-1 transition hover:text-[#e11d74] ${
                isActive(link.href)
                  ? "border-[#9d174d] text-[#9d174d]"
                  : "border-transparent text-[#573647]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Compact language picker: short code on phones, native picker on tap */}
          <label className="relative flex h-11 items-center gap-1.5 rounded-xl border border-[#f5cde0] bg-white px-2.5 text-sm font-bold text-[#573647] focus-within:ring-2 focus-within:ring-[#e11d74] sm:h-10">
            <Globe size={16} className="shrink-0 text-[#9d174d]" />
            <span className="xl:hidden">{current.short}</span>
            <span className="hidden xl:inline">{current.full}</span>
            <select
              aria-label={t.language}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.full}
                </option>
              ))}
            </select>
          </label>

          {/* USSD (desktop) */}
          <Link
            href="/ussd"
            className="hidden h-10 items-center gap-2 rounded-xl border border-[#e8b6ce] bg-white px-3.5 text-sm font-bold text-[#9d174d] transition hover:bg-[#fce7f3] lg:inline-flex"
          >
            <Smartphone size={16} />
            {t.ussd}
          </Link>

          {/* Sign in (desktop) */}
          <Link
            href="/signin"
            className="hidden h-10 items-center gap-2 rounded-xl bg-[#9d174d] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#703255] lg:inline-flex"
          >
            <LogIn size={16} />
            {t.signIn}
          </Link>

          {/* Emergency: always visible */}
          <Link
            href="/emergency"
            aria-label={t.emergency}
            className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl bg-[#be123c] px-3 text-sm font-bold text-white transition hover:bg-[#9f1239] active:scale-95 sm:h-10"
          >
            <PhoneCall size={18} />
            <span className="hidden sm:inline">{t.emergency}</span>
          </Link>

          {/* Menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f5cde0] bg-white text-[#9d174d] transition active:scale-95 sm:h-10 sm:w-10 lg:hidden"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[#f5cde0] bg-white px-3 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-base font-semibold transition active:bg-[#fce7f3] ${
                    active
                      ? "bg-[#fff1f7] text-[#9d174d]"
                      : "text-[#573647]"
                  }`}
                >
                  <Icon size={20} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#f5cde0] pt-4">
            <Link
              href="/ussd"
              className="flex items-center justify-center gap-2 rounded-xl border border-[#e8b6ce] px-4 py-3.5 text-base font-bold text-[#9d174d] transition active:bg-[#fce7f3]"
            >
              <Smartphone size={19} />
              {t.ussd}
            </Link>

            <Link
              href="/signin"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-4 py-3.5 text-base font-bold text-white transition active:bg-[#703255]"
            >
              <LogIn size={19} />
              {t.signIn}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}