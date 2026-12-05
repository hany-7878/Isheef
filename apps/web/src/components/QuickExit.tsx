"use client";

import { LogOut } from "lucide-react";

export default function QuickExit({ label }: { label: string }) {
  // Leave immediately and replace this page in history
  const quickExit = () => {
    window.open("https://www.google.com", "_blank");
    window.location.replace("https://www.google.com");
  };

  return (
    <button
      type="button"
      onClick={quickExit}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#2c1322] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-black/25 transition active:scale-95 hover:bg-[#be123c] focus:outline-none focus:ring-2 focus:ring-[#e11d74] focus:ring-offset-2"
    >
      <LogOut size={17} />
      {label}
    </button>
  );
}