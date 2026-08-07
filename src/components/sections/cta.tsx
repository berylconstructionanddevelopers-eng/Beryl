"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-beryl-green via-beryl-green-dark to-beryl-text" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-beryl-gold blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something
            <br />
            <span className="font-normal text-beryl-gold">Exceptional Together.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Planning to build, renovate or invest?
            <br />
            Book a free consultation with our team today.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="default"
              size="lg"
              className="border-white/20 bg-white text-beryl-green hover:bg-beryl-gold hover:text-white hover:border-beryl-gold"
              asChild
            >
              <Link href="#contact">Book Consultation</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white"
              asChild
            >
              <a href={COMPANY.phoneHref}>
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
