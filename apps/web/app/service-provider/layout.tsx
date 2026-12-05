import type { ReactNode } from "react";
import ProviderLayout from "@/features/service-provider/components/ProviderLayout";

export default function ServiceProviderLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ProviderLayout>{children}</ProviderLayout>;
}