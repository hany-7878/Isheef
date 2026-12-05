
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  ShieldCheck,
  Smartphone,
  WifiOff,
  PhoneCall,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";
import UssdDemo, { DEMO_CODE } from "@/components/UssdDemo";

const content = {
  en: {
    back: "Back to home",
    badge: "Accessible support",
    title: "Support through any phone",
    description:
      "You do not need a smartphone or mobile internet to explore how ISHEEF could make support more accessible.",
    demoTitle: "Try the USSD experience",
    demoDescription:
      "Interact with this simulated phone menu. Choose options by entering numbers, just as you would on a basic mobile phone.",
    codeLabel: "Demo access code",
    hint: "Enter the code in the phone simulator, press the green call button, and follow the instructions.",
    note: "This is a demonstration only. No real call is made, and no report or personal information is sent or stored.",
    howTitle: "How it could work",
    step1: "Access",
    step1Text: "A user enters an approved USSD code on a basic mobile phone.",
    step2: "Choose",
    step2Text: "The user selects a language and chooses information, support or reporting options.",
    step3: "Connect",
    step3Text: "The system guides the user through an appropriate next step.",
    safetyTitle: "Your safety comes first",
    safetyText:
      "A real service must use verified support providers, protect personal information and avoid sending messages or callbacks that could put someone at risk.",
    implementationTitle: "What is needed for a real service?",
    implementationText:
      "ISHEEF would need an approved telecom USSD shortcode, a gateway provider, a secure backend and verified referral partners. This demo does not connect to a telecom network.",
    emergency: "Emergency guidance",
    emergencyText:
      "If you are in immediate danger, try to move to a safer place and contact trusted local emergency services or someone you trust.",
    tryAgain: "Explore the demo",
  },
  om: {
    back: "Gara fuula jalqabaatti",
    badge: "Deeggarsa nama hundaaf",
    title: "Bilbila kamiinuu deeggarsa argadhu",
    description:
      "Akka ISHEEF deeggarsa salphisu ilaaluuf bilbila ismaartii ykn interneetii bilbilaa si hin barbaachisu.",
    demoTitle: "Tajaajila USSD yaali",
    demoDescription:
      "Menuu bilbilaa kana yaali. Akkuma bilbila salphaa irratti gootu lakkoofsota galchiitii filannoowwan hordofi.",
    codeLabel: "Koodii agarsiisaa",
    hint: "Koodii simulaatorii keessatti galchi, qabduu bilbila magariisaa cuqaasi, achiis qajeelfama hordofi.",
    note: "Kun agarsiisa qofa. Bilbilli dhugaa hin godhamu; himannaan ykn odeeffannoon dhuunfaa hin ergamu ykn hin kuufamu.",
    howTitle: "Akkamitti hojjechuu danda'a?",
    step1: "Seeni",
    step1Text: "Fayyadamaan bilbila salphaa irratti koodii USSD hayyamame galcha.",
    step2: "Filadhu",
    step2Text: "Afaan filatee odeeffannoo, deeggarsa ykn filannoo himannaa keessaa filata.",
    step3: "Wal qunnami",
    step3Text: "Sirni tarkaanfii itti aanu isaaf malu irratti qajeelcha.",
    safetyTitle: "Nageenyi kee dursa",
    safetyText:
      "Tajaajilli dhugaa dhaabbilee deeggarsaa mirkanaa'an fayyadamuu, odeeffannoo dhuunfaa eeguu fi ergaa nama balaa keessa galchuu danda'u irraa of qusachuu qaba.",
    implementationTitle: "Tajaajila dhugaa uumuuf maaltu barbaachisa?",
    implementationText:
      "ISHEEF koodii USSD telekoomii irraa hayyamame, dhaabbata gateway, backend nageenya qabu fi michoota deeggarsaa mirkanaa'an barbaada. Agarsiisni kun network telekoomii waliin hin wal qunnamu.",
    emergency: "Qajeelfama balaa hatattamaa",
    emergencyText:
      "Yoo balaa hatattamaa keessa jirta ta'e, bakka nageenya qabu dhaquuf yaaliitii tajaajila balaa hatattamaa naannoo kee ykn nama amanamtu qunnami.",
    tryAgain: "Agarsiisa yaali",
  },
  am: {
    back: "ወደ መነሻ ተመለስ",
    badge: "ለሁሉም ተደራሽ ድጋፍ",
    title: "ከማንኛውም ስልክ ድጋፍ ያግኙ",
    description:
      "ISHEEF ድጋፍን እንዴት ተደራሽ ማድረግ እንደሚችል ለማየት ስማርት ስልክ ወይም የሞባይል ኢንተርኔት አያስፈልግዎትም።",
    demoTitle: "የUSSD አጠቃቀምን ይሞክሩ",
    demoDescription:
      "ይህን የስልክ ማሳያ ይጠቀሙ። በቀላል ስልክ ላይ እንደሚያደርጉት ቁጥሮችን በማስገባት አማራጮችን ይምረጡ።",
    codeLabel: "የማሳያ ኮድ",
    hint: "ኮዱን በስልኩ ማሳያ ውስጥ ያስገቡ፣ አረንጓዴውን የጥሪ ቁልፍ ይጫኑ እና መመሪያዎቹን ይከተሉ።",
    note: "ይህ ማሳያ ብቻ ነው። እውነተኛ ጥሪ አይደረግም፤ ሪፖርትም ሆነ የግል መረጃ አይላክም ወይም አይቀመጥም።",
    howTitle: "እንዴት ሊሰራ ይችላል?",
    step1: "መግባት",
    step1Text: "ተጠቃሚው በቀላል ስልክ ላይ የተፈቀደ USSD ኮድ ያስገባል።",
    step2: "መምረጥ",
    step2Text: "ተጠቃሚው ቋንቋ መርጦ መረጃ፣ ድጋፍ ወይም ሪፖርት አማራጮችን ይመርጣል።",
    step3: "ግንኙነት",
    step3Text: "ስርዓቱ ወደ ተገቢው ቀጣይ እርምጃ ይመራዋል።",
    safetyTitle: "ደህንነትዎ ቅድሚያ አለው",
    safetyText:
      "እውነተኛ አገልግሎት የተረጋገጡ የድጋፍ ድርጅቶችን መጠቀም፣ የግል መረጃን መጠበቅ እና ተጠቃሚን ለአደጋ ሊያጋልጡ የሚችሉ መልዕክቶችን መከላከል አለበት።",
    implementationTitle: "እውነተኛ አገልግሎት ለመጀመር ምን ያስፈልጋል?",
    implementationText:
      "ISHEEF ከቴሌኮም የተፈቀደ USSD ኮድ፣ gateway አቅራቢ፣ ደህንነቱ የተጠበቀ backend እና የተረጋገጡ የድጋፍ አጋሮች ያስፈልጉታል። ይህ ማሳያ ከቴሌኮም ኔትወርክ ጋር አልተገናኘም።",
    emergency: "የአደጋ ጊዜ መመሪያ",
    emergencyText:
      "በአስቸኳይ አደጋ ውስጥ ከሆኑ ወደ ደህንነቱ የተጠበቀ ቦታ ለመሄድ ይሞክሩ፤ የአካባቢዎን የአደጋ ጊዜ አገልግሎት ወይም የሚያምኑትን ሰው ያነጋግሩ።",
    tryAgain: "ማሳያውን ይሞክሩ",
  },
};

export default function UssdPage() {
  const { language } = useLanguage();
  const t = content[language];

  const steps = [
    { number: "01", title: t.step1, description: t.step1Text },
    { number: "02", title: t.step2, description: t.step2Text },
    { number: "03", title: t.step3, description: t.step3Text },
  ];

  return (
    <main className="min-h-screen bg-[#fff8fb] text-[#2c1322]">
      <header className="border-b border-[#f5cde0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9d174d] text-white">
              <ShieldCheck size={22} />
            </span>
            <span className="text-xl font-extrabold">ISHEEF</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#f5cde0] px-4 py-2.5 text-sm font-semibold text-[#703255] transition hover:bg-[#fce7f3]"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">{t.back}</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </div>
      </header>

      <section className="px-5 pb-12 pt-12 md:px-8 md:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fce7f3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9d174d]">
              <WifiOff size={15} />
              {t.badge}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              {t.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#6e475b] sm:text-lg">
              {t.description}
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#f5cde0] bg-[#fff1f7] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#9d174d] shadow-sm">
                <Smartphone size={27} />
              </span>

              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.15em] text-[#9d174d]">
                {t.demoTitle}
              </p>

              <p className="mt-3 text-base leading-7 text-[#6e475b]">
                {t.demoDescription}
              </p>

              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#703255]">
                  {t.codeLabel}
                </p>
                <div className="inline-flex rounded-xl border border-[#f5cde0] bg-white px-6 py-4 font-mono text-2xl font-extrabold tracking-widest text-[#9d174d] shadow-sm">
                  {DEMO_CODE}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                {t.note}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-3 shadow-lg shadow-[#9d174d]/5 sm:p-5">
              <UssdDemo
                hint={t.hint}
                typeCodeLabel={t.codeLabel}
                note={t.note}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#9d174d]">
              ISHEEF USSD
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              {t.howTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-[#f5cde0] bg-[#fffafd] p-6"
              >
                <span className="text-sm font-extrabold tracking-widest text-[#d979a5]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#6e475b]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#f5cde0] bg-white p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-[#9d174d]">
              <ShieldCheck size={22} />
            </div>
            <h2 className="mt-4 text-xl font-extrabold">{t.safetyTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-[#6e475b]">
              {t.safetyText}
            </p>
          </div>

          <div className="rounded-2xl border border-[#f5cde0] bg-white p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-[#9d174d]">
              <Phone size={22} />
            </div>
            <h2 className="mt-4 text-xl font-extrabold">
              {t.implementationTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#6e475b]">
              {t.implementationText}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#2c1322] px-5 py-10 text-white md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold">{t.emergency}</h2>
            <p className="mt-2 text-sm leading-7 text-white/70">
              {t.emergencyText}
            </p>
          </div>

          <Link
            href="/emergency"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#be123c] px-5 py-3 font-bold text-white transition hover:bg-[#9f1239]"
          >
            <PhoneCall size={17} />
            {t.emergency}
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#f5cde0] bg-white px-5 py-6 text-center text-xs text-[#8a6477]">
        © 2026 ISHEEF. Demo experience.
      </footer>
    </main>
  );
}
