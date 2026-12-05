
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  FolderOpen,
  CalendarDays,
  Building2,
  BarChart3,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { logoutDemoUser } from "@/lib/demoAuth";

const navigation = [
  { label: "Overview", href: "/service-provider/dashboard", icon: LayoutDashboard },
  { label: "Referrals", href: "/service-provider/referrals", icon: Inbox },
  { label: "Cases", href: "/service-provider/cases", icon: FolderOpen },
  { label: "Appointments", href: "/service-provider/appointments", icon: CalendarDays },
  { label: "Organization", href: "/service-provider/organization", icon: Building2 },
  { label: "Reports", href: "/service-provider/reports", icon: BarChart3 },
];

export default function ProviderSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logoutDemoUser();
    router.replace("/signin");
  }

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#f5cde0] bg-white">
      <div className="border-b border-[#f5cde0] p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#9d174d] p-2 text-white">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#2c1322]">ISHEEF</h1>
            <p className="text-xs text-gray-500">Provider Portal</p>
          </div>
        </Link>
      </div>

      <div className="flex-1 p-4">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#fce7f3] text-[#9d174d]"
                    : "text-gray-600 hover:bg-[#fff8fb] hover:text-[#9d174d]"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#f5cde0] p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-600 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Sign out
        </button>
        <p className="mt-3 text-center text-[10px] text-gray-400">
          ISHEEF demonstration environment
        </p>
      </div>
    </aside>
  );
}
