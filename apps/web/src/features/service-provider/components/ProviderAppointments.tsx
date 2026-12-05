
"use client";

import { useState } from "react";
import { CalendarDays, Clock } from "lucide-react";
import type { Appointment } from "../types";
import { initialAppointments } from "../data/referrals";

export default function ProviderAppointments() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  function updateStatus(
    id: string,
    status: Appointment["status"]
  ) {
    setAppointments((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#2c1322]">
          Appointments
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage scheduled support appointments.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total", appointments.length],
          ["Scheduled", appointments.filter((a) => a.status === "Scheduled").length],
          ["Completed", appointments.filter((a) => a.status === "Completed").length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-3xl font-extrabold text-[#2c1322]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {appointments.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#f5cde0] bg-white p-5 sm:flex-row sm:items-center"
          >
            <div className="flex gap-4">
              <div className="rounded-xl bg-[#fce7f3] p-3 text-[#9d174d]">
                <CalendarDays size={22} />
              </div>
              <div>
                <h2 className="font-bold text-[#2c1322]">{item.service}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {item.id} · {item.caseId}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={15} />
                  {item.date} at {item.time}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#fce7f3] px-3 py-1.5 text-xs font-bold text-[#9d174d]">
                {item.status}
              </span>
              {item.status === "Scheduled" && (
                <button
                  onClick={() => updateStatus(item.id, "Completed")}
                  className="rounded-xl bg-[#9d174d] px-3 py-2 text-xs font-bold text-white"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
