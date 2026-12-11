"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy, ProjectCategory } from "@/data/projects";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Interior",
  "Renovation",
];

export function PortfolioGrid({ projects }: { projects: ProjectCaseStudy[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 border-b border-hairline pb-6"
      >
        {CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-technical text-[11px] tracking-[0.16em] uppercase border transition-colors ${
                active
                  ? "bg-obsidian text-ivory border-obsidian"
                  : "bg-ivory text-charcoal border-hairline hover:border-charcoal"
              }`}
            >
              <span>{category}</span>
              <span className={active ? "text-terracotta" : "text-stone"}>
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Varied Editorial Architectural Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-10">
        {filtered.map((project, idx) => {
          const spanClass =
            idx % 3 === 0
              ? "lg:col-span-12"
              : idx % 3 === 1
              ? "lg:col-span-7"
              : "lg:col-span-5";

          const aspectClass =
            idx % 3 === 0
              ? "aspect-[16/9] lg:aspect-[21/9]"
              : idx % 3 === 1
              ? "aspect-[16/11]"
              : "aspect-[4/4.3]";

          return (
            <article key={project.slug} className={`${spanClass} group space-y-5`}>
              <Link
                href={`/projects/${project.slug}`}
                className={`block relative ${aspectClass} w-full overflow-hidden bg-limestone border border-hairline`}
              >
                <Image
                  src={project.heroImage}
                  alt={project.heroAlt}
                  fill
                  sizes={idx % 3 === 0 ? "100vw" : "(max-width: 1024px) 100vw, 55vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 bg-obsidian/80 backdrop-blur-sm text-ivory px-3 py-1 font-technical text-[10px] tracking-[0.16em] uppercase">
                  {project.index} · {project.category}
                </div>
              </Link>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start pt-1">
                <div className="md:col-span-6 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 font-technical text-[10px] tracking-[0.15em] uppercase text-stone">
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.areaSqm}</span>
                  </div>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>
                </div>

                <div className="md:col-span-6 flex flex-col sm:flex-row md:flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <p className="text-sm leading-relaxed text-muted max-w-md">
                    {project.summary}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
