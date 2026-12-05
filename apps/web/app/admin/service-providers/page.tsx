
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Shield,
  HeartPulse,
  Scale,
  HandHeart,
  Brain,
  House,
  MapPin,
  Phone,
  Mail,
  Plus,
  Filter,
  CheckCircle2,
  Clock,
  Building2,
  Users,
  X,
} from "lucide-react";
import RoleGuard from "@/components/auth/RoleGuard";

type ProviderCategory =
  | "Police & Protection"
  | "Healthcare"
  | "Legal Aid"
  | "NGO"
  | "Psychosocial Support"
  | "Emergency Shelter";

type Provider = {
  id: number;
  name: string;
  category: ProviderCategory;
  location: string;
  contact: string;
  email: string;
  description: string;
  status: "Active" | "Pending";
  availability: string;
};

const initialProviders: Provider[] = [
  {
    id: 1,
    name: "Demo Police Protection Desk",
    category: "Police & Protection",
    location: "Addis Ababa",
    contact: "Demo contact — not a real number",
    email: "police-demo@example.org",
    description: "Sample referral destination for protection and reporting.",
    status: "Active",
    availability: "Demo availability",
  },
  {
    id: 2,
    name: "Demo Women's Health Center",
    category: "Healthcare",
    location: "Addis Ababa",
    contact: "Demo contact — not a real number",
    email: "health-demo@example.org",
    description: "Sample provider for medical assessment and healthcare referrals.",
    status: "Active",
    availability: "Demo availability",
  },
  {
    id: 3,
    name: "Demo Legal Support Office",
    category: "Legal Aid",
    location: "Addis Ababa",
    contact: "Demo contact — not a real number",
    email: "legal-demo@example.org",
    description: "Sample provider for legal information and assistance.",
    status: "Active",
    availability: "By appointment (demo)",
  },
  {
    id: 4,
    name: "Demo Women's Empowerment NGO",
    category: "NGO",
    location: "Oromia",
    contact: "Demo contact — not a real number",
    email: "ngo-demo@example.org",
    description: "Sample community organization offering guidance and referrals.",
    status: "Active",
    availability: "Demo availability",
  },
  {
    id: 5,
    name: "Demo Psychosocial Support Center",
    category: "Psychosocial Support",
    location: "Addis Ababa",
    contact: "Demo contact — not a real number",
    email: "support-demo@example.org",
    description: "Sample provider for emotional support and counselling referrals.",
    status: "Pending",
    availability: "Appointment required (demo)",
  },
  {
    id: 6,
    name: "Demo Safe Accommodation Center",
    category: "Emergency Shelter",
    location: "Location withheld in demo",
    contact: "Demo contact — not a real number",
    email: "shelter-demo@example.org",
    description: "Sample confidential accommodation referral destination.",
    status: "Pending",
    availability: "Referral required (demo)",
  },
];

const categories = [
  {
    name: "Police & Protection",
    icon: Shield,
    color: "bg-rose-50 text-rose-700",
  },
  {
    name: "Healthcare",
    icon: HeartPulse,
    color: "bg-pink-50 text-pink-700",
  },
  {
    name: "Legal Aid",
    icon: Scale,
    color: "bg-violet-50 text-violet-700",
  },
  {
    name: "NGO",
    icon: HandHeart,
    color: "bg-amber-50 text-amber-700",
  },
  {
    name: "Psychosocial Support",
    icon: Brain,
    color: "bg-blue-50 text-blue-700",
  },
  {
    name: "Emergency Shelter",
    icon: House,
    color: "bg-emerald-50 text-emerald-700",
  },
] as const;

function ServiceProvidersContent() {
  const [providers, setProviders] = useState(initialProviders);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [newProvider, setNewProvider] = useState({
    name: "",
    category: "Healthcare" as ProviderCategory,
    location: "",
    contact: "",
    email: "",
    description: "",
  });

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesSearch = [
        provider.name,
        provider.location,
        provider.category,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );

      const matchesCategory =
        categoryFilter === "All" ||
        provider.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [providers, search, categoryFilter]);

  const activeCount = providers.filter(
    (provider) => provider.status === "Active"
  ).length;

  const handleAddProvider = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const provider: Provider = {
      id: Date.now(),
      ...newProvider,
      status: "Pending",
      availability: "Needs verification",
    };

    setProviders((current) => [provider, ...current]);
    setNewProvider({
      name: "",
      category: "Healthcare",
      location: "",
      contact: "",
      email: "",
      description: "",
    });
    setShowForm(false);
  };

  const toggleStatus = (id: number) => {
    setProviders((current) =>
      current.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              status:
                provider.status === "Active" ? "Pending" : "Active",
            }
          : provider
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#fff8fb] px-4 py-8 text-[#2c1322] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#703255] hover:text-[#9d174d]"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9d174d]">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Service Providers
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#76596b]">
              Manage organizations and service providers that may offer
              protection, healthcare, legal assistance, and other support.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#831843]"
          >
            <Plus size={18} />
            Add provider
          </button>
        </section>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <strong>Demo data notice:</strong> These are fictional sample
          providers for presentation only. They are not verified service
          organizations, and referrals are not sent to them.
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#76596b]">Total providers</span>
              <Building2 className="text-[#9d174d]" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold">{providers.length}</p>
          </div>

          <div className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#76596b]">Active providers</span>
              <CheckCircle2 className="text-emerald-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold">{activeCount}</p>
          </div>

          <div className="rounded-2xl border border-[#f5cde0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#76596b]">Pending verification</span>
              <Clock className="text-amber-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold">
              {providers.length - activeCount}
            </p>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Users size={19} className="text-[#9d174d]" />
            <h2 className="text-lg font-bold">Support categories</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const count = providers.filter(
                (provider) => provider.category === category.name
              ).length;

              return (
                <button
                  key={category.name}
                  onClick={() => setCategoryFilter(category.name)}
                  className={`flex items-center gap-4 rounded-2xl border bg-white p-4 text-left transition hover:border-[#d979a5] ${
                    categoryFilter === category.name
                      ? "border-[#9d174d] ring-2 ring-[#fce7f3]"
                      : "border-[#f5cde0]"
                  }`}
                >
                  <span className={`rounded-xl p-3 ${category.color}`}>
                    <Icon size={21} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">
                      {category.name}
                    </span>
                    <span className="mt-1 block text-xs text-[#876d7c]">
                      {count} sample provider{count === 1 ? "" : "s"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#f5cde0] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#f5cde0] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold">Provider directory</h2>
              <p className="mt-1 text-xs text-[#876d7c]">
                Review and manage the sample provider records
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8290]"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search providers..."
                  className="w-full rounded-xl border border-[#f0d5e2] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#9d174d] sm:w-56"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8290]"
                />
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#f0d5e2] bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-[#9d174d] sm:w-52"
                >
                  <option value="All">All categories</option>
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#f8e8ef]">
            {filteredProviders.map((provider) => {
              const category = categories.find(
                (item) => item.name === provider.category
              );
              const Icon = category?.icon ?? Building2;

              return (
                <article
                  key={provider.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-[#fffafd] md:flex-row md:items-center"
                >
                  <div className="flex min-w-0 flex-1 gap-4">
                    <span className="h-fit rounded-xl bg-[#fce7f3] p-3 text-[#9d174d]">
                      <Icon size={22} />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold">{provider.name}</h3>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            provider.status === "Active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {provider.status}
                        </span>
                      </div>

                      <p className="mt-1 text-xs font-semibold text-[#9d174d]">
                        {provider.category}
                      </p>
                      <p className="mt-2 text-sm leading-5 text-[#76596b]">
                        {provider.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#876d7c]">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          {provider.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Phone size={14} />
                          {provider.contact}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Mail size={14} />
                          {provider.email}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-[#876d7c]">
                        Availability: {provider.availability}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleStatus(provider.id)}
                    className="rounded-xl border border-[#e9c5d6] px-4 py-2.5 text-xs font-bold text-[#703255] hover:bg-[#fce7f3]"
                  >
                    {provider.status === "Active"
                      ? "Mark as pending"
                      : "Mark as active"}
                  </button>
                </article>
              );
            })}

            {filteredProviders.length === 0 && (
              <div className="p-12 text-center">
                <Search className="mx-auto text-[#c5a5b5]" size={28} />
                <p className="mt-3 font-semibold">No providers found</p>
                <p className="mt-1 text-sm text-[#876d7c]">
                  Try another search or category.
                </p>
              </div>
            )}
          </div>
        </section>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1d1020]/50 p-4">
            <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Add service provider</h2>
                  <p className="mt-1 text-xs text-[#876d7c]">
                    New entries start as pending verification.
                  </p>
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg p-2 text-[#76596b] hover:bg-[#fce7f3]"
                  aria-label="Close form"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddProvider} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Organization name
                  </label>
                  <input
                    required
                    value={newProvider.name}
                    onChange={(e) =>
                      setNewProvider({ ...newProvider, name: e.target.value })
                    }
                    placeholder="Enter organization name"
                    className="w-full rounded-xl border border-[#f0d5e2] px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Service category
                  </label>
                  <select
                    value={newProvider.category}
                    onChange={(e) =>
                      setNewProvider({
                        ...newProvider,
                        category: e.target.value as ProviderCategory,
                      })
                    }
                    className="w-full rounded-xl border border-[#f0d5e2] bg-white px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  >
                    {categories.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Location
                  </label>
                  <input
                    required
                    value={newProvider.location}
                    onChange={(e) =>
                      setNewProvider({
                        ...newProvider,
                        location: e.target.value,
                      })
                    }
                    placeholder="City or region"
                    className="w-full rounded-xl border border-[#f0d5e2] px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Contact information
                  </label>
                  <input
                    required
                    value={newProvider.contact}
                    onChange={(e) =>
                      setNewProvider({
                        ...newProvider,
                        contact: e.target.value,
                      })
                    }
                    placeholder="Verified phone or contact details"
                    className="w-full rounded-xl border border-[#f0d5e2] px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    value={newProvider.email}
                    onChange={(e) =>
                      setNewProvider({
                        ...newProvider,
                        email: e.target.value,
                      })
                    }
                    placeholder="organization@example.org"
                    className="w-full rounded-xl border border-[#f0d5e2] px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Services provided
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newProvider.description}
                    onChange={(e) =>
                      setNewProvider({
                        ...newProvider,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe the support this organization offers"
                    className="w-full resize-none rounded-xl border border-[#f0d5e2] px-4 py-3 text-sm outline-none focus:border-[#9d174d]"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-xl border border-[#e9c5d6] px-5 py-3 text-sm font-semibold text-[#703255]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#9d174d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#831843]"
                  >
                    Add provider
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function ServiceProvidersPage() {
  return (
    <RoleGuard allowedRole="admin">
      <ServiceProvidersContent />
    </RoleGuard>
  );
}
