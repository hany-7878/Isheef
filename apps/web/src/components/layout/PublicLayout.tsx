
import type { ReactNode } from "react";

import EmergencyBar from "./EmergencyBar";
import Header from "./Header";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LanguageProvider>
      <EmergencyBar />
      <Header />
      {children}
    </LanguageProvider>
  );
}
