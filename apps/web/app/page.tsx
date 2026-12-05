
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  Menu,
  X,
  ArrowRight,
  LockKeyhole,
  Languages,
  FileText,
  Users,
  Sparkles,
} from "lucide-react";

type Language = "en" | "om" | "am";

const translations = {
  en: {
    tagline: "SAFETY • SUPPORT • AWARENESS",
    home: "Home",
    learn: "Learn",
    reportNav: "Report",
    support: "Find Support",
    about: "About Us",
    heading: "You deserve to feel safe, heard and supported.",
    description:
      "Sometimes harmful experiences are difficult to recognize. ISHEEF helps you understand your rights, identify warning signs, safely access support, and make informed choices.",
    report: "Report an Incident",
    help: "I Need Help",
    privacy: "Your privacy matters",
    privacyText:
      "Explore information and support options without creating an account. You are in control of what you choose to share.",
    platform: "A space built around your safety",
    platformText:
      "Whether you want to learn, report an experience, or find someone to talk to, ISHEEF gives you a starting point.",
    reportTitle: "Safe Reporting",
    reportText:
      "Access a guided reporting process designed with privacy and survivor choice in mind.",
    learnTitle: "Awareness & Education",
    learnText:
      "Understand different forms of abuse, recognize warning signs, and learn about your rights.",
    supportTitle: "Access Support",
    supportText:
      "Explore support options and discover where to seek help when you need it.",
    explore: "Explore",
    footer: "You are not alone. Your safety matters.",
    footerText:
      "Building awareness, encouraging safe reporting, and connecting people to support.",
    getStarted: "Explore ISHEEF",
  },
  om: {
    tagline: "NAGEENYA • DEEGGARSA • HUBANNOO",
    home: "Mana",
    learn: "Baradhu",
    reportNav: "Gabaasi",
    support: "Deeggarsa Barbaadi",
    about: "Waa'ee Keenya",
    heading:
      "Nageenya, dhaggeeffatamuu fi deeggarsa argachuun mirga keeti.",
    description:
      "Yeroo tokko tokko miidhaan namarra ga'u adda baafachuun ulfaachuu danda'a. ISHEEF mirga kee hubachuu, mallattoolee miidhaa adda baasuu fi deeggarsa nageenya qabu argachuuf si gargaara.",
    report: "Miidhaa Gabaasi",
    help: "Gargaarsa Nan Barbaada",
    privacy: "Iccitiin kee barbaachisaa dha",
    privacyText:
      "Osoo herrega hin banatin odeeffannoo fi filannoowwan deeggarsaa ilaali. Waan qooduuf filattu irratti murtii kan kennitu si'i.",
    platform: "Iddoo nageenya kee dursa kennu",
    platformText:
      "Barachuu, muuxannoo kee gabaasuu ykn nama si dhaggeeffatu barbaaduu yoo barbaadde, ISHEEF bakka itti jalqabdu siif kenna.",
    reportTitle: "Gabaasa Nageenyaa",
    reportText:
      "Adeemsa gabaasaa iccitii fi filannoo nama gabaasu kabaju argadhu.",
    learnTitle: "Hubannoo fi Barnoota",
    learnText:
      "Gosoota miidhaa hubadhu, mallattoolee akeekkachiisaa adda baafadhu, mirga kees baradhu.",
    supportTitle: "Deeggarsa Argadhu",
    supportText:
      "Filannoowwan deeggarsaa fi bakka gargaarsa itti argattu qoradhu.",
    explore: "Qoradhu",
    footer: "Kophaa kee miti. Nageenyi kee barbaachisaa dha.",
    footerText:
      "Hubannoo uumuu, gabaasa nageenya qabu jajjabeessuu fi namoota deeggarsa waliin wal qunnamsiisuu.",
    getStarted: "ISHEEF Qoradhu",
  },
  am: {
    tagline: "ደህንነት • ድጋፍ • ግንዛቤ",
    home: "መነሻ",
    learn: "ይማሩ",
    reportNav: "ሪፖርት",
    support: "ድጋፍ ያግኙ",
    about: "ስለ እኛ",
    heading: "ደህንነት፣ መደመጥ እና ድጋፍ ማግኘት መብትዎ ነው።",
    description:
      "አንዳንድ ጊዜ ጎጂ ተግባራትን መለየት አስቸጋሪ ሊሆን ይችላል። ISHEEF መብቶችዎን እንዲረዱ፣ የአደጋ ምልክቶችን እንዲለዩ እና ድጋፍ እንዲያገኙ ይረዳዎታል።",
    report: "ክስተት ሪፖርት ያድርጉ",
    help: "እርዳታ እፈልጋለሁ",
    privacy: "ግላዊነትዎ አስፈላጊ ነው",
    privacyText:
      "መለያ ሳይከፍቱ መረጃዎችን እና የድጋፍ አማራጮችን ይመልከቱ። ምን ማጋራት እንደሚፈልጉ እርስዎ ይወስናሉ።",
    platform: "ደህንነትዎን የሚያስቀድም ቦታ",
    platformText:
      "መማር፣ የደረሰብዎትን ሪፖርት ማድረግ ወይም የሚያዳምጥዎትን ሰው ማግኘት ቢፈልጉ ISHEEF መጀመሪያ ይሆንዎታል።",
    reportTitle: "ደህንነቱ የተጠበቀ ሪፖርት",
    reportText:
      "ግላዊነትን እና የሪፖርት አድራጊውን ምርጫ የሚያከብር የሪፖርት ሂደት ይጠቀሙ።",
    learnTitle: "ግንዛቤ እና ትምህርት",
    learnText:
      "ስለ ጥቃት አይነቶች፣ የማስጠንቀቂያ ምልክቶች እና መብቶችዎ ይማሩ።",
    supportTitle: "ድጋፍ ያግኙ",
    supportText:
      "የድጋፍ አማራጮችን እና እርዳታ የሚያገኙባቸውን ቦታዎች ይመልከቱ።",
    explore: "ይመልከቱ",
    footer: "ብቻዎን አይደሉም። ደህንነትዎ አስፈላጊ ነው።",
    footerText:
      "ግንዛቤን ማሳደግ፣ ደህንነቱ የተጠበቀ ሪፖርትን ማበረታታት እና ሰዎችን ከድጋፍ ጋር ማገናኘት።",
    getStarted: "ISHEEFን ይመልከቱ",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];

  const navigation = [
    { label: t.home, href: "/" },
    { label: t.learn, href: "/learn" },
    { label: t.reportNav, href: "/report" },
    { label: t.support, href: "/support" },
    { label: t.about, href: "/#about" },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: t.reportTitle,
      description: t.reportText,
      href: "/report",
      number: "01",
    },
    {
      icon: BookOpen,
      title: t.learnTitle,
      description: t.learnText,
      href: "/learn",
      number: "02",
    },
    {
      icon: HeartHandshake,
      title: t.supportTitle,
      description: t.supportText,
      href: "/support",
      number: "03",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fff8fb] text-[#2c1322]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#f5cde0] bg-[#fff8fb]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9d174d] text-white shadow-lg shadow-[#9d174d]/15">
              <ShieldCheck size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                ISHEEF
              </h1>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#703255]">
                {t.tagline}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#573647] lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[#e11d74]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <Languages size={18} className="text-[#9d174d]" />
              <select
                aria-label="Choose language"
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as Language)
                }
                className="max-w-[130px] rounded-xl border border-[#f5cde0] bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#e11d74]"
              >
                <option value="en">English</option>
                <option value="om">Afaan Oromo</option>
                <option value="am">አማርኛ</option>
              </select>
            </div>

            <Link
              href="/emergency"
              className="hidden rounded-xl bg-[#be123c] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#9f1239] sm:inline-flex"
            >
              SOS / Help
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl border border-[#f5cde0] p-2.5 text-[#9d174d] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#f5cde0] bg-white px-5 py-5 lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#573647] transition hover:bg-[#fce7f3] hover:text-[#9d174d]"
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-3 border-t border-[#f5cde0] pt-4">
                <label className="mb-2 block text-xs font-bold text-[#703255]">
                  LANGUAGE
                </label>
                <select
                  aria-label="Choose language"
                  value={language}
                  onChange={(e) =>
                    setLanguage(e.target.value as Language)
                  }
                  className="w-full rounded-xl border border-[#f5cde0] bg-white px-3 py-3 text-sm font-semibold"
                >
                  <option value="en">English</option>
                  <option value="om">Afaan Oromo</option>
                  <option value="am">አማርኛ</option>
                </select>
              </div>

              <Link
                href="/emergency"
                onClick={() => setMenuOpen(false)}
                className="mt-3 rounded-xl bg-[#be123c] px-4 py-3 text-center text-sm font-bold text-white"
              >
                SOS / Get Emergency Help
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#fce7f3] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#fce7f3] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#f5cde0] bg-white px-4 py-2 text-sm font-semibold text-[#9d174d] shadow-sm">
              <HeartHandshake size={17} />
              A safer starting point for everyone
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              {t.heading}
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#6e475b] sm:text-lg">
              {t.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/report"
                className="inline-flex items-center gap-3 rounded-xl bg-[#9d174d] px-6 py-4 font-bold text-white shadow-lg shadow-[#9d174d]/20 transition hover:-translate-y-0.5 hover:bg-[#703255]"
              >
                {t.report}
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-xl border border-[#e8b6ce] bg-white px-6 py-4 font-bold text-[#9d174d] transition hover:bg-[#fce7f3]"
              >
                {t.help}
              </Link>
            </div>

            <div className="mt-9 flex items-start gap-4 rounded-2xl border border-[#f5cde0] bg-white/90 p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                <LockKeyhole size={21} />
              </div>
              <div>
                <p className="font-bold">{t.privacy}</p>
                <p className="mt-1 text-sm leading-6 text-[#6e475b]">
                  {t.privacyText}
                </p>
              </div>
            </div>
          </div>

          {/* Platform overview */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[3rem] bg-[#fce7f3] blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-[#f5cde0] bg-white p-7 shadow-2xl shadow-[#9d174d]/10 sm:p-9">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
                  <ShieldCheck size={30} />
                </div>
                <span className="rounded-full bg-[#fce7f3] px-4 py-2 text-xs font-extrabold tracking-wider text-[#9d174d]">
                  ISHEEF
                </span>
              </div>

              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9d174d]">
                  Your safety comes first
                </p>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug">
                  {t.platform}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#6e475b]">
                  {t.platformText}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  {
                    icon: FileText,
                    title: "Report safely",
                    subtitle: "Share an experience",
                    href: "/report",
                  },
                  {
                    icon: BookOpen,
                    title: "Learn and understand",
                    subtitle: "Build awareness",
                    href: "/learn",
                  },
                  {
                    icon: Users,
                    title: "Find support",
                    subtitle: "Explore help options",
                    href: "/support",
                  },
                ].map((item) => (
                  <Link
                    href={item.href}
                    key={item.href}
                    className="group flex items-center gap-4 rounded-xl border border-[#f5cde0] p-4 transition hover:border-[#d979a5] hover:bg-[#fff8fb]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                      <item.icon size={21} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{item.title}</p>
                      <p className="mt-1 text-xs text-[#6e475b]">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-[#9d174d] transition group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#fff1f7] p-4 text-sm font-semibold text-[#703255]">
                <Sparkles size={18} className="shrink-0 text-[#9d174d]" />
                Learn. Recognize. Choose. Access support.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main platform features */}
      <section className="border-y border-[#f5cde0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#9d174d]">
              What you can do
            </p>
            <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              One platform. Three important starting points.
            </h3>
            <p className="mt-4 leading-7 text-[#6e475b]">
              Every person has different needs. Choose the path that feels
              right for you.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-2xl border border-[#f5cde0] bg-[#fffafd] p-7 transition hover:-translate-y-1 hover:border-[#d979a5] hover:shadow-xl hover:shadow-[#9d174d]/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
                    <feature.icon size={27} />
                  </div>
                  <span className="text-sm font-extrabold tracking-widest text-[#d9a3bb]">
                    {feature.number}
                  </span>
                </div>

                <h4 className="mt-7 text-xl font-extrabold">
                  {feature.title}
                </h4>
                <p className="mt-3 min-h-20 leading-7 text-[#6e475b]">
                  {feature.description}
                </p>

                <Link
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#9d174d] transition group-hover:gap-3"
                >
                  {t.explore}
                  <ArrowRight size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#2c1322] px-5 py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f4b6cc]">
              {t.getStarted}
            </p>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Every step toward understanding matters.
            </h3>
            <p className="mt-4 leading-7 text-white/70">
              Start with learning, explore your options, and choose the
              support that feels right for you.
            </p>
          </div>

          <Link
            href="/learn"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-[#9d174d] transition hover:bg-[#fce7f3]"
          >
            Explore learning
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="about"
        className="border-t border-white/10 bg-[#2c1322] px-5 pb-8 text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xl font-extrabold">ISHEEF</p>
            <p className="mt-2 text-sm text-white/65">{t.footer}</p>
            <p className="mt-2 max-w-lg text-xs leading-6 text-white/45">
              {t.footerText}
            </p>
          </div>

          <p className="text-xs text-white/45">
            © 2026 ISHEEF. Safety • Support • Awareness
          </p>
        </div>
      </footer>
    </main>
  );
}
