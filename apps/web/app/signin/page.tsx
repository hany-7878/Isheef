
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Building2,
  ArrowRight,
  Users,
  LockKeyhole,
  Languages,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n";
import QuickExit from "@/components/QuickExit";

import {
  authenticateDemoUser,
  getDashboardPath,
} from "@/lib/demoAuth";

const content: Record<Language, {
  subtitle: string;
  choose: string;
  admin: string;
  adminDescription: string;
  provider: string;
  providerDescription: string;
  enter: string;
  guest: string;
  demo: string;
}> = {
  en: {
    subtitle: "Safety, support and empowerment. Explore the ISHEEF platform.",
    choose: "Choose a demo role",
    admin: "Administrator",
    adminDescription: "Manage reports, users and service providers.",
    provider: "Service Provider",
    providerDescription: "Manage assigned referrals and support requests.",
    enter: "Enter Dashboard",
    guest: "Continue as Guest",
    demo: "Hackathon demonstration · Mock data only",
  },
  om: {
    subtitle: "Nageenya, deeggarsa fi humneessuu. Pilaataformii ISHEEF ilaali.",
    choose: "Gahee agarsiisaa filadhu",
    admin: "Bulchaa",
    adminDescription: "Gabaasa, fayyadamtootaa fi dhaabbilee deeggarsaa bulchi.",
    provider: "Dhaabbata Deeggarsaa",
    providerDescription: "Gabaasa deeggarsaa fi gaaffiiwwan bulchi.",
    enter: "Dashboard Seeni",
    guest: "Akka Keessummaatti Itti Fufi",
    demo: "Agarsiisa hackathon · Odeeffannoo fakkeessaa qofa",
  },
  am: {
    subtitle: "ደህንነት፣ ድጋፍ እና ማብቃት። የISHEEF መድረክን ይመልከቱ።",
    choose: "የማሳያ ሚና ይምረጡ",
    admin: "አስተዳዳሪ",
    adminDescription: "ሪፖርቶችን፣ ተጠቃሚዎችን እና አገልግሎት ሰጪዎችን ያስተዳድሩ።",
    provider: "የድጋፍ አገልግሎት ሰጪ",
    providerDescription: "የተመደቡ ሪፈራሎችን እና የድጋፍ ጥያቄዎችን ያስተዳድሩ።",
    enter: "ወደ Dashboard ግባ",
    guest: "እንደ እንግዳ ቀጥል",
    demo: "የHackathon ማሳያ · ምናባዊ መረጃ ብቻ",
  },
};

export default function SignInPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const t = content[language];

  const enterDashboard = (role: "admin" | "service_provider") => {
    const accounts = {
      admin: {
        email: "admin@isheef.org",
        password: "Admin123!",
      },
      service_provider: {
        email: "provider@isheef.org",
        password: "Provider123!",
      },
    };

    const account = accounts[role];

    const user = authenticateDemoUser(
      account.email,
      account.password
    );

    if (user) {
      router.replace(getDashboardPath(user.role));
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#fff8fb] text-[#2c1322]">
      <QuickExit label="Quick exit" />

      {/* Header */}
      <header className="border-b border-[#f5cde0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9d174d] text-white">
              <ShieldCheck size={24} />
            </span>
            <span className="text-xl font-black">ISHEEF</span>
          </Link>

          <label className="flex items-center gap-2 rounded-xl border border-[#f5cde0] bg-white px-3">
            <Languages size={17} className="text-[#9d174d]" />
            <span className="sr-only">Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent py-2.5 text-sm font-bold outline-none"
            >
              <option value="en">English</option>
              <option value="om">Afaan Oromo</option>
              <option value="am">አማርኛ</option>
            </select>
          </label>
        </div>
      </header>

      {/* Main */}
      <section className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-3xl">

          <div className="mx-auto mb-10 max-w-xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
              <LockKeyhole size={30} />
            </div>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-[#9d174d]">
              ISHEEF DEMO ACCESS
            </p>

            <h1 className="mt-3 text-3xl font-black sm:text-4xl">
              Welcome to ISHEEF
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#703255] sm:text-base">
              {t.subtitle}
            </p>

            <p className="mt-5 font-bold text-[#9d174d]">
              {t.choose}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {/* Admin */}
            <div className="group rounded-3xl border border-[#f5cde0] bg-white p-7 shadow-lg shadow-[#9d174d]/5 transition hover:-translate-y-1 hover:border-[#9d174d] hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
                <ShieldCheck size={28} />
              </div>

              <h2 className="mt-6 text-xl font-black">
                {t.admin}
              </h2>

              <p className="mt-2 min-h-12 text-sm leading-6 text-[#703255]">
                {t.adminDescription}
              </p>

              <div className="mt-5 rounded-xl bg-[#fff8fb] p-3 text-xs leading-6 text-[#703255]">
                <p><strong>Email:</strong> admin@isheef.org</p>
                <p><strong>Password:</strong> Admin123!</p>
              </div>

              <button
                onClick={() => enterDashboard("admin")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#703255]"
              >
                {t.enter}
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Service Provider */}
            <div className="group rounded-3xl border border-[#f5cde0] bg-white p-7 shadow-lg shadow-[#9d174d]/5 transition hover:-translate-y-1 hover:border-[#9d174d] hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
                <Building2 size={28} />
              </div>

              <h2 className="mt-6 text-xl font-black">
                {t.provider}
              </h2>

              <p className="mt-2 min-h-12 text-sm leading-6 text-[#703255]">
                {t.providerDescription}
              </p>

              <div className="mt-5 rounded-xl bg-[#fff8fb] p-3 text-xs leading-6 text-[#703255]">
                <p><strong>Email:</strong> provider@isheef.org</p>
                <p><strong>Password:</strong> Provider123!</p>
              </div>

              <button
                onClick={() => enterDashboard("service_provider")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#703255] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#4d2039]"
              >
                {t.enter}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9d174d] hover:underline"
            >
              <Users size={17} />
              {t.guest}
            </Link>

            <p className="mt-5 text-xs text-[#8a6477]">
              {t.demo}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#f5cde0] bg-white py-4 text-center">
        <p className="text-xs text-[#8a6477]">
          ISHEEF · Safety · Support · Empowerment
        </p>
      </footer>
    </main>
  );
}
