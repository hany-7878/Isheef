
"use client";

import { useState } from "react";
import {
  Inbox,
  Clock,
  CheckCircle2,
  CalendarDays,
  ArrowUpRight,
  AlertTriangle,
  Building2,
  ChevronDown,
} from "lucide-react";

const organizations = [
  "Healthcare Provider",
  "Police & Protection",
  "Legal Aid Organization",
  "Women's Support NGO",
  "Psychosocial Support Center",
  "Emergency Shelter",
];

const activities = [
  { id: "REF-1042", category: "Healthcare", description: "Medical support requested", date: "Today", status: "New" },
  { id: "REF-1038", category: "Healthcare", description: "Follow-up appointment request", date: "Yesterday", status: "In Progress" },
  { id: "REF-1029", category: "Healthcare", description: "Referral coordination completed", date: "Dec 3", status: "Completed" },
];

const stats = [
  { label: "New referrals", value: "08", icon: Inbox, color: "text-blue-700", bg: "bg-blue-50" },
  { label: "In progress", value: "05", icon: Clock, color: "text-amber-700", bg: "bg-amber-50" },
  { label: "Completed", value: "12", icon: CheckCircle2, color: "text-emerald-700", bg: "bg-emerald-50" },
  { label: "Appointments", value: "03", icon: CalendarDays, color: "text-[#9d174d]", bg: "bg-[#fce7f3]" },
];

export default function ProviderDashboardPage() {
  const [organization, setOrganization] = useState(organizations[0]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9d174d]">
            Provider dashboard
          </p>
          <h1 className="mt-2 text-3xl font-black">Overview</h1>
          <p className="mt-2 text-sm text-[#76596b]">
            Monitor referrals, coordinate services, and follow support progress.
          </p>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-[#703255]">
            Demo organization
          </span>
          <span className="relative block">
            <select
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#f0d5e2] bg-white py-3 pl-4 pr-10 text-sm font-semibold outline-none focus:border-[#9d174d] sm:w-64"
            >
              {organizations.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-3.5 text-[#9d174d]" size={17} />
          </span>
        </label>
      </section>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        <strong>Prototype notice:</strong> This is a fictional demonstration. Switching organizations changes the displayed demo context only; it does not grant real access to other organizations' records.
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[#f5cde0] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#76596b]">{item.label}</p>
                <span className={`rounded-xl p-2.5 ${item.bg} ${item.color}`}>
                  <Icon size={20} />
                </span>
              </div>
              <p className="mt-4 text-3xl font-black">{item.value}</p>
              <p className="mt-1 text-xs text-[#876d7c]">Sample demo statistic</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-[#f5cde0] bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-[#f5e3ec] p-5">
            <div>
              <h2 className="font-black">Recent referrals</h2>
              <p className="mt-1 text-xs text-[#876d7c]">{organization}</p>
            </div>
            <a href="/service-provider/referrals" className="text-xs font-bold text-[#9d174d] hover:underline">
              View all <ArrowUpRight className="inline" size={14} />
            </a>
          </div>

          <div className="divide-y divide-[#f8e8ef]">
            {activities.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-xs font-bold text-[#9d174d]">{item.id} · {item.category}</p>
                  <p className="mt-1 text-sm font-semibold">{item.description}</p>
                  <p className="mt-1 text-xs text-[#876d7c]">{item.date}</p>
                </div>
                <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                  item.status === "New" ? "bg-blue-50 text-blue-700" :
                  item.status === "In Progress" ? "bg-amber-50 text-amber-700" :
                  "bg-emerald-50 text-emerald-700"
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <Building2 className="text-[#9d174d]" size={24} />
            <h2 className="mt-3 font-black">Organization profile</h2>
            <p className="mt-2 text-sm leading-6 text-[#76596b]">
              Review your services, contact details, location, and operating availability.
            </p>
            <a href="/service-provider/organization" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#9d174d]">
              Manage organization <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="rounded-2xl bg-[#2c1322] p-5 text-white">
            <AlertTriangle className="text-pink-300" size={24} />
            <h2 className="mt-3 font-black">Privacy reminder</h2>
            <p className="mt-2 text-sm leading-6 text-pink-100">
              Only access information needed for your assigned service. Respect consent and use safe contact methods.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
