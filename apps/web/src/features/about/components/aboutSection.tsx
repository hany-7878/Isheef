
"use client";

import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  Users,
  ArrowRight,
  Eye,
  HandHeart,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function AboutSection() {
  const { language } = useLanguage();

  const content = {
    en: {
      label: "ABOUT ISHEEF",
      title: "Creating a safer future starts with awareness.",
      description:
        "ISHEEF is a women-centered initiative that helps people recognize gender-based violence, raise concerns, and explore pathways to support. We believe everyone deserves to live with safety, dignity, and respect.",
      missionTitle: "Our Mission",
      mission:
        "To make awareness, safe reporting pathways, and support more accessible to people experiencing or witnessing gender-based violence.",
      visionTitle: "Our Vision",
      vision:
        "A society where everyone can recognize harmful behavior, speak up without fear, and access support with dignity.",
      approachTitle: "What Makes ISHEEF Different?",
      approachDescription:
        "We go beyond reporting. We combine awareness, accessible reporting pathways, support connections, and community participation.",
      features: [
        {
          title: "Awareness First",
          description:
            "Helping people understand different forms of abuse and recognize harmful behavior that may otherwise be normalized.",
        },
        {
          title: "Accessible Reporting",
          description:
            "Providing a simple way to raise concerns about personal experiences or situations affecting others.",
        },
        {
          title: "Support and Referral",
          description:
            "Helping people explore appropriate support options and request connections with verified providers.",
        },
        {
          title: "Community Education",
          description:
            "Promoting awareness through digital platforms, schools, communities, radio, and television.",
        },
      ],
      valuesTitle: "Our Commitment",
      valuesDescription:
        "Every person's experience matters. We are committed to building an approach centered on safety, privacy, dignity, and informed choice.",
      ctaTitle: "Together, we can build safer communities.",
      ctaDescription:
        "Whether you need information, want to raise a concern, or want to help someone access support, ISHEEF is a place to start.",
      report: "Raise a Concern",
      support: "Explore Support",
    },
    om: {
      label: "WAA'EE ISHEEF",
      title: "Fuuldura nageenya qabu ijaaruun hubannoo irraa jalqaba.",
      description:
        "ISHEEF hojii dubartoota giddu galeessa godhate yoo ta'u, namoonni miidhaa koorniyaa irratti hundaa'e akka hubatan, yaaddoo isaanii akka dhiyeessan, fi karaa deeggarsaa akka barbaadan gargaara. Namni hundi nageenya, kabajaa fi ulfina waliin jiraachuu qaba jennee amanna.",
      missionTitle: "Kaayyoo Keenya",
      mission:
        "Hubannoo, karaa gabaasa nageenya qabu, fi deeggarsa namoota miidhaa koorniyaa irratti hundaa'e mudate ykn argan biraan ga'uuf hojjechuu.",
      visionTitle: "Mul'ata Keenya",
      vision:
        "Hawaasa namni hundi amala miidhaa geessisu adda baasee, sodaa malee dubbachuu fi kabajaan deeggarsa argachuu danda'u ijaaruu.",
      approachTitle: "Wanti ISHEEF Adda Taasisu Maali?",
      approachDescription:
        "Gabaasa qofa irratti hin daangeffamnu. Hubannoo, karaa gabaasaa salphaa, walitti hidhamiinsa deeggarsaa fi hirmaannaa hawaasaa walitti fidna.",
      features: [
        {
          title: "Hubannoo Dursa",
          description:
            "Namoonni gosoota miidhaa adda addaa akka hubatanii fi amala miidhaa geessisu akka adda baafatan gargaaruu.",
        },
        {
          title: "Gabaasa Salphaa",
          description:
            "Muuxannoo dhuunfaa ykn haala nama biraa irratti yaaddoo dhiyeessuuf karaa salphaa kennuu.",
        },
        {
          title: "Deeggarsa fi Qajeelfama",
          description:
            "Filannoowwan deeggarsa mijatoo akka argatan fi tajaajiloota mirkanaa'an waliin wal qunnaman gargaaruu.",
        },
        {
          title: "Barnoota Hawaasaa",
          description:
            "Miidiyaa dijitaalaa, manneen barnootaa, hawaasa, raadiyoo fi televizhinii fayyadamuun hubannoo babal'isuu.",
        },
      ],
      valuesTitle: "Waadaa Keenya",
      valuesDescription:
        "Muuxannoon nama hundaa barbaachisaa dha. Nageenya, iccitii, kabajaa fi filannoo ifaa giddu galeessa kan godhate hojimaata ijaaruuf hojjenna.",
      ctaTitle: "Waliin taanee hawaasa nageenya qabu ijaaruu dandeenya.",
      ctaDescription:
        "Odeeffannoo yoo barbaadde, yaaddoo yoo dhiyeessuu barbaadde, ykn nama biraa deeggarsa akka argatu gargaaruu yoo barbaadde, ISHEEF bakka jalqabaa dha.",
      report: "Yaaddoo Dhiyeessi",
      support: "Deeggarsa Ilaali",
    },
    am: {
      label: "ስለ ISHEEF",
      title: "ደህንነት የተሞላበት ወደፊት መገንባት ከግንዛቤ ይጀምራል።",
      description:
        "ISHEEF ሰዎች ጾታዊ ጥቃትን እንዲለዩ፣ ስጋቶችን እንዲያቀርቡ እና የድጋፍ መንገዶችን እንዲያገኙ ለመርዳት የተዘጋጀ ሴቶችን ማዕከል ያደረገ ተነሳሽነት ነው። ሁሉም ሰው በደህንነት፣ በክብር እና በመከባበር መኖር ይገባዋል ብለን እናምናለን።",
      missionTitle: "ተልዕኮአችን",
      mission:
        "በጾታዊ ጥቃት ለተጎዱ ወይም ጥቃትን ለተመለከቱ ሰዎች ግንዛቤን፣ ደህንነቱ የተጠበቀ የሪፖርት መንገድን እና ድጋፍን በቀላሉ ማዳረስ።",
      visionTitle: "ራዕያችን",
      vision:
        "ሁሉም ሰው ጎጂ ባህሪን የሚለይበት፣ ያለ ፍርሃት የሚናገርበት እና በክብር ድጋፍ የሚያገኝበት ማህበረሰብ መፍጠር።",
      approachTitle: "ISHEEFን የተለየ የሚያደርገው ምንድን ነው?",
      approachDescription:
        "ከሪፖርት ማድረግ በላይ እንሄዳለን። ግንዛቤን፣ ቀላል የሪፖርት መንገዶችን፣ የድጋፍ ግንኙነቶችን እና የማህበረሰብ ተሳትፎን እናጣምራለን።",
      features: [
        {
          title: "ግንዛቤ ቅድሚያ",
          description:
            "ሰዎች የተለያዩ የጥቃት አይነቶችን እንዲረዱና ጎጂ ባህሪያትን እንዲለዩ መርዳት።",
        },
        {
          title: "ቀላል ሪፖርት ማድረግ",
          description:
            "ስለ ግል ልምድ ወይም ሌላ ሰውን ስለሚመለከት ሁኔታ ስጋትን ለማቅረብ ቀላል መንገድ መስጠት።",
        },
        {
          title: "ድጋፍ እና ማገናኘት",
          description:
            "ተስማሚ የድጋፍ አማራጮችን እንዲያገኙና ከተረጋገጡ አገልግሎት ሰጪዎች ጋር እንዲገናኙ መርዳት።",
        },
        {
          title: "የማህበረሰብ ትምህርት",
          description:
            "በዲጂታል መድረኮች፣ በትምህርት ቤቶች፣ በማህበረሰብ፣ በሬዲዮ እና በቴሌቪዥን ግንዛቤን ማስፋፋት።",
        },
      ],
      valuesTitle: "ቁርጠኝነታችን",
      valuesDescription:
        "የእያንዳንዱ ሰው ተሞክሮ አስፈላጊ ነው። ደህንነትን፣ ግላዊነትን፣ ክብርን እና በነፃ የመወሰን መብትን የሚያስቀድም አቀራረብ ለመገንባት ቁርጠኞች ነን።",
      ctaTitle: "በጋራ ደህንነቱ የተጠበቀ ማህበረሰብ መገንባት እንችላለን።",
      ctaDescription:
        "መረጃ ቢፈልጉ፣ ስጋት ማቅረብ ቢፈልጉ ወይም ሌላ ሰው ድጋፍ እንዲያገኝ መርዳት ቢፈልጉ፣ ISHEEF መጀመሪያ መሄድ የሚችሉበት ቦታ ነው።",
      report: "ስጋት ያቅርቡ",
      support: "የድጋፍ አማራጮችን ይመልከቱ",
    },
  };

  const t = content[language];

  const featureIcons = [Eye, ShieldCheck, HeartHandshake, Users];

  return (
    <section
      id="about"
      className="scroll-mt-24 bg-white px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9d174d]">
              {t.label}
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#2c1322] md:text-5xl">
              {t.title}
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#705467] md:text-base">
              {t.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/report"
                className="inline-flex items-center gap-2 rounded-xl bg-[#9d174d] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#703255]"
              >
                {t.report}
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-xl border border-[#f5cde0] bg-[#fff8fb] px-5 py-3.5 text-sm font-bold text-[#703255] transition hover:bg-[#fce7f3]"
              >
                {t.support}
              </Link>
            </div>
          </div>

          {/* Mission and vision */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-[#fff1f7] p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#9d174d]">
                <HeartHandshake size={25} />
              </div>

              <h3 className="text-xl font-extrabold text-[#2c1322]">
                {t.missionTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#705467]">
                {t.mission}
              </p>
            </div>

            <div className="rounded-3xl bg-[#2c1322] p-7 sm:mt-12">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-pink-200">
                <ShieldCheck size={25} />
              </div>

              <h3 className="text-xl font-extrabold text-white">
                {t.visionTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/75">
                {t.vision}
              </p>
            </div>
          </div>
        </div>

        {/* Difference */}
        <div className="mt-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9d174d]">
              ISHEEF APPROACH
            </span>

            <h3 className="mt-4 text-3xl font-extrabold text-[#2c1322] md:text-4xl">
              {t.approachTitle}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#705467] md:text-base">
              {t.approachDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#f5cde0] bg-[#fff8fb] p-6 transition hover:-translate-y-1 hover:border-[#d979a5] hover:shadow-lg hover:shadow-[#9d174d]/5"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                    <Icon size={24} />
                  </div>

                  <h4 className="text-lg font-extrabold text-[#2c1322]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#705467]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Commitment */}
        <div className="mt-20 rounded-3xl border border-[#f5cde0] bg-[#fff8fb] p-7 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#9d174d]">
              <HandHeart size={29} />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-[#2c1322] md:text-2xl">
                {t.valuesTitle}
              </h3>

              <p className="mt-3 max-w-4xl text-sm leading-7 text-[#705467] md:text-base">
                {t.valuesDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 rounded-3xl bg-[#2c1322] px-6 py-12 text-center md:px-12">
          <BookOpen
            size={32}
            className="mx-auto mb-5 text-pink-200"
          />

          <h3 className="text-2xl font-extrabold text-white md:text-3xl">
            {t.ctaTitle}
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75">
            {t.ctaDescription}
          </p>

          <Link
            href="/learn"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#9d174d] transition hover:bg-[#fce7f3]"
          >
            {t.label}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
