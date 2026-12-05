
import {
  Inbox,
  FolderOpen,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const stats = [
  {
    label: "Total Referrals",
    value: "24",
    detail: "All received demo referrals",
    icon: Inbox,
  },
  {
    label: "Active Cases",
    value: "08",
    detail: "Currently being handled",
    icon: FolderOpen,
  },
  {
    label: "Appointments",
    value: "05",
    detail: "Upcoming appointments",
    icon: CalendarDays,
  },
  {
    label: "Completed",
    value: "16",
    detail: "Completed demo records",
    icon: CheckCircle2,
  },
];

export default function ProviderStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#f5cde0] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#fce7f3] p-3 text-[#9d174d]">
                <Icon size={21} />
              </div>
              <span className="text-xs font-semibold text-gray-400">
                Demo data
              </span>
            </div>

            <p className="mt-5 text-3xl font-extrabold text-[#2c1322]">
              {stat.value}
            </p>
            <h3 className="mt-1 text-sm font-bold text-gray-700">
              {stat.label}
            </h3>
            <p className="mt-1 text-xs text-gray-500">{stat.detail}</p>
          </div>
        );
      })}
    </div>
  );
}
