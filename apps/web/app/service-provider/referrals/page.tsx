
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  ClipboardList,
  MapPin,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Eye,
} from "lucide-react";

type Referral = {
  id: string;
  service: string;
  description: string;
  location: string;
  date: string;
  urgency: "Urgent" | "Normal";
  status: "New" | "Accepted" | "Declined" | "In Progress" | "Completed";
};

const initialReferrals: Referral[] = [
  {
    id: "REF-1042",
    service: "Healthcare",
    description: "Medical assessment and healthcare support requested.",
    location: "Addis Ababa",
    date: "Dec 5, 2026",
    urgency: "Urgent",
    status: "New",
  },
  {
    id: "REF-1041",
    service: "Healthcare",
    description: "Follow-up appointment support requested.",
    location: "Oromia",
    date: "Dec 4, 2026",
    urgency: "Normal",
    status: "New",
  },
  {
    id: "REF-1038",
    service: "Psychosocial Support",
    description: "Confidential counselling referral requested.",
    location: "Addis Ababa",
    date: "Dec 3, 2026",
    urgency: "Normal",
    status: "In Progress",
  },
  {
    id: "REF-1034",
    service: "Legal Aid",
    description: "Legal information and consultation requested.",
    location: "Oromia",
    date: "Dec 2, 2026",
    urgency: "Normal",
    status: "Completed",
  },
];

export default function ProviderReferralsPage() {
  const [referrals, setReferrals] = useState(initialReferrals);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Referral | null>(null);

  const filtered = useMemo(() => referrals.filter((item) => {
    const matchesSearch = `${item.id} ${item.service} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSearch && (filter === "All" || item.status === filter);
  }), [referrals, search, filter]);

  function updateStatus(id: string, status: Referral["status"]) {
    setReferrals((current) =>
      current.map((item) => item.id === id ? { ...item, status } : item)
    );
    setSelected(null);
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9d174d]">
          Referral management
        </p>
        <h1 className="mt-2 text-3xl font-black">Incoming referrals</h1>
        <p className="mt-2 text-sm text-[#76596b]">
          Review referral requests and record your organization's response.
        </p>
      </section>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        <strong>Demo data:</strong> These fictional referral summaries contain no real survivor information. Accepting or declining only changes this local demonstration.
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          ["New", referrals.filter((r) => r.status === "New").length],
          ["In Progress", referrals.filter((r) => r.status === "In Progress").length],
          ["Completed", referrals.filter((r) => r.status === "Completed").length],
        ].map(([label, count]) => (
          <div key={label} className="rounded-2xl border border-[#f5cde0] bg-white p-4">
            <p className="text-sm text-[#76596b]">{label}</p>
            <p className="mt-2 text-2xl font-black">{count}</p>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#f5cde0] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#f5e3ec] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-black">Referral directory</h2>
            <p className="mt-1 text-xs text-[#876d7c]">
              Review and update demo requests
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8290]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search referrals"
                className="w-full rounded-xl border border-[#f0d5e2] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#9d174d] sm:w-52"
              />
            </div>

            <div className="relative">
              <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8290]" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full rounded-xl border border-[#f0d5e2] bg-white py-2.5 pl-9 pr-3 text-sm outline-none sm:w-44"
              >
                {["All", "New", "Accepted", "Declined", "In Progress", "Completed"].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#f8e8ef]">
          {filtered.map((item) => (
            <article key={item.id} className="p-5 transition hover:bg-[#fffafd]">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-[#9d174d]">{item.id}</span>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      item.urgency === "Urgent"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-slate-100 text-slate-700"
                    }`}>
                      {item.urgency} priority
                    </span>
                    <span className="rounded-full bg-[#fce7f3] px-2.5 py-1 text-[10px] font-bold text-[#703255]">
                      {item.service}
                    </span>
                  </div>

                  <h3 className="mt-2 font-bold">{item.description}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#876d7c]">
                    <span className="flex items-center gap-1"><MapPin size={13} />{item.location}</span>
                    <span className="flex items-center gap-1"><CalendarDays size={13} />{item.date}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 text-xs font-bold text-[#76596b]">{item.status}</span>
                  <button
                    onClick={() => setSelected(item)}
                    className="flex items-center gap-1.5 rounded-lg border border-[#e9c5d6] px-3 py-2 text-xs font-bold text-[#703255] hover:bg-[#fce7f3]"
                  >
                    <Eye size={15} /> Review
                  </button>
                  {item.status === "New" && (
                    <>
                      <button
                        onClick={() => updateStatus(item.id, "Accepted")}
                        className="flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                      >
                        <CheckCircle2 size={15} /> Accept
                      </button>
                      <button
                        onClick={() => updateStatus(item.id, "Declined")}
                        className="flex items-center gap-1.5 rounded-lg bg-rose-700 px-3 py-2 text-xs font-bold text-white hover:bg-rose-800"
                      >
                        <XCircle size={15} /> Decline
                      </button>
                    </>
                  )}
                  {item.status === "Accepted" && (
                    <button
                      onClick={() => updateStatus(item.id, "In Progress")}
                      className="rounded-lg bg-[#9d174d] px-3 py-2 text-xs font-bold text-white"
                    >
                      Start support
                    </button>
                  )}
                  {item.status === "In Progress" && (
                    <button
                      onClick={() => updateStatus(item.id, "Completed")}
                      className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="p-12 text-center text-sm text-[#876d7c]">
              <ClipboardList className="mx-auto mb-3" size={28} />
              No matching referrals found.
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black text-[#9d174d]">{selected.id}</p>
                <h2 className="mt-1 text-xl font-black">Referral details</h2>
              </div>
              <button onClick={() => setSelected(null)} className="text-sm font-bold text-[#703255]">
                Close
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs text-[#876d7c]">Requested service</p>
                <p className="mt-1 font-bold">{selected.service}</p>
              </div>
              <div>
                <p className="text-xs text-[#876d7c]">Request summary</p>
                <p className="mt-1 leading-6">{selected.description}</p>
              </div>
              <div>
                <p className="text-xs text-[#876d7c]">General location</p>
                <p className="mt-1 font-semibold">{selected.location}</p>
              </div>
              <div>
                <p className="text-xs text-[#876d7c]">Current status</p>
                <p className="mt-1 font-semibold">{selected.status}</p>
              </div>
            </div>

            <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              No personal identity or direct contact details are included in this demo referral.
            </p>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              {selected.status === "New" && (
                <>
                  <button
                    onClick={() => updateStatus(selected.id, "Declined")}
                    className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-bold text-rose-700"
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => updateStatus(selected.id, "Accepted")}
                    className="rounded-xl bg-[#9d174d] px-4 py-2.5 text-sm font-bold text-white"
                  >
                    Accept referral
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
