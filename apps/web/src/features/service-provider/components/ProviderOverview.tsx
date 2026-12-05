
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  AlertTriangle,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import ProviderStats from "./ProviderStats";
import { initialReferrals, initialAppointments } from "../data/referrals";
import { demoProvider } from "../data/providers";

export default function ProviderOverview() {
  const pending = initialReferrals.filter(
    (item) => item.status === "Pending"
  );

  const upcoming = initialAppointments.filter(
    (item) => item.status === "Scheduled"
  );

  return (
    <div className="space-y-7">
      <div className="rounded-2xl bg-[#2c1322] p-6 text-white md:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm text-pink-200">Welcome to your workspace</p>
            <h1 className="mt-2 text-2xl font-extrabold">
              {demoProvider.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-pink-100">
              Review referrals, coordinate services, and manage your
              organization's support activities.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl bg-white/10 px-4 py-3 text-sm">
            <ShieldCheck size={19} />
            {demoProvider.category}
          </div>
        </div>
      </div>

      <ProviderStats />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#f5cde0] bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#2c1322]">Pending Referrals</h2>
              <p className="mt-1 text-xs text-gray-500">
                Referrals awaiting your review
              </p>
            </div>
            <Link
              href="/service-provider/referrals"
              className="flex items-center gap-1 text-xs font-bold text-[#9d174d]"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {pending.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-gray-100 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-bold text-[#2c1322]">
                    {item.id}
                  </p>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                    {item.priority}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{item.service}</p>
                <p className="mt-1 text-xs text-gray-400">{item.location}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#f5cde0] bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#2c1322]">Upcoming Appointments</h2>
              <p className="mt-1 text-xs text-gray-500">
                Scheduled demo appointments
              </p>
            </div>
            <Link
              href="/service-provider/appointments"
              className="flex items-center gap-1 text-xs font-bold text-[#9d174d]"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {upcoming.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="rounded-xl bg-[#fce7f3] p-3 text-[#9d174d]">
                  <CalendarDays size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2c1322]">
                    {item.service}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.date} · {item.time}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">{item.caseId}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex gap-3">
          <AlertTriangle className="shrink-0 text-amber-700" size={21} />
          <div>
            <h3 className="text-sm font-bold text-amber-900">
              Survivor-centred support reminder
            </h3>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Review consent before coordinating a referral. Share only the
              minimum necessary information and follow your organization's
              safeguarding procedures.
            </p>
          </div>
        </div>
      </div>

      <p className="flex items-center gap-2 text-xs text-gray-400">
        <Clock size={14} />
        All dashboard records are fictional demonstration data.
      </p>
    </div>
  );
}
