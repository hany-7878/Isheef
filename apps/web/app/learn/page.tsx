
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock3,
  Search,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import { lessons } from "@/features/education/data/lessons";
import type { LearnCategory } from "@/types/education";

type CategoryFilter = LearnCategory | "all";

const categories: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All topics" },
  { value: "understanding-abuse", label: "Understanding abuse" },
  { value: "warning-signs", label: "Warning signs" },
  { value: "rights-and-safety", label: "Rights & safety" },
  { value: "getting-support", label: "Getting support" },
];

const categoryLabels: Record<LearnCategory, string> = {
  "understanding-abuse": "Understanding abuse",
  "warning-signs": "Warning signs",
  "rights-and-safety": "Rights & safety",
  "getting-support": "Getting support",
};

export default function LearnPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("all");

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesCategory =
        activeCategory === "all" ||
        lesson.category === activeCategory;

      const query = search.toLowerCase();

      const matchesSearch =
        lesson.title.toLowerCase().includes(query) ||
        lesson.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const featuredLessons = lessons.filter(
    (lesson) => lesson.featured
  );

  return (
    <main className="min-h-screen bg-[#fff8fb] text-[#2c1322]">
      {/* Hero */}
      <section className="border-b border-[#f5cde0] bg-gradient-to-br from-[#fff1f7] via-[#fff8fb] to-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fce7f3] px-4 py-2 text-sm font-semibold text-[#9d174d]">
              <BookOpen size={17} />
              ISHEEF Learning Center
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Knowledge helps you recognize what is not okay.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#6e475b]">
              Explore practical lessons about healthy relationships,
              harmful behaviors, personal rights, and ways to find
              support. Learn at your own pace, without judgment.
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-[#703255]">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} />
                Private learning
              </span>
              <span className="flex items-center gap-2">
                <HeartHandshake size={18} />
                Learn without judgment
              </span>
              <span className="flex items-center gap-2">
                <Sparkles size={18} />
                Practical knowledge
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured lessons */}
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#9d174d]">
              Start here
            </p>
            <h2 className="mt-2 text-2xl font-extrabold">
              Featured learning
            </h2>
          </div>
          <span className="hidden rounded-full bg-[#fce7f3] px-4 py-2 text-sm font-semibold text-[#9d174d] sm:inline-flex">
            {featuredLessons.length} featured lessons
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredLessons.map((lesson, index) => (
            <article
              key={lesson.id}
              className="group rounded-2xl border border-[#f5cde0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-lg bg-[#fce7f3] px-3 py-2 text-xs font-bold text-[#9d174d]">
                  FEATURED {index + 1}
                </span>
                <BookOpen className="text-[#9d174d]" size={25} />
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-[#9d174d]">
                {categoryLabels[lesson.category]}
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {lesson.title}
              </h3>

              <p className="mt-3 leading-7 text-[#6e475b]">
                {lesson.description}
              </p>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm text-[#6e475b]">
                  <Clock3 size={16} />
                  {lesson.readTime} min read
                </span>

                <Link
                  href={`/learn/${lesson.id}`}
                  className="inline-flex items-center gap-2 font-bold text-[#9d174d] transition group-hover:gap-3"
                >
                  Start lesson
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All lessons */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="mb-7">
          <h2 className="text-2xl font-extrabold">
            Explore all topics
          </h2>
          <p className="mt-2 text-[#6e475b]">
            Find information based on what you want to understand.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9d174d]"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search learning topics..."
            className="w-full rounded-xl border border-[#f5cde0] bg-white py-3 pl-12 pr-4 outline-none transition focus:border-[#9d174d] focus:ring-2 focus:ring-[#fce7f3]"
          />
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category.value
                  ? "bg-[#9d174d] text-white"
                  : "border border-[#f5cde0] bg-white text-[#703255] hover:bg-[#fce7f3]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Lesson cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((lesson) => (
            <article
              key={lesson.id}
              className="flex flex-col rounded-2xl border border-[#f5cde0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fce7f3] text-[#9d174d]">
                <BookOpen size={23} />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wide text-[#9d174d]">
                {categoryLabels[lesson.category]}
              </p>

              <h3 className="mt-2 text-xl font-bold">
                {lesson.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#6e475b]">
                {lesson.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#f5cde0] pt-4">
                <span className="flex items-center gap-2 text-xs text-[#6e475b]">
                  <Clock3 size={15} />
                  {lesson.readTime} min
                </span>

                <Link
                  href={`/learn/${lesson.id}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#9d174d] hover:text-[#703255]"
                >
                  Read lesson
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#e8b6ce] bg-white px-6 py-12 text-center">
            <BookOpen
              size={35}
              className="mx-auto text-[#9d174d]"
            />
            <h3 className="mt-4 text-lg font-bold">
              No lessons found
            </h3>
            <p className="mt-2 text-sm text-[#6e475b]">
              Try another search term or choose a different category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
