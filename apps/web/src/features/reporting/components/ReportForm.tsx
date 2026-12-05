
"use client";

import { useState } from "react";
import type { ReportPathway } from "../types";
import type { ReportDetailsData } from "./ReportDetails";
import ReportingPathway from "./ReportingPathway";
import ReportDetails from "./ReportDetails";

export default function ReportForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pathway, setPathway] = useState<ReportPathway | null>(null);
  const [details, setDetails] = useState<ReportDetailsData | null>(null);

  if (step === 2 && pathway) {
    return (
      <ReportDetails
        pathway={pathway}
        onBack={() => setStep(1)}
        onContinue={(data) => {
          setDetails(data);
          setStep(3);
        }}
      />
    );
  }

  if (step === 3 && details) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="rounded-3xl border border-[#f5cde0] bg-white p-8">
          <p className="text-sm font-bold text-[#9d174d]">Step 3 of 3</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#2c1322]">
            Your details have been collected
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#6e475b]">
            Next, we will ask about safe contact preferences, optional
            information about the situation, and consent for a support referral.
          </p>
          <p className="mt-5 rounded-xl bg-[#fff8fb] p-4 text-xs leading-5 text-[#6e475b]">
            Demo only: nothing has been sent or saved. We will build the final
            review and submission step next.
          </p>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-6 rounded-xl border border-[#e8bfd3] px-5 py-3 text-sm font-bold text-[#703255]"
          >
            Back to details
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="start-report">
      <ReportingPathway
        selected={pathway}
        onSelect={(value) => {
          setPathway(value);
          setStep(1);
        }}
      />

      <div className="mx-auto max-w-3xl px-5 pb-16">
        <button
          type="button"
          disabled={!pathway}
          onClick={() => setStep(2)}
          className="w-full rounded-xl bg-[#9d174d] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#703255] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue to report details
        </button>
      </div>
    </section>
  );
}
