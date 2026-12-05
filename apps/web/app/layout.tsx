
import type { Metadata } from "next";
import EmergencyBar from "@/components/layout/EmergencyBar";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISHEEF | Safety, Support & Awareness",
  description:
    "Learn about your rights, recognize harmful experiences, and find safe ways to access support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <EmergencyBar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
