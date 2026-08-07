"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { SHOWCASE_ITEMS } from "@/lib/constants";

export function Showcase() {
  return (
    <section id="projects" className="bg-beryl-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            label="Inspirations"
            title="Project Inspirations"
            subtitle="A glimpse into the quality, design philosophy and craftsmanship that inspire every BERYL project."
          />
        </FadeIn>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_ITEMS.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.08}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
                <Image
                  src={item.image}
                  alt={`${item.title} - design inspiration`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-beryl-text/70 via-beryl-text/10 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs font-medium uppercase tracking-wider text-beryl-gold">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <p className="mt-8 text-center text-xs text-beryl-muted">
            Images shown are design inspirations and do not represent completed BERYL projects.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
