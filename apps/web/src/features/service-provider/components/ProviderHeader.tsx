
"use client";

import { Bell, ShieldCheck } from "lucide-react";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/service-provider/dashboard": "Dashboard Overview",
  "/service-provider/referrals": "Referral Management",
  "/service-provider/cases": "Case Management",
  "/service-provider/appointments": "Appointments",
  "/service-provider/organization": "Organization Profile",
  "/service-provider/reports": "Reports & Analytics",
};

export default function ProviderHeader() {
  const pathname = usePathname();

  return (
    <header className="flex min-h-20 items-center justify-between border-b border-[#f5cde0] bg-white px-5 md:px-8">
      <div>
        <h2 className="text-lg font-bold text-[#2c1322]">
          {titles[pathname] ?? "Provider Portal"}
        </h2>
        <p className="text-xs text-gray-500">
          Manage your organization's support activities
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 sm:flex">
          <ShieldCheck size={14} />
          Demo mode
        </span>

        <div className="rounded-full bg-[#fce7f3] p-2 text-[#9d174d]">
          <Bell size={19} />
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9d174d] text-sm font-bold text-white">
          D
        </div>
      </div>
    </header>
  );
}
