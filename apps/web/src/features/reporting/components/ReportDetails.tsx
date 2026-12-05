
"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";
import type {
  ReportPathway,
  AbuseCategory,
  AffectedPersonAge,
  ReporterRelationship,
  DisabilitySupport,
  CommunicationNeed,
} from "../types";

export type ReportDetailsData = {
  abuseCategories: AbuseCategory[];
  affectedPersonAge: AffectedPersonAge;
  reporterRelationship?: ReporterRelationship;
  disabilitySupport: DisabilitySupport[];
  communicationNeeds: CommunicationNeed[];
  supportNeeds: string[];
};

type Props = {
  pathway: ReportPathway;
  onBack: () => void;
  onContinue: (data: ReportDetailsData) => void;
};

const abuseOptions: { value: AbuseCategory; label: string }[] = [
  { value: "physical", label: "Physical harm" },
  { value: "sexual", label: "Sexual abuse" },
  { value: "emotional", label: "Emotional abuse" },
  { value: "psychological", label: "Psychological abuse or intimidation" },
  { value: "economic", label: "Financial or economic control" },
  { value: "verbal", label: "Threats or verbal abuse" },
  { value: "digital", label: "Digital abuse or online harassment" },
  { value: "harassment", label: "Harassment" },
  { value: "stalking", label: "Stalking or unwanted monitoring" },
  { value: "coercive-control", label: "Controlling behaviour" },
  { value: "neglect", label: "Neglect" },
  { value: "exploitation", label: "Exploitation" },
  { value: "discrimination", label: "Discrimination" },
  { value: "other", label: "Something else" },
  { value: "unsure", label: "I am not sure" },
];

const ageOptions: { value: AffectedPersonAge; label: string }[] = [
  { value: "under-13", label: "Under 13" },
  { value: "13-17", label: "13–17" },
  { value: "18-24", label: "18–24" },
  { value: "25-59", label: "25–59" },
  { value: "60-plus", label: "60 or older" },
  { value: "unknown", label: "I don't know / Prefer not to say" },
];

const relationshipOptions: { value: ReporterRelationship; label: string }[] = [
  { value: "friend", label: "Friend" },
  { value: "family", label: "Family member" },
  { value: "neighbour", label: "Neighbour" },
  { value: "teacher", label: "Teacher" },
  { value: "health-worker", label: "Health worker" },
  { value: "community-member", label: "Community member" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const disabilityOptions: { value: DisabilitySupport; label: string }[] = [
  { value: "mobility", label: "Mobility support" },
  { value: "visual", label: "Visual support" },
  { value: "hearing", label: "Hearing support" },
  { value: "speech", label: "Speech or communication support" },
  { value: "intellectual", label: "Learning or understanding support" },
  { value: "psychosocial", label: "Psychosocial support" },
  { value: "neurodevelopmental", label: "Neurodevelopmental support" },
  { value: "chronic-condition", label: "Support for a long-term condition" },
  { value: "multiple", label: "More than one support need" },
  { value: "other", label: "Other support need" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const communicationOptions: { value: CommunicationNeed; label: string }[] = [
  { value: "plain-language", label: "Simple, clear language" },
  { value: "sign-language", label: "Sign language" },
  { value: "audio", label: "Audio information" },
  { value: "large-text", label: "Large text" },
  { value: "screen-reader", label: "Screen-reader friendly support" },
  { value: "trusted-assistant", label: "Help from someone I trust" },
  { value: "extra-time", label: "Extra time" },
  { value: "quiet-environment", label: "A quiet and calm environment" },
  { value: "interpreter", label: "An interpreter" },
];

const supportOptions = [
  { value: "immediate-safety", label: "Help to stay safe" },
  { value: "medical", label: "Medical care" },
  { value: "psychological", label: "Emotional or psychological support" },
  { value: "child-protection", label: "Child protection support" },
  { value: "disability-access", label: "Disability-accessible support" },
  { value: "legal", label: "Legal information or support" },
  { value: "safe-accommodation", label: "Safe accommodation" },
  { value: "counselling", label: "Counselling" },
  { value: "digital-safety", label: "Digital safety support" },
  { value: "information-only", label: "I only need information" },
];

const inputClass =
  "w-full rounded-xl border border-[#f0c8dc] bg-white px-4 py-3 text-sm text-[#2c1322] outline-none focus:border-[#9d174d] focus:ring-2 focus:ring-[#fce7f3]";

const sectionTitle = "mb-3 block text-sm font-bold text-[#2c1322]";

export default function ReportDetails({ pathway, onBack, onContinue }: Props) {
  const [categories, setCategories] = useState<AbuseCategory[]>([]);
  const [age, setAge] = useState<AffectedPersonAge>("unknown");
  const [relationship, setRelationship] = useState<ReporterRelationship | "">("");
  const [disability, setDisability] = useState<DisabilitySupport[]>([]);
  const [communication, setCommunication] = useState<CommunicationNeed[]>([]);
  const [support, setSupport] = useState<string[]>([]);

  const isSomeoneElse = pathway === "someone-else";
  const isChild = pathway === "child-safety";
  const showAccessibility = pathway === "disability-related";

  function toggleValue<T extends string>(
    values: T[],
    value: T,
    update: (next: T[]) => void
  ) {
    update(
      values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value]
    );
  }

  function handleContinue() {
    onContinue({
      abuseCategories: categories,
      affectedPersonAge: age,
      ...(isSomeoneElse && relationship
        ? { reporterRelationship: relationship as ReporterRelationship }
        : {}),
      disabilitySupport: disability,
      communicationNeeds: communication,
      supportNeeds: support,
    });
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-12" id="report-details">
      <div className="mb-7 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#703255] hover:text-[#9d174d]"
        >
          <ArrowLeft size={17} />
          Back
        </button>
        <span className="rounded-full bg-[#fce7f3] px-4 py-2 text-xs font-bold text-[#9d174d]">
          Step 2 of 3
        </span>
      </div>

      <div className="mb-8">
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#9d174d]">
          Tell us what support is needed
        </p>
        <h2 className="text-2xl font-extrabold text-[#2c1322] sm:text-3xl">
          A few details about the situation
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6e475b]">
          Share only what feels safe. You can skip questions you do not want to
          answer. You do not need to prove what happened.
        </p>
      </div>

      <div className="space-y-8 rounded-3xl border border-[#f5cde0] bg-white p-5 shadow-sm sm:p-8">
        <div>
          <label className={sectionTitle}>
            What kind of concern are you reporting?
          </label>
          <p className="mb-4 text-xs text-[#6e475b]">
            Select all that apply. You can choose “I am not sure”.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {abuseOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#f5cde0] p-3 text-sm hover:bg-[#fff8fb]"
              >
                <input
                  type="checkbox"
                  checked={categories.includes(option.value)}
                  onChange={() =>
                    toggleValue(categories, option.value, setCategories)
                  }
                  className="h-4 w-4 accent-[#9d174d]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className={sectionTitle}>Age of the person affected</label>
          <p className="mb-3 text-xs text-[#6e475b]">
            Optional. Choose “I don't know” if you are unsure.
          </p>
          <select
            value={age}
            onChange={(event) =>
              setAge(event.target.value as AffectedPersonAge)
            }
            className={inputClass}
          >
            {ageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {isSomeoneElse && (
          <div>
            <label className={sectionTitle}>
              How do you know the person?
            </label>
            <select
              value={relationship}
              onChange={(event) =>
                setRelationship(event.target.value as ReporterRelationship | "")
              }
              className={inputClass}
            >
              <option value="">Choose if you want to</option>
              {relationshipOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-[#6e475b]">
              You do not need to provide the person's name or your own identity here.
            </p>
          </div>
        )}

        {isChild && (
          <div className="rounded-2xl border border-[#f5cde0] bg-[#fff8fb] p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-[#9d174d]" size={21} />
              <div>
                <h3 className="text-sm font-bold text-[#2c1322]">
                  Child safety comes first
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#6e475b]">
                  Do not question a child repeatedly or ask them to provide
                  detailed evidence. If a child may be in immediate danger,
                  seek help from an appropriate local child-protection or
                  emergency service. Do not contact a person who may be causing
                  harm.
                </p>
              </div>
            </div>
          </div>
        )}

        {showAccessibility && (
          <div className="space-y-5 rounded-2xl bg-[#fff8fb] p-4 sm:p-5">
            <div>
              <label className={sectionTitle}>
                What kind of access support would help?
              </label>
              <p className="mb-3 text-xs text-[#6e475b]">
                Optional. You do not need to disclose a diagnosis.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {disabilityOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#f5cde0] bg-white p-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={disability.includes(option.value)}
                      onChange={() =>
                        toggleValue(disability, option.value, setDisability)
                      }
                      className="h-4 w-4 accent-[#9d174d]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={sectionTitle}>
                How would you prefer to communicate?
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                {communicationOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#f5cde0] bg-white p-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={communication.includes(option.value)}
                      onChange={() =>
                        toggleValue(communication, option.value, setCommunication)
                      }
                      className="h-4 w-4 accent-[#9d174d]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        <div>
          <label className={sectionTitle}>
            What kind of support would be helpful?
          </label>
          <p className="mb-3 text-xs text-[#6e475b]">
            Select any support the person may need.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {supportOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#f5cde0] p-3 text-sm hover:bg-[#fff8fb]"
              >
                <input
                  type="checkbox"
                  checked={support.includes(option.value)}
                  onChange={() =>
                    toggleValue(support, option.value, setSupport)
                  }
                  className="h-4 w-4 accent-[#9d174d]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#fff8fb] p-4">
          <div className="flex items-start gap-3">
            <HeartHandshake size={21} className="mt-1 shrink-0 text-[#9d174d]" />
            <p className="text-xs leading-5 text-[#6e475b]">
              Choosing a support need does not automatically send a referral.
              A referral should only happen after the person's informed consent
              and confirmation that the service is appropriate.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#f5cde0] pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-[#e8bfd3] px-6 py-3 text-sm font-bold text-[#703255] hover:bg-[#fff8fb]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-6 py-3 text-sm font-bold text-white hover:bg-[#703255]"
          >
            Continue
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
