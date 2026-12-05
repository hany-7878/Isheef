"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  ArrowRight,
  LockKeyhole,
  Sparkles,
  Smartphone,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n";

import Header from "@/components/layout/Header";
import QuickExit from "@/components/QuickExit";
import FAQSection from "@/features/faq/components/FAQSection";

const translations: Record<Language, Record<string, string>> = {
  en: {
    quickExit: "Quick exit",
    heroBadge: "You deserve to feel safe",
    heading: "Support, safety and hope when you need it",
    description:
      "ISHEEF provides private access to information, reporting tools and trusted support services.",
    report: "Report an incident",
    help: "Find support",
    platformHint: "A confidential place to take your next step",
    privacy: "Your privacy matters",
    privacyText:
      "Use a private device or browser where possible. Clearing your browser history can help protect your privacy.",
    ussdBannerTitle: "No smartphone? Try USSD access",
    ussdBannerText: "See how support works on any basic phone.",
    featureLabel: "How we can help",
    featureHeading: "Practical support in one place",
    featureDescription:
      "Explore resources, report concerns safely and connect with support available near you.",
    reportTitle: "Report safely",
    reportText:
      "Choose a secure reporting option and save evidence while staying in control.",
    learnTitle: "Learn and prepare",
    learnText:
      "Find clear information about rights, safety planning and available services.",
    supportTitle: "Get support",
    supportText:
      "Discover trusted organisations and people who can listen and help.",
    explore: "Explore",
    getStarted: "Take the next step",
    closingTitle: "You do not have to face this alone",
    closingText:
      "Start with the information you need and choose support at your own pace.",
    closingButton: "Explore resources",
    footer: "Support for a safer future",
    footerText:
      "ISHEEF offers general information and is not a replacement for emergency or professional services.",
    copyright: "All rights reserved.",
  },

  om: {
    quickExit: "Ba'iinsa saffisaa",
    heroBadge: "Nageenya siifitti dhaga'amu qabda",
    heading: "Yeroo barbaaddu deeggarsa, nageenya fi abdii",
    description:
      "ISHEEF odeeffannoo dhuunfaa, meeshaalee himannaa fi tajaajila deeggersaa amanamaa argachuuf karaa siif bana.",
    report: "Ta'ii himadhu",
    help: "Deeggarsa barbaadi",
    platformHint: "Iddoo iccitii keessatti tarkaanfii itti aanu fudhachuu",
    privacy: "Iccitiin kee barbaachisaa dha",
    privacyText:
      "Yoo danda'ame meeshaa ykn biraawzarii dhuunfaa fayyadami. Seenaa biraawzarii qulqulleessuun iccitii kee eeguuf si gargaaruu danda'a.",
    ussdBannerTitle: "Bilbila ismaartii hin qabduu? USSD yaali",
    ussdBannerText:
      "Bilbila salphaa kamiinuu deeggarsi akkamitti akka hojjatu ilaali.",
    featureLabel: "Akkaataa isin gargaaru",
    featureHeading: "Deeggarsa hojii qabuu bakka tokkootti",
    featureDescription:
      "Qabeenya barbaadi, dhimma nageenyaan himadhu, dhaabbilee deeggersaa naannoo kee jiran waliin wal qunnami.",
    reportTitle: "Nageenyaan himadhu",
    reportText:
      "Filannoo himannaa nageenya qabu filadhu, ragaa qabachuu fi to'annoo kee eegadhu.",
    learnTitle: "Baradhu fi qophaa'i",
    learnText:
      "Waa'ee mirgoota, karoora nageenyaa fi tajaajiloota jiran odeeffannoo ifaa argadhu.",
    supportTitle: "Deeggarsa argadhu",
    supportText:
      "Dhaabbilee amanamoo fi namoota si dhaggeeffachuu fi gargaaruu danda'an barbaadi.",
    explore: "Ilaali",
    getStarted: "Tarkaanfii itti aanu fudhadhu",
    closingTitle: "Kana kophaa kee keessa darbuu hin qabdu",
    closingText:
      "Odeeffannoo barbaadduun jalqabi, deeggarsa immoo saffisa keetiin filadhu.",
    closingButton: "Qabeenya ilaali",
    footer: "Deeggarsa egeree nageenya qabuuf",
    footerText:
      "ISHEEF odeeffannoo waliigalaa kenna; tajaajila hatattamaa ykn ogeessummaa bakka hin bu'u.",
    copyright: "Mirgi hundi eegame.",
  },

  am: {
    quickExit: "ፈጣን መውጫ",
    heroBadge: "ደህንነት እንዲሰማሽ ይገባል",
    heading: "ሲፈልጊ ድጋፍ፣ ደህንነት እና ተስፋ",
    description:
      "ISHEEF መረጃ፣ የሪፖርት መሳሪያዎች እና የታመኑ የድጋፍ አገልግሎቶችን በግላዊነት ያቀርባል።",
    report: "ክስተት ሪፖርት አድርጊ",
    help: "ድጋፍ ፈልጊ",
    platformHint: "የሚቀጥለውን እርምጃ በግላዊነት የምትወስኚበት ቦታ",
    privacy: "የአንቺ ግላዊነት አስፈላጊ ነው",
    privacyText:
      "በተቻለ መጠን የግል መሳሪያ ወይም አሳሽ ተጠቀሚ። የአሳሽ ታሪክን ማጥራት ግላዊነትሽን ሊጠብቅ ይረዳል።",
    ussdBannerTitle: "ስማርት ስልክ የለሽም? USSD ሞክሪ",
    ussdBannerText: "በማንኛውም ቀላል ስልክ ድጋፍ እንዴት እንደሚሰራ እዪ።",
    featureLabel: "እንዴት እንረዳሻለን",
    featureHeading: "ተግባራዊ ድጋፍ በአንድ ቦታ",
    featureDescription:
      "መረጃዎችን ዳስሺ፣ በደህንነት ሪፖርት አድርጊ እና አቅራቢያሽ ያሉ የድጋፍ አገልግሎቶችን አግኚ።",
    reportTitle: "በደህንነት ሪፖርት አድርጊ",
    reportText:
      "ደህንነቱ የተጠበቀ የሪፖርት አማራጭ ምረጪ፣ ማስረጃ አስቀምጪ እና ቁጥጥርሽን ጠብቂ።",
    learnTitle: "ተማሪ እና ተዘጋጅ",
    learnText:
      "ስለ መብቶች፣ የደህንነት እቅድ እና አገልግሎቶች ግልጽ መረጃ አግኚ።",
    supportTitle: "ድጋፍ አግኚ",
    supportText:
      "ሊሰሙሽ እና ሊረዷሽ የሚችሉ ታማኝ ድርጅቶችን እና ሰዎችን ፈልጊ።",
    explore: "ዳስሺ",
    getStarted: "ቀጣዩን እርምጃ ውሰጂ",
    closingTitle: "ይህን ብቻሽ መሸከም አያስፈልግሽም",
    closingText:
      "በምትፈልጊው መረጃ ጀምሪ እና ድጋፍን በራስሽ ፍጥነት ምረጪ።",
    closingButton: "ሀብቶችን ዳስሺ",
    footer: "ለበለጠ ደህንነት ድጋፍ",
    footerText:
      "ISHEEF አጠቃላይ መረጃ ይሰጣል፤ ለአስቸኳይ ወይም ለባለሙያ አገልግሎት ምትክ አይደለም።",
    copyright: "ሁሉም መብቶች የተጠበቁ ናቸው።",
  },
};

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  const features = [
    {
      icon: ShieldCheck,
      title: t.reportTitle,
      description: t.reportText,
      href: "/report",
    },
    {
      icon: BookOpen,
      title: t.learnTitle,
      description: t.learnText,
      href: "/learn",
    },
    {
      icon: HeartHandshake,
      title: t.supportTitle,
      description: t.supportText,
      href: "/support",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fff8fb] text-[#2c1322]">
      <QuickExit label={t.quickExit} />
      <Header />

      {/* HERO — mobile: image banner + overlapping text card. md+: full background */}
      <section className="relative bg-[#f3dcec] md:overflow-hidden">
        <div className="relative h-64 min-[390px]:h-72 sm:h-96 md:absolute md:inset-0 md:h-auto">
          <Image
            src="/images/isheef-hero.png"
            alt="ISHEEF support and safety"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[88%_center] md:object-[78%_center]"
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#fff8fb]/85 via-[#fff8fb]/35 to-transparent md:block" />
        </div>

        <div className="relative -mt-8 rounded-t-[2rem] bg-[#fff8fb] px-5 pb-8 pt-7 md:mt-0 md:flex md:min-h-[640px] md:items-center md:rounded-none md:bg-transparent md:px-8 md:py-24 lg:min-h-[700px]">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl lg:max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#fce7f3] px-3.5 py-1.5 text-xs font-bold text-[#9d174d] sm:text-sm">
                <HeartHandshake size={15} />
                {t.heroBadge}
              </p>

              <h1 className="mt-4 text-[1.75rem] font-extrabold leading-[1.2] tracking-tight min-[390px]:text-[2rem] sm:text-5xl lg:text-6xl">
                {t.heading}
              </h1>

              <p className="mt-3 text-[0.95rem] leading-7 text-[#573647] sm:mt-4 sm:text-lg sm:leading-8">
                {t.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
                <Link
                  href="/report"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#9d174d] px-6 py-4 font-bold text-white shadow-lg shadow-[#9d174d]/25 transition hover:bg-[#703255] active:scale-[0.98] sm:w-auto"
                >
                  {t.report}
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/support"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-[#e8b6ce] bg-white px-6 py-4 font-bold text-[#9d174d] transition hover:bg-[#fce7f3] active:scale-[0.98] sm:w-auto"
                >
                  {t.help}
                </Link>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#f5cde0] bg-white/90 p-4 backdrop-blur">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                  <LockKeyhole size={19} />
                </span>

                <div>
                  <p className="font-bold">{t.privacy}</p>
                  <p className="mt-1 text-sm leading-6 text-[#6e475b]">
                    {t.privacyText}
                  </p>
                </div>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#703255]">
                <Sparkles size={16} className="shrink-0 text-[#9d174d]" />
                {t.platformHint}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* USSD BANNER — easy to find on mobile */}
      <section className="bg-[#fff8fb] px-5 pb-2 pt-1 md:px-8 md:pt-6">
        <Link
          href="/ussd"
          className="group mx-auto flex max-w-7xl items-center gap-4 rounded-2xl border border-[#f5cde0] bg-[#fff1f7] p-4 transition hover:border-[#d979a5] active:scale-[0.99] sm:p-5"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#9d174d] shadow-sm">
            <Smartphone size={24} />
          </span>

          <span className="flex-1">
            <span className="block text-base font-extrabold leading-snug sm:text-lg">
              {t.ussdBannerTitle}
            </span>
            <span className="mt-0.5 block text-sm leading-5 text-[#6e475b]">
              {t.ussdBannerText}
            </span>
          </span>

          <ArrowRight
            size={20}
            className="shrink-0 text-[#9d174d] transition group-hover:translate-x-1"
          />
        </Link>
      </section>

      {/* FEATURES */}
      <section className="bg-white px-5 py-12 sm:py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl md:mx-auto md:text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#9d174d] sm:text-sm">
              {t.featureLabel}
            </p>

            <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-4xl">
              {t.featureHeading}
            </h2>

            <p className="mt-3 leading-7 text-[#6e475b]">
              {t.featureDescription}
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:mt-12 md:grid-cols-3 md:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Link
                  key={feature.href}
                  href={feature.href}
                  className="group flex items-start gap-4 rounded-2xl border border-[#f5cde0] bg-[#fffafd] p-5 transition hover:border-[#d979a5] hover:shadow-lg hover:shadow-[#9d174d]/5 active:scale-[0.99] md:flex-col md:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d] md:h-14 md:w-14">
                    <Icon size={24} />
                  </span>

                  <span className="flex-1">
                    <span className="flex items-center justify-between">
                      <span className="text-lg font-extrabold md:text-xl">
                        {feature.title}
                      </span>

                      <span className="text-xs font-extrabold tracking-widest text-[#d9a3bb] md:hidden">
                        0{index + 1}
                      </span>
                    </span>

                    <span className="mt-2 block text-sm leading-6 text-[#6e475b] md:min-h-20 md:text-base md:leading-7">
                      {feature.description}
                    </span>

                    <span className="mt-4 inline-flex items-center gap-2 font-bold text-[#9d174d] transition group-hover:gap-3">
                      {t.explore}
                      <ArrowRight size={17} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CLOSING CTA */}
      <section className="bg-[#2c1322] px-5 py-12 text-white sm:py-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b6cc] sm:text-sm">
              {t.getStarted}
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">
              {t.closingTitle}
            </h2>

            <p className="mt-3 leading-7 text-white/70">{t.closingText}</p>
          </div>

          <Link
            href="/learn"
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-[#9d174d] transition hover:bg-[#fce7f3] active:scale-[0.98] md:w-auto"
          >
            {t.closingButton}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#2c1322] px-5 pb-24 pt-8 text-white md:px-8 md:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xl font-extrabold">ISHEEF</p>
            <p className="mt-2 text-sm text-white/70">{t.footer}</p>
            <p className="mt-2 max-w-lg text-xs leading-6 text-white/50">
              {t.footerText}
            </p>
          </div>

          <p className="text-xs text-white/50">© 2026 ISHEEF. {t.copyright}</p>
        </div>
      </footer>
    </main>
  );
}