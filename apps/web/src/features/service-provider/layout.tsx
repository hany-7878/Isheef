
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  FolderOpen,
  CalendarDays,
  Building2,
  ChartNoAxesCombined,
  LogOut,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import RoleGuard from "@/components/auth/RoleGuard";
import { logoutDemoUser } from "@/lib/demoAuth";

const navigation = [
  { label: "Overview", href: "/service-provider/dashboard", icon: LayoutDashboard },
  { label: "Referrals", href: "/service-provider/referrals", icon: Inbox },
  { label: "Cases", href: "/service-provider/cases", icon: FolderOpen },
  { label: "Appointments", href: "/service-provider/appointments", icon: CalendarDays },
  { label: "Organization", href: "/service-provider/organization", icon: Building2 },
  { label: "Reports", href: "/service-provider/reports", icon: ChartNoAxesCombined },
];

function ProviderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLogout() {
    logoutDemoUser();
    router.replace("/signin");
  }

  const sidebar = (
    <aside className="flex h-full flex-col bg-[#2c1322] text-white">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9d174d]">
          <ShieldCheck size={23} />
        </span>
        <div>
          <p className="text-lg font-black">ISHEEF</p>
          <p className="text-[11px] text-pink-200">Provider Portal</p>
        </div>
      </div>

      <div className="px-4 py-5">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-pink-300">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#9d174d] text-white"
                    : "text-pink-100 hover:bg-white/10"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/10 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-pink-100 hover:bg-white/10"
        >
          <LogOut size={18} />
          Sign out
        </button>
        <p className="mt-3 px-3 text-[10px] text-pink-300">
          ISHEEF · Demo environment
        </p>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#fff8fb] text-[#2c1322] lg:flex">
      <div className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 w-64">{sidebar}</div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="relative h-full w-72">{sidebar}</div>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#f5cde0] bg-white/95 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-[#703255] hover:bg-[#fce7f3] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-sm font-bold">Service Provider Workspace</p>
              <p className="text-xs text-[#876d7c]">
                Manage referrals and support services
              </p>
            </div>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-800">
            DEMO MODE
          </span>
        </header>

        <main className="mx-auto w-full max-w-7xl p-5 sm:p-7 lg:p-9">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function ServiceProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRole="service_provider">
      <ProviderShell>{children}</ProviderShell>
    </RoleGuard>
  );
}
