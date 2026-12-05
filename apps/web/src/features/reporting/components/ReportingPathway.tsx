
"use client";

import {
  UserRound,
  Users,
  Baby,
  Accessibility,
  CircleHelp,
  CheckCircle2,
} from "lucide-react";

import type { ReportPathway } from "../types";
import { reportingOptions } from "../data/report-options";

const icons = {
  user: UserRound,
  users: Users,
  baby: Baby,
  accessibility: Accessibility,
  "help-circle": CircleHelp,
};

type Props = {
  selected: ReportPathway | null;
  onSelect: (pathway: ReportPathway) => void;
};

export default function ReportingPathway({
  selected,
  onSelect,
}: Props) {
  return (
    <section>
      <div>
        <p className="text-sm font-bold uppercase tracking-wider text-[#be185d]">
          Step 01
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#2c1322]">
          How would you like to report?
        </h2>

        <p className="mt-3 leading-7 text-[#6e475b]">
          Choose the option that best describes your situation.
          You can change your choice at any time.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {reportingOptions.map((option) => {
          const Icon =
            icons[option.icon as keyof typeof icons] ?? CircleHelp;

          const isSelected = selected === option.id;

          return (
            <button
              type="button"
              key={option.id}
              onClick={() => onSelect(option.id)}
              aria-pressed={isSelected}
              className={`relative rounded-2xl border p-5 text-left transition ${
                isSelected
                  ? "border-[#be185d] bg-[#fff1f7] ring-2 ring-pink-100"
                  : "border-[#f5cde0] bg-white hover:border-pink-300 hover:shadow-md"
              }`}
            >
              {isSelected && (
                <CheckCircle2
                  size={21}
                  className="absolute right-4 top-4 text-[#be185d]"
                />
              )}

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-pink-200 text-[#9d174d]"
                    : "bg-[#fce7f3] text-[#9d174d]"
                }`}
              >
                <Icon size={23} />
              </div>

              <h3 className="mt-4 pr-6 font-bold text-[#2c1322]">
                {option.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#6e475b]">
                {option.description}
              </p>

              {isSelected && (
                <p className="mt-4 text-xs font-bold text-[#9d174d]">
                  Selected
                </p>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="mt-5 rounded-2xl border border-pink-200 bg-[#fff5f9] p-5">
          <div className="flex gap-3">
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-[#be185d]"
            />

            <div>
              <h3 className="font-bold text-[#2c1322]">
                Guidance for your selection
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#6e475b]">
                {reportingOptions.find(
                  (option) => option.id === selected
                )?.guidance}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
