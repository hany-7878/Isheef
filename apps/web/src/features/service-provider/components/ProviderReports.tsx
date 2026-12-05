
"use client";

import { Download, FileBarChart, TrendingUp } from "lucide-react";
import { initialReferrals, initialCases } from "../data/referrals";

export default function ProviderReports() {
  const total = initialReferrals.length;
  const accepted = initialReferrals.filter(
    (item) => ["Accepted", "In Progress", "Completed"].includes(item.status)
  ).length;
  const pending = initialReferrals.filter(
    (item) => item.status === "Pending"
  ).length;
  const completed = initialCases.filter(
    (item) => item.status === "Closed"
  ).length;

  const categoryCounts = [
    "Police & Protection",
    "Healthcare",
    "Legal Aid",
    "NGO",
    "Psychosocial Support",
    "Emergency Shelter",
  ].map((category) => ({
    category,
    count: initialReferrals.filter(
      (item) => item.category === category
    ).length,
  }));

  function downloadReport() {
    const rows = [
      ["Metric", "Value"],
      ["Total demo referrals", total],
      ["Accepted / active referrals", accepted],
      ["Pending referrals", pending],
      ["Closed demo cases", completed],
      ...categoryCounts.map((item) => [item.category, item.count]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "isheef-provider-demo-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2c1322]">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Understand service activity using demonstration data.
          </p>
        </div>

        <button
          onClick={downloadReport}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-4 py-3 text-sm font-bold text-white"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        These statistics are fictional sample data, not real service delivery figures.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total referrals", total],
          ["Accepted / active", accepted],
          ["Pending referrals", pending],
          ["Closed cases", completed],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <FileBarChart className="text-[#9d174d]" size={22} />
            <p className="mt-4 text-3xl font-extrabold text-[#2c1322]">
              {value}
            </p>
            <p className="mt-1 text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-[#f5cde0] bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <TrendingUp className="text-[#9d174d]" />
          <div>
            <h2 className="font-bold text-[#2c1322]">Referrals by category</h2>
            <p className="text-xs text-gray-500">
              Sample distribution across service types
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {categoryCounts.map((item) => {
            const percentage = total
              ? (item.count / total) * 100
              : 0;

            return (
              <div key={item.category}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-semibold text-gray-700">
                    {item.category}
                  </span>
                  <span className="font-bold text-[#9d174d]">
                    {item.count}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#fce7f3]">
                  <div
                    className="h-full rounded-full bg-[#9d174d]"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
