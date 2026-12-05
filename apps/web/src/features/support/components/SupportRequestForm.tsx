"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  LockKeyhole,
  Send,
  ShieldCheck,
} from "lucide-react";

import { abuseTypes } from "../data/support-options";

import type {
  AbuseType,
  SupportNeed,
  SupportUrgency,
  ContactPreference,
} from "../types";

const supportNeeds: {
  id: SupportNeed;
  label: string;
}[] = [
  { id: "immediate-safety", label: "Immediate safety" },
  { id: "medical", label: "Medical assistance" },
  { id: "emotional", label: "Someone to listen" },
  { id: "counselling", label: "Counselling" },
  { id: "legal", label: "Legal guidance" },
  { id: "shelter", label: "Safe accommodation" },
  { id: "child-protection", label: "Child protection" },
  { id: "digital-safety", label: "Digital safety" },
  { id: "reporting-guidance", label: "Understand reporting options" },
  { id: "general-guidance", label: "I'm not sure yet" },
];

export default function SupportRequestForm() {
  const [selectedAbuse, setSelectedAbuse] = useState<AbuseType[]>([]);
  const [selectedNeeds, setSelectedNeeds] = useState<SupportNeed[]>([]);
  const [urgency, setUrgency] = useState<SupportUrgency>("unsure");
  const [preference, setPreference] =
    useState<ContactPreference>("anonymous");
  const [description, setDescription] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  function toggleItem<T extends string>(
    value: T,
    selected: T[],
    update: (values: T[]) => void,
  ) {
    update(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Demo only: no information is sent to a server or stored.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-green-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={34} />
        </div>

        <h3 className="mt-5 text-2xl font-extrabold text-[#2c1322]">
          Your demo request is ready
        </h3>

        <p className="mx-auto mt-3 max-w-lg leading-7 text-[#6e475b]">
          This is a demonstration. Your information has not been sent to a
          support organization or saved. A real version will need a secure,
          consent-based process to connect you with appropriate support.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 rounded-xl bg-[#9d174d] px-6 py-3 font-bold text-white hover:bg-[#703255]"
        >
          Back to form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#f5cde0] bg-white p-6 shadow-sm sm:p-9"
    >
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
          <HeartIcon />
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-[#2c1322]">
            Tell us what kind of support you need
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#6e475b]">
            You can select multiple options. You do not have to share
            personal details.
          </p>
        </div>
      </div>

      <div className="space-y-9">
        <section>
          <h3 className="font-bold text-[#2c1322]">
            1. What kind of experience are you facing?
          </h3>
          <p className="mt-1 text-sm text-[#6e475b]">
            Select all that apply. You can also choose “I'm not sure.”
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {abuseTypes.map((item) => {
              const checked = selectedAbuse.includes(item.id);

              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                    checked
                      ? "border-[#be185d] bg-[#fff1f7]"
                      : "border-[#f5cde0] hover:bg-[#fff8fb]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleItem(item.id, selectedAbuse, setSelectedAbuse)
                    }
                    className="mt-1 h-4 w-4 accent-[#be185d]"
                  />

                  <span>
                    <span className="block text-sm font-bold text-[#2c1322]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#6e475b]">
                      {item.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="font-bold text-[#2c1322]">
            2. What kind of help would you like?
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {supportNeeds.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition ${
                  selectedNeeds.includes(item.id)
                    ? "border-[#be185d] bg-[#fff1f7] text-[#9d174d]"
                    : "border-[#f5cde0] text-[#573647] hover:bg-[#fff8fb]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedNeeds.includes(item.id)}
                  onChange={() =>
                    toggleItem(item.id, selectedNeeds, setSelectedNeeds)
                  }
                  className="h-4 w-4 accent-[#be185d]"
                />
                {item.label}
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold text-[#2c1322]">
            3. How urgent is your situation?
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { id: "immediate", label: "I may be in danger right now" },
              { id: "urgent", label: "I need help soon" },
              { id: "not-urgent", label: "I want guidance when possible" },
              { id: "unsure", label: "I'm not sure" },
            ].map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition ${
                  urgency === item.id
                    ? "border-[#be185d] bg-[#fff1f7] text-[#9d174d]"
                    : "border-[#f5cde0] text-[#573647]"
                }`}
              >
                <input
                  type="radio"
                  name="urgency"
                  value={item.id}
                  checked={urgency === item.id}
                  onChange={() =>
                    setUrgency(item.id as SupportUrgency)
                  }
                  className="h-4 w-4 accent-[#be185d]"
                />
                {item.label}
              </label>
            ))}
          </div>

          <p className="mt-3 text-xs leading-5 text-[#9d174d]">
            This form is not an emergency service and is not monitored.
            If you are in immediate danger, seek emergency help directly
            if it is safe to do so.
          </p>
        </section>

        <section>
          <h3 className="font-bold text-[#2c1322]">
            4. How would you prefer to access support?
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { id: "anonymous", label: "Explore anonymously" },
              { id: "phone", label: "Phone contact" },
              { id: "message", label: "Message" },
              { id: "in-person", label: "In-person support" },
            ].map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition ${
                  preference === item.id
                    ? "border-[#be185d] bg-[#fff1f7] text-[#9d174d]"
                    : "border-[#f5cde0] text-[#573647]"
                }`}
              >
                <input
                  type="radio"
                  name="preference"
                  value={item.id}
                  checked={preference === item.id}
                  onChange={() =>
                    setPreference(item.id as ContactPreference)
                  }
                  className="h-4 w-4 accent-[#be185d]"
                />
                {item.label}
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold text-[#2c1322]">
            5. Is there anything else you want us to understand?
          </h3>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            maxLength={1000}
            placeholder="Optional. Share only what you feel comfortable sharing."
            className="mt-4 w-full rounded-xl border border-[#f5cde0] bg-[#fffafd] p-4 text-sm text-[#2c1322] outline-none transition placeholder:text-[#a78b99] focus:border-[#be185d] focus:ring-2 focus:ring-pink-100"
          />
          <p className="mt-1 text-right text-xs text-[#8b6879]">
            {description.length}/1000
          </p>
        </section>

        <section className="rounded-2xl bg-[#fff5f9] p-5">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(event) => setIsAnonymous(event.target.checked)}
              className="mt-1 h-4 w-4 accent-[#be185d]"
            />

            <span>
              <span className="block text-sm font-bold text-[#2c1322]">
                I want to remain anonymous
              </span>
              <span className="mt-1 block text-xs leading-5 text-[#6e475b]">
                This demo does not ask for your name, phone number, or
                address. A real service must explain what information it
                collects before requesting consent.
              </span>
            </span>
          </label>
        </section>

        <div className="flex flex-col gap-4 border-t border-[#f5cde0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-[#6e475b]">
            <LockKeyhole size={16} />
            Demo only — information is not transmitted.
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-7 py-3.5 font-bold text-white transition hover:bg-[#703255]"
          >
            Continue <Send size={17} />
          </button>
        </div>
      </div>
    </form>
  );
}

function HeartIcon() {
  return <ShieldCheck size={25} />;
}