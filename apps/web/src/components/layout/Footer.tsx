
import Link from "next/link";
import { Heart, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--badge)] text-[var(--primary)]">
                <ShieldCheck size={22} />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[var(--plum)]">
                ISHEEF
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--text-muted)]">
              A safer, more informed community starts with awareness,
              support, and access to help. You deserve to be heard.
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="font-bold text-[var(--plum)]">Quick links</h3>
            <div className="mt-4 flex flex-wrap gap-4 text-sm md:justify-end">
              <Link href="/learn" className="text-[var(--text-muted)] hover:text-[var(--primary)]">
                Learn
              </Link>
              <Link href="/support" className="text-[var(--text-muted)] hover:text-[var(--primary)]">
                Find Support
              </Link>
              <Link href="/report" className="text-[var(--text-muted)] hover:text-[var(--primary)]">
                Report an Incident
              </Link>
              <Link href="/emergency" className="text-[var(--text-muted)] hover:text-[var(--primary)]">
                Emergency Help
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ISHEEF. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={13} className="text-[var(--highlight)]" /> for safer communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
