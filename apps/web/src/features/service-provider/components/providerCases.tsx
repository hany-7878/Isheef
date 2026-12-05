
"use client";

import { useState } from "react";
import type { CaseRecord } from "../types";
import { initialCases } from "../data/referrals";

export default function ProviderCases() {
  const [cases, setCases] = useState<CaseRecord[]>(initialCases);

  function updateCase(id: string, status: CaseRecord["status"]) {
    setCases((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status, updatedAt: new Date().toISOString().slice(0, 10) }
          : item
      )
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#2c1322]">
          Case Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track the progress of accepted support requests.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Fictional case records. Do not enter real survivor information in this demo.
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#f5cde0] bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-[#fff8fb] text-xs uppercase text-gray-500">
            <tr>
              <th className="p-4">Case ID</th>
              <th className="p-4">Referral</th>
              <th className="p-4">Service</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Assigned to</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((item) => (
              <tr key={item.id} className="border-t border-gray-100">
                <td className="p-4 font-bold text-[#9d174d]">{item.id}</td>
                <td className="p-4">{item.referralId}</td>
                <td className="p-4">{item.service}</td>
                <td className="p-4">{item.priority}</td>
                <td className="p-4">{item.assignedTo}</td>
                <td className="p-4">
                  <span className="rounded-full bg-[#fce7f3] px-3 py-1 text-xs font-bold text-[#9d174d]">
                    {item.status}
                  </span>
                </td>
                <td className="p-4">
                  {item.status !== "Closed" && (
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateCase(
                          item.id,
                          e.target.value as CaseRecord["status"]
                        )
                      }
                      className="rounded-lg border border-gray-200 p-2 text-xs"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Closed">Closed</option>
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
