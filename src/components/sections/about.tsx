"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";

export function About() {
  return (
    <section id="about" className="bg-beryl-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lift sm:aspect-[5/6]">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                alt="Construction team reviewing architectural plans on site"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-beryl-text/20 to-transparent" />
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <SectionHeader
                label="About Us"
                title="One Trusted Partner. Every Property Solution."
                align="left"
              />
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-beryl-muted sm:text-lg">
                <p>
                  BERYL Construction & Developers provides premium construction
                  and real estate services under one roof.
                </p>
                <p>
                  Whether you&apos;re buying land, building your dream home,
                  renovating your property, or looking for trusted investment
                  advice, we guide you through every step with professionalism,
                  transparency, and engineering excellence.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-beryl-border pt-10">
                {[
                  { value: "150+", label: "Projects" },
                  { value: "12+", label: "Years Experience" },
                  { value: "100%", label: "Client Focus" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-light text-beryl-green sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-beryl-muted sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
