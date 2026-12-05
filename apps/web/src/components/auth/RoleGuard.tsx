"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  getDashboardPath,
  getDemoSession,
  type UserRole,
} from "@/lib/demoAuth";

type RoleGuardProps = {
  allowedRole: UserRole;
  children: ReactNode;
};

export default function RoleGuard({
  allowedRole,
  children,
}: RoleGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const session = getDemoSession();

    if (!session) {
      router.replace("/signin");
      return;
    }

    if (session.role !== allowedRole) {
      router.replace(getDashboardPath(session.role));
      return;
    }

    setAuthorized(true);
  }, [allowedRole, router]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff8fb]">
        <p className="text-sm font-semibold text-[#703255]">
          Checking access...
        </p>
      </main>
    );
  }

  return <>{children}</>;
}