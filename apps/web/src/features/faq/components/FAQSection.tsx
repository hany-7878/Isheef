
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  MessageCircleQuestion,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";
import { faqs } from "../data/faqs";

export default function FAQSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const content = {
    en: {
      label: "HERE TO HELP",
      title: "Frequently Asked Questions",
      description:
        "You deserve clear information and support. Find answers to common questions about ISHEEF, reporting, privacy, and available services.",
      bottomTitle: "Still need help?",
      bottomDescription:
        "You don't have to figure everything out alone. Explore the support options available to you.",
      contact: "Explore Support",
      note: "Your safety and choices matter.",
    },
    om: {
      label: "SI GARGAARUUF AS JIRRA",
      title: "Gaaffiiwwan Yeroo Baay'ee Gaafataman",
      description:
        "Odeeffannoo ifaa fi deeggarsa argachuun mirga kee dha. ISHEEF, gabaasa, iccitii fi tajaajiloota jiran ilaalchisee deebii argadhu.",
      bottomTitle: "Ammas gargaarsa barbaaddaa?",
      bottomDescription:
        "Waan hunda kophaa kee furuu hin qabdu. Filannoowwan deeggarsa siif jiran ilaali.",
      contact: "Deeggarsa Ilaali",
      note: "Nageenyi kee fi filannoon kee barbaachisaa dha.",
    },
    am: {
      label: "ለመርዳት ዝግጁ ነን",
      title: "በተደጋጋሚ የሚጠየቁ ጥያቄዎች",
      description:
        "ግልጽ መረጃና ድጋፍ ማግኘት የእርስዎ መብት ነው። ስለ ISHEEF፣ ሪፖርት ማድረግ፣ ግላዊነት እና ስለሚገኙ አገልግሎቶች መልሶችን ያግኙ።",
      bottomTitle: "አሁንም እርዳታ ይፈልጋሉ?",
      bottomDescription:
        "ሁሉንም ነገር ብቻዎን መፍታት አያስፈልግም። ያሉትን የድጋፍ አማራጮች ይመልከቱ።",
      contact: "የድጋፍ አማራጮችን ይመልከቱ",
      note: "ደህንነትዎና ምርጫዎ አስፈላጊ ናቸው።",
    },
  };

  const t = content[language];

  return (
    <section
      id="faq"
      className="scroll-mt-24 overflow-hidden bg-[#fff8fb] px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
            <MessageCircleQuestion size={28} />
          </div>

          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9d174d]">
            {t.label}
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2c1322] md:text-4xl lg:text-5xl">
            {t.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#705467] md:text-base">
            {t.description}
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="mx-auto max-w-4xl">
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const panelId = `faq-answer-${faq.id}`;
              const buttonId = `faq-question-${faq.id}`;

              return (
                <article
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#d979a5] bg-white shadow-md shadow-[#9d174d]/5"
                      : "border-[#f5cde0] bg-white hover:border-[#d979a5]"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition ${
                          isOpen
                            ? "bg-[#9d174d] text-white"
                            : "bg-[#fce7f3] text-[#9d174d]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm font-bold leading-7 text-[#2c1322] md:text-base">
                        {faq.question[language]}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "rotate-180 bg-[#fce7f3] text-[#9d174d]"
                          : "bg-[#fff8fb] text-[#703255]"
                      }`}
                    >
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-[#f5cde0]"
                  >
                    <div className="px-5 py-5 pl-[4.5rem] md:px-7 md:pl-[5.5rem]">
                      <p className="text-sm leading-8 text-[#705467] md:text-base">
                        {faq.answer[language]}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Support CTA */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl bg-[#2c1322] px-6 py-9 text-center md:px-12 md:py-12">
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#9d174d]/30 blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-pink-200">
                <ShieldCheck size={25} />
              </div>

              <h3 className="text-2xl font-extrabold text-white md:text-3xl">
                {t.bottomTitle}
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
                {t.bottomDescription}
              </p>

              <Link
                href="/support"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#9d174d] transition hover:-translate-y-0.5 hover:bg-[#fce7f3]"
              >
                {t.contact}
                <ArrowRight size={17} />
              </Link>

              <p className="mt-5 text-xs font-semibold text-pink-200">
                <HelpCircle size={13} className="mr-1 inline" />
                {t.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
