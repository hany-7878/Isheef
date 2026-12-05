
"use client";

import { useState } from "react";
import { Building2, Save, ShieldCheck } from "lucide-react";
import { demoProvider } from "../data/providers";

export default function ProviderOrganization() {
  const [organization, setOrganization] = useState(demoProvider);
  const [saved, setSaved] = useState(false);

  function updateField(field: string, value: string) {
    setOrganization((current) => ({
      ...current,
      [field]: value,
    }));
    setSaved(false);
  }

  function handleSave() {
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#2c1322]">
          Organization Profile
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your organization's service information.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        This is a local demonstration profile. Changes are not submitted to ISHEEF.
      </div>

      <div className="rounded-2xl border border-[#f5cde0] bg-white p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-2xl bg-[#fce7f3] p-4 text-[#9d174d]">
            <Building2 size={28} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2c1322]">
              Organization Information
            </h2>
            <p className="text-xs text-gray-500">
              Service provider demonstration profile
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-semibold text-gray-700">
            Organization name
            <input
              value={organization.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 p-3 font-normal outline-none focus:border-[#9d174d]"
            />
          </label>

          <label className="text-sm font-semibold text-gray-700">
            Category
            <select
              value={organization.category}
              onChange={(e) => updateField("category", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 p-3 font-normal outline-none focus:border-[#9d174d]"
            >
              {[
                "Police & Protection",
                "Healthcare",
                "Legal Aid",
                "NGO",
                "Psychosocial Support",
                "Emergency Shelter",
              ].map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-gray-700">
            Location
            <input
              value={organization.location}
              onChange={(e) => updateField("location", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 p-3 font-normal outline-none focus:border-[#9d174d]"
            />
          </label>

          <label className="text-sm font-semibold text-gray-700">
            Email
            <input
              value={organization.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 p-3 font-normal outline-none focus:border-[#9d174d]"
            />
          </label>

          <label className="text-sm font-semibold text-gray-700 md:col-span-2">
            Description
            <textarea
              rows={4}
              value={organization.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 p-3 font-normal outline-none focus:border-[#9d174d]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
          <p className="flex items-center gap-2 text-xs text-gray-500">
            <ShieldCheck size={15} />
            Demo profile
          </p>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-[#9d174d] px-5 py-3 text-sm font-bold text-white"
          >
            <Save size={16} />
            Save changes
          </button>
        </div>

        {saved && (
          <p className="mt-3 text-sm font-semibold text-green-700">
            Demo profile updated locally.
          </p>
        )}
      </div>
    </div>
  );
}
