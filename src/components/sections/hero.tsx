"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { FadeIn } from "@/components/shared/fade-in";
import { COMPANY } from "@/lib/constants";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-[72px]"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=85"
          alt="Luxury villa with modern architecture in bright daylight"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-beryl-bg/60 via-transparent to-transparent" />
      </motion.div>

      <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl items-center px-6 py-16 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          <motion.div style={{ opacity: contentOpacity }}>
            <FadeIn delay={0.1}>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-beryl-gold">
                {COMPANY.tagline}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl font-light leading-[1.1] tracking-tight text-beryl-text sm:text-5xl lg:text-[3.5rem]">
                Building Exceptional Spaces.
                <br />
                <span className="font-normal text-beryl-green">
                  Creating Lasting Value.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.15em] text-beryl-muted">
                Construction &bull; Real Estate &bull; Project Development
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-beryl-muted sm:text-lg">
                From finding the right property to handing over your dream home,
                BERYL delivers complete construction and real estate solutions
                across Bengaluru with transparency, engineering excellence and
                uncompromising quality.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="primary" size="lg" asChild>
                  <Link href="#contact">Book Free Consultation</Link>
                </Button>
                <Button variant="default" size="lg" asChild>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </FadeIn>
          </motion.div>

          <FadeIn delay={0.6} direction="left">
            <div className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-lift backdrop-blur-md sm:p-8">
              <EnquiryForm variant="hero" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
