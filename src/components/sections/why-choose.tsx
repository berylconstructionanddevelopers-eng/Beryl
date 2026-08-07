"use client";

import {
  Ruler,
  ShieldCheck,
  MessageSquare,
  Gem,
  Eye,
  Clock,
} from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { WHY_CHOOSE } from "@/lib/constants";

const ICON_MAP = {
  blueprint: Ruler,
  shield: ShieldCheck,
  message: MessageSquare,
  gem: Gem,
  eye: Eye,
  clock: Clock,
} as const;

export function WhyChoose() {
  return (
    <section className="bg-beryl-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            label="Why BERYL"
            title="Built on Trust, Engineered for Excellence"
            subtitle="We combine construction expertise with real estate intelligence to deliver outcomes that exceed expectations."
          />
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="group h-full rounded-2xl border border-beryl-border bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-beryl-section transition-colors group-hover:bg-beryl-green/10">
                    <Icon className="h-6 w-6 text-beryl-green" />
                  </div>
                  <h3 className="text-lg font-medium text-beryl-text">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-beryl-muted">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
