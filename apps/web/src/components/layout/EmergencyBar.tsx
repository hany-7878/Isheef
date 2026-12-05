
import Link from "next/link";
import { AlertCircle, ShieldAlert, Phone } from "lucide-react";

export default function EmergencyBar() {
  return (
    <div className="bg-[#be123c] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <ShieldAlert size={21} className="shrink-0" />

          <div>
            <p className="text-sm font-bold">
              Are you in immediate danger?
            </p>
            <p className="text-xs text-white/85">
              Access emergency guidance and support.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href="tel:6388"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#9f1239] transition hover:bg-[#fce7f3]"
          >
            <Phone size={17} />
           6388
          </a>

          <Link
            href="/emergency"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <AlertCircle size={17} />
            SOS / Get Help
          </Link>

         
        </div>
      </div>
    </div>
  );
}
