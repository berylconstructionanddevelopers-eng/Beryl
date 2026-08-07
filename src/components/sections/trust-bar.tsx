"use client";

import {
  MapPin,
  BadgeIndianRupee,
  ShieldCheck,
  HardHat,
  Users,
  Layers,
} from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { TRUST_ITEMS } from "@/lib/constants";

const TRUST_ICONS = [
  MapPin,
  BadgeIndianRupee,
  ShieldCheck,
  HardHat,
  Users,
  Layers,
] as const;

export function TrustBar() {
  return (
    <section className="relative z-10 -mt-8 pb-4">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = TRUST_ICONS[index];
            return (
              <FadeIn key={item} delay={index * 0.08}>
                <div className="group flex flex-col items-center rounded-2xl border border-beryl-border bg-white px-4 py-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-beryl-section transition-colors group-hover:bg-beryl-green/10">
                    <Icon className="h-5 w-5 text-beryl-green" />
                  </div>
                  <span className="text-xs font-medium leading-snug text-beryl-text sm:text-sm">
                    {item}
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
