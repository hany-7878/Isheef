import {
  ShieldAlert,
  HeartPulse,
  HeartHandshake,
  Scale,
  House,
  Baby,
  Smartphone,
  FileText,
  ArrowUpRight,
} from "lucide-react";

import { supportOptions } from "../data/support-options";

const icons = {
  "shield-alert": ShieldAlert,
  "heart-pulse": HeartPulse,
  "heart-handshake": HeartHandshake,
  scale: Scale,
  house: House,
  baby: Baby,
  smartphone: Smartphone,
  "file-text": FileText,
};

export default function SupportOptions() {
  return (
    <section className="bg-[#fff8fb] px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#be185d]">
            Support pathways
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#2c1322] sm:text-4xl">
            Different experiences. Different kinds of support.
          </h2>

          <p className="mt-4 leading-7 text-[#6e475b]">
            You may need medical attention, emotional support, legal
            information, a safe place, or simply someone who listens.
            Explore the options that match your situation.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportOptions.map((option) => {
            const Icon =
              icons[option.icon as keyof typeof icons] ?? HeartHandshake;

            return (
              <a
                key={option.id}
                href="#request-support"
                className="group rounded-2xl border border-[#f5cde0] bg-white p-6 transition hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#2c1322]">
                  {option.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#6e475b]">
                  {option.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#be185d]">
                  Explore support
                  <ArrowUpRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}