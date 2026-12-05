import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

export default function SupportHero() {
  return (
    <section className="relative overflow-hidden bg-[#2c1322] px-5 py-16 text-white sm:py-20">
      <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-pink-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/10 px-4 py-2 text-sm text-pink-100">
            <HeartHandshake size={16} />
            You are not alone
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            You deserve to feel{" "}
            <span className="text-pink-300">safe, heard,</span> and supported.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/75">
            Every experience is different. Whether you are facing physical,
            emotional, sexual, economic, or online abuse, you can explore
            support options at your own pace.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#request-support"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-500 px-6 py-3 font-bold text-white transition hover:bg-pink-400"
            >
              Find Support <ArrowRight size={18} />
            </Link>

            <Link
              href="/learn"
              className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Learn About Abuse
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/20 text-pink-200">
            <ShieldCheck size={30} />
          </div>

          <h2 className="text-xl font-bold">Your choices matter</h2>

          <ul className="mt-5 space-y-4 text-sm leading-6 text-white/75">
            <li>• You decide what you want to share.</li>
            <li>• You can explore options without making a report.</li>
            <li>• You can seek help without being judged.</li>
            <li>• Your safety comes before everything else.</li>
          </ul>

          <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-6 text-pink-100/70">
            If you are in immediate danger, prioritize getting to a safer
            place and contacting an appropriate emergency service or trusted
            person if it is safe to do so.
          </p>
        </div>
      </div>
    </section>
  );
}