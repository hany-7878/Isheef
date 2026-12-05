
"use client";

import type { ReactNode } from "react";
import ProviderSidebar from "./ProviderSidebar";
import ProviderHeader from "./ProviderHeader";
import RoleGuard from "@/components/auth/RoleGuard";

export default function ProviderLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard allowedRole="service_provider">
      <div className="min-h-screen bg-[#fff8fb] md:flex">
        <ProviderSidebar />

        <div className="min-w-0 flex-1">
          <ProviderHeader />
          <main className="p-4 md:p-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </RoleGuard>
  );
}
