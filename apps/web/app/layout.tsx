
import type { Metadata } from "next";
import EmergencyBar from "@/components/layout/EmergencyBar";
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
        <EmergencyBar />
        {children}
      </body>
    </html>
  );
}
