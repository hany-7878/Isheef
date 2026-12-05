
"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Users,
  HandHeart,
  Settings,
  Search,
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Eye,
  ChevronRight,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  UserRound,
} from "lucide-react";

type ReportStatus =
  | "Received"
  | "Under Review"
  | "Support Referral"
  | "Follow-up"
  | "Closed";

type Report = {
  id: string;
  category: string;
  pathway: string;
  age: string;
  urgency: "Immediate" | "Urgent" | "Normal";
  status: ReportStatus;
  date: string;
  referralConsent: boolean;
  supportNeeds: string[];
};

const initialReports: Report[] = [
  {
    id: "ISH-2026-001",
    category: "Physical harm",
    pathway: "Self",
    age: "18–24",
    urgency: "Immediate",
    status: "Received",
    date: "Dec 05, 2026",
    referralConsent: true,
    supportNeeds: ["Immediate safety", "Medical care"],
  },
  {
    id: "ISH-2026-002",
    category: "Emotional abuse",
    pathway: "Someone else",
    age: "25–59",
    urgency: "Urgent",
    status: "Under Review",
    date: "Dec 05, 2026",
    referralConsent: true,
    supportNeeds: ["Counselling"],
  },
  {
    id: "ISH-2026-003",
    category: "Child safety concern",
    pathway: "Child safety",
    age: "13–17",
    urgency: "Immediate",
    status: "Under Review",
    date: "Dec 04, 2026",
    referralConsent: false,
    supportNeeds: ["Child protection"],
  },
  {
    id: "ISH-2026-004",
    category: "Digital abuse",
    pathway: "Self",
    age: "18–24",
    urgency: "Normal",
    status: "Support Referral",
    date: "Dec 04, 2026",
    referralConsent: true,
    supportNeeds: ["Digital safety"],
  },
  {
    id: "ISH-2026-005",
    category: "Economic abuse",
    pathway: "Unsure",
    age: "25–59",
    urgency: "Normal",
    status: "Follow-up",
    date: "Dec 03, 2026",
    referralConsent: true,
    supportNeeds: ["Legal information"],
  },
  {
    id: "ISH-2026-006",
    category: "Harassment",
    pathway: "Disability-related",
    age: "18–24",
    urgency: "Urgent",
    status: "Received",
    date: "Dec 03, 2026",
    referralConsent: false,
    supportNeeds: ["Accessible support"],
  },
  {
    id: "ISH-2026-007",
    category: "Neglect",
    pathway: "Someone else",
    age: "Unknown",
    urgency: "Normal",
    status: "Closed",
    date: "Dec 02, 2026",
    referralConsent: true,
    supportNeeds: ["General guidance"],
  },
];

const statusOptions: ReportStatus[] = [
  "Received",
  "Under Review",
  "Support Referral",
  "Follow-up",
  "Closed",
];

function StatusBadge({ status }: { status: ReportStatus }) {
  const styles: Record<ReportStatus, string> = {
    Received: "bg-blue-50 text-blue-700",
    "Under Review": "bg-amber-50 text-amber-700",
    "Support Referral": "bg-purple-50 text-purple-700",
    "Follow-up": "bg-pink-50 text-pink-700",
    Closed: "bg-emerald-50 text-emerald-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles[status]}`}>
      {status}
    </span>
  );
}

export default function AdminPage() {
  const [reports, setReports] = useState(initialReports);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Report | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.id.toLowerCase().includes(search.toLowerCase()) ||
        report.category.toLowerCase().includes(search.toLowerCase()) ||
        report.pathway.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || report.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [reports, search, filter]);

  const updateStatus = (id: string, status: ReportStatus) => {
    setReports((current) =>
      current.map((report) =>
        report.id === id ? { ...report, status } : report
      )
    );

    setSelected((current) =>
      current?.id === id ? { ...current, status } : current
    );
  };

  const stats = [
    {
      label: "Total reports",
      value: reports.length,
      icon: FileText,
      color: "text-[#9d174d]",
      bg: "bg-pink-50",
    },
    {
      label: "Awaiting review",
      value: reports.filter((r) => r.status === "Received").length,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Under review",
      value: reports.filter((r) => r.status === "Under Review").length,
      icon: Eye,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Referred",
      value: reports.filter((r) => r.status === "Support Referral").length,
      icon: HandHeart,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff8fb] text-[#2c1322]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[#f5cde0] bg-white p-5 transition-transform lg:static lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#9d174d]">
                ISHEEF
              </h1>
              <p className="mt-1 text-xs text-[#6e475b]">Administration</p>
            </div>
            <button
              onClick={() => setMobileMenu(false)}
              className="lg:hidden"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#a47a90]">
              Workspace
            </p>

            <nav className="space-y-2">
              <a
                href="/admin"
                className="flex items-center gap-3 rounded-xl bg-[#fce7f3] px-4 py-3 text-sm font-bold text-[#9d174d]"
              >
                <LayoutDashboard size={19} />
                Overview
              </a>

              <a
                href="#reports"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#6e475b] hover:bg-[#fff8fb]"
              >
                <FileText size={19} />
                Reports
              </a>

              <a
                href="#referrals"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#6e475b] hover:bg-[#fff8fb]"
              >
                <HandHeart size={19} />
                Referrals
              </a>

              <a
                href="#community"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#6e475b] hover:bg-[#fff8fb]"
              >
                <Users size={19} />
                Community
              </a>
            </nav>
          </div>

          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#a47a90]">
              System
            </p>
            <a
              href="#settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#6e475b] hover:bg-[#fff8fb]"
            >
              <Settings size={19} />
              Settings
            </a>
          </div>

          <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#fff8fb] p-4 lg:static lg:mt-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fce7f3] text-[#9d174d]">
                <UserRound size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">Demo Admin</p>
                <p className="text-xs text-[#6e475b]">Administrator</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#9d174d]">
              <ShieldCheck size={15} />
               workspace
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-[#f5cde0] bg-white px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(true)}
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={23} />
              </button>
              <div>
                <p className="text-xs text-[#6e475b]">Workspace / Overview</p>
                <h2 className="mt-1 text-lg font-extrabold">Admin Dashboard</h2>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#fce7f3] px-3 py-2 text-xs font-bold text-[#9d174d]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
             mode
            </div>
          </header>

          <div className="space-y-8 p-5 sm:p-8">
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-extrabold">Welcome back, Admin</h2>
                <p className="mt-2 text-sm text-[#6e475b]">
                  Monitor reports and coordinate safe support pathways.
                </p>
              </div>

              <div className="rounded-xl border border-[#f5cde0] bg-white px-4 py-3 text-xs text-[#6e475b]">
                <span className="font-bold text-[#9d174d]">December 2026</span>
                <span className="ml-2">Hackathon demonstration</span>
              </div>
            </section>

            {/* Demo notice */}
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={20} />
              <div>
                <p className="text-sm font-bold text-amber-900">
                  Fictional demonstration data
                </p>
                <p className="mt-1 text-xs leading-5 text-amber-800">
                  These reports are examples only. No real survivor information
                  is displayed, and status changes are not saved to a server.
                </p>
              </div>
            </div>

            {/* Statistics */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#f5cde0] bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                        <Icon size={21} />
                      </div>
                      <ArrowUpRight size={18} className="text-[#b78ba1]" />
                    </div>
                    <p className="mt-5 text-3xl font-extrabold tabular-nums">
                      {stat.value.toString().padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-sm text-[#6e475b]">{stat.label}</p>
                  </div>
                );
              })}
            </section>

            {/* Urgent cases */}
            <section className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
              <div className="flex items-center gap-3">
                <AlertTriangle className="text-rose-700" size={22} />
                <div>
                  <h3 className="font-bold text-rose-900">Priority review queue</h3>
                  <p className="mt-1 text-xs text-rose-800">
                    Reports marked immediate danger need prompt human review.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-2xl font-extrabold text-rose-900">
                {reports.filter((r) => r.urgency === "Immediate" && r.status !== "Closed").length}
                <span className="ml-2 text-sm font-medium">open priority reports</span>
              </p>
            </section>

            {/* Reports table */}
            <section id="reports" className="overflow-hidden rounded-2xl border border-[#f5cde0] bg-white">
              <div className="flex flex-col gap-4 border-b border-[#f5cde0] p-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-extrabold">Report management</h3>
                  <p className="mt-1 text-xs text-[#6e475b]">
                    Review and update demonstration cases.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex items-center gap-2 rounded-xl border border-[#f5cde0] px-3">
                    <Search size={17} className="text-[#9d174d]" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search reports..."
                      className="w-full py-2 text-sm outline-none sm:w-44"
                    />
                  </div>

                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="rounded-xl border border-[#f5cde0] px-3 py-2 text-sm outline-none"
                  >
                    <option value="All">All statuses</option>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-[#fff8fb] text-xs text-[#6e475b]">
                    <tr>
                      <th className="px-5 py-4">Report ID</th>
                      <th className="px-5 py-4">Concern</th>
                      <th className="px-5 py-4">Pathway</th>
                      <th className="px-5 py-4">Urgency</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f5cde0]">
                    {filteredReports.map((report) => (
                      <tr key={report.id} className="hover:bg-[#fffafd]">
                        <td className="px-5 py-4 font-bold text-[#9d174d]">
                          {report.id}
                        </td>
                        <td className="px-5 py-4">{report.category}</td>
                        <td className="px-5 py-4">{report.pathway}</td>
                        <td className="px-5 py-4">
                          <span className={`font-bold ${
                            report.urgency === "Immediate"
                              ? "text-rose-700"
                              : report.urgency === "Urgent"
                              ? "text-amber-700"
                              : "text-[#6e475b]"
                          }`}>
                            {report.urgency}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={report.status} />
                        </td>
                        <td className="px-5 py-4 text-xs text-[#6e475b]">
                          {report.date}
                        </td>
                        <td className="px-5 py-4">
                          <button
                            onClick={() => setSelected(report)}
                            className="inline-flex items-center gap-1 font-bold text-[#9d174d] hover:underline"
                          >
                            View <ChevronRight size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredReports.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#6e475b]">
                          No matching reports found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#f5cde0] px-5 py-4 text-xs text-[#6e475b]">
                Showing {filteredReports.length} of {reports.length} demo reports
              </div>
            </section>

            {/* Other admin modules */}
            <section className="grid gap-4 md:grid-cols-2">
              <div id="referrals" className="rounded-2xl border border-[#f5cde0] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                    <HandHeart size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">Referral coordination</h3>
                    <p className="text-xs text-[#6e475b]">Consent-based support pathways</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#6e475b]">
                  Review support needs and coordinate with verified service
                  providers only after informed consent.
                </p>
                <p className="mt-3 text-xs font-bold text-purple-700">
                  {reports.filter((r) => r.status === "Support Referral").length} demo referrals
                </p>
              </div>

              <div id="community" className="rounded-2xl border border-[#f5cde0] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-pink-50 p-3 text-[#9d174d]">
                    <Users size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">Community awareness</h3>
                    <p className="text-xs text-[#6e475b]">Education and outreach activities</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#6e475b]">
                  Track awareness activities through schools, community
                  groups, radio, television and social media.
                </p>
                <p className="mt-3 text-xs font-bold text-[#9d174d]">
                  Rewards are for awareness activities, never for reports.
                </p>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Report detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <button
            aria-label="Close report details"
            onClick={() => setSelected(null)}
            className="absolute inset-0 cursor-default"
          />

          <aside className="relative z-10 h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9d174d]">
                  Case details
                </p>
                <h3 className="mt-2 text-xl font-extrabold">{selected.id}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-full bg-[#fff8fb] p-2"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-xs text-[#6e475b]">Reported concern</p>
                <p className="mt-1 font-bold">{selected.category}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#6e475b]">Reporting pathway</p>
                  <p className="mt-1 text-sm font-bold">{selected.pathway}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6e475b]">Age group</p>
                  <p className="mt-1 text-sm font-bold">{selected.age}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6e475b]">Urgency</p>
                  <p className="mt-1 text-sm font-bold">{selected.urgency}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6e475b]">Date received</p>
                  <p className="mt-1 text-sm font-bold">{selected.date}</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#fff8fb] p-4">
                <p className="text-xs font-bold text-[#6e475b]">Requested support</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.supportNeeds.map((need) => (
                    <span key={need} className="rounded-full bg-white px-3 py-2 text-xs font-medium text-[#703255]">
                      {need}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#f5cde0] p-4">
                <p className="text-sm font-bold">Referral consent</p>
                <p className={`mt-2 text-sm font-semibold ${
                  selected.referralConsent ? "text-emerald-700" : "text-amber-700"
                }`}>
                  {selected.referralConsent
                    ? "Consent recorded in demo data"
                    : "No referral consent recorded"}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#6e475b]">
                  Do not initiate a referral without informed consent and
                  confirmation of a suitable, verified service.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Update case status
                </label>
                <select
                  value={selected.status}
                  onChange={(e) =>
                    updateStatus(selected.id, e.target.value as ReportStatus)
                  }
                  className="w-full rounded-xl border border-[#f5cde0] bg-white px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#6e475b]">
                  Demo only: this change exists in browser memory and is not
                  saved to a database.
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">
                <strong>Safety reminder:</strong> A dashboard status is not
                proof that a survivor has received help. Urgent cases require
                appropriate human review and a safe response process.
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
