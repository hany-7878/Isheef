
"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import type { Referral, ReferralStatus } from "../types";
import { initialReferrals } from "../data/referrals";

const statusStyles: Record<ReferralStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Accepted: "bg-blue-50 text-blue-700",
  Declined: "bg-red-50 text-red-700",
  "In Progress": "bg-purple-50 text-purple-700",
  Completed: "bg-green-50 text-green-700",
};

export default function ProviderReferrals() {
  const [referrals, setReferrals] =
    useState<Referral[]>(initialReferrals);

  const [filter, setFilter] = useState("All");

  function updateStatus(id: string, status: ReferralStatus) {
    setReferrals((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  const filtered = referrals.filter(
    (item) => filter === "All" || item.status === filter
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#2c1322]">
          Referral Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage incoming service requests.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Demonstration only. Accepting or declining a referral does not
        notify a real person or organization.
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Pending", "Accepted", "Declined", "In Progress", "Completed"].map(
          (item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-xs font-bold ${
                filter === item
                  ? "bg-[#9d174d] text-white"
                  : "border border-[#f5cde0] bg-white text-gray-600"
              }`}
            >
              {item}
            </button>
          )
        )}
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#f5cde0] bg-white p-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <p className="text-xs font-bold text-[#9d174d]">
                  {item.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#2c1322]">
                  {item.service}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {item.category} · {item.location}
                </p>
              </div>

              <div className="flex flex-wrap items-start gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                  {item.priority} priority
                </span>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[item.status]}`}
                >
                  {item.status}
                </span>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-[#fff8fb] p-4 text-sm leading-6 text-gray-600">
              {item.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
              <Clock size={14} />
              Received: {item.receivedAt}
              <span className="mx-1">·</span>
              <ShieldCheck size={14} />
              Consent: {item.consentConfirmed ? "Confirmed in demo" : "Not confirmed"}
            </div>

            {item.status === "Pending" && (
              <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                <button
                  onClick={() => updateStatus(item.id, "Accepted")}
                  className="flex items-center gap-2 rounded-xl bg-[#9d174d] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#831843]"
                >
                  <CheckCircle2 size={16} />
                  Accept referral
                </button>

                <button
                  onClick={() => updateStatus(item.id, "Declined")}
                  className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"
                >
                  <XCircle size={16} />
                  Decline
                </button>
              </div>
            )}

            {item.status === "Accepted" && (
              <button
                onClick={() => updateStatus(item.id, "In Progress")}
                className="mt-4 rounded-xl bg-[#fce7f3] px-4 py-2.5 text-sm font-bold text-[#9d174d]"
              >
                Mark as in progress
              </button>
            )}

            {item.status === "In Progress" && (
              <button
                onClick={() => updateStatus(item.id, "Completed")}
                className="mt-4 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-bold text-green-700"
              >
                Mark as completed
              </button>
            )}
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#f5cde0] bg-white p-10 text-center text-sm text-gray-500">
            No referrals found for this status.
          </div>
        )}
      </div>
    </div>
  );
}
