"use client";

import { Building2, Home, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import {
  CONSTRUCTION_SERVICES,
  REAL_ESTATE_SERVICES,
} from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="bg-beryl-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            label="Our Services"
            title="Complete Solutions for Every Need"
            subtitle="From ground-breaking to handover, and from property search to legal clearance — everything under one trusted brand."
          />
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <div className="group flex h-full flex-col rounded-2xl border border-beryl-border bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-beryl-green/10">
                <Building2 className="h-7 w-7 text-beryl-green" />
              </div>
              <h3 className="text-2xl font-light text-beryl-text">
                Construction
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-beryl-muted">
                Engineering-driven construction with premium materials, dedicated
                supervision, and uncompromising quality standards.
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {CONSTRUCTION_SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 text-sm text-beryl-text"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-beryl-gold" />
                    {service}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8 w-fit group/btn">
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="group flex h-full flex-col rounded-2xl border border-beryl-border bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-beryl-gold/10">
                <Home className="h-7 w-7 text-beryl-gold" />
              </div>
              <h3 className="text-2xl font-light text-beryl-text">
                Real Estate
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-beryl-muted">
                End-to-end property solutions with verified listings, legal
                guidance, and investment consulting for informed decisions.
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {REAL_ESTATE_SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 text-sm text-beryl-text"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-beryl-green" />
                    {service}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8 w-fit group/btn">
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
