
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

export default function ReportHero() {
  return (
    <section className="relative overflow-hidden bg-[#2c1322] px-5 py-16 text-white sm:py-20">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/10 px-4 py-2 text-sm text-pink-100">
            <HeartHandshake size={17} />
            A safe place to ask for help
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Your experience deserves to be{" "}
            <span className="text-pink-300">heard.</span>
          </h1>

          <p className="mt-6 max-w-xl leading-8 text-white/75">
            You can report something happening to you, raise a concern
            about someone else, or ask for guidance when you are unsure.
            You do not need to have all the answers.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#start-report"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-500 px-6 py-3 font-bold text-white transition hover:bg-pink-400"
            >
              Start a report <ArrowRight size={18} />
            </Link>

            <Link
              href="/support"
              className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore support
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/20 text-pink-200">
            <ShieldCheck size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold">
            You are in control of your choices
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-6 text-white/75">
            <p>• You can share only what you feel comfortable sharing.</p>
            <p>• You can raise a concern without providing evidence.</p>
            <p>• You can explore support without making a formal report.</p>
            <p>• You can request accessible communication.</p>
          </div>

          <div className="mt-6 flex gap-3 border-t border-white/10 pt-5">
            <LockKeyhole className="mt-1 shrink-0 text-pink-300" size={19} />
            <p className="text-xs leading-6 text-white/65">
              This demonstration does not transmit reports to authorities
              or support organizations. A real service must clearly explain
              privacy and safeguarding limits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
