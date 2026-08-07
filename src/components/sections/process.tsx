"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section className="bg-beryl-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            label="Our Process"
            title="From Vision to Reality"
            subtitle="A structured, transparent approach that keeps you informed at every stage of your project."
          />
        </FadeIn>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-beryl-green via-beryl-gold to-beryl-green lg:block" />

          <div className="grid gap-4 lg:gap-0">
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <FadeIn key={step} delay={index * 0.1}>
                  <div
                    className={`relative flex items-center lg:min-h-[80px] ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`hidden lg:block lg:w-1/2 ${
                        isEven ? "pr-12 text-right" : "pl-12 text-left"
                      }`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="inline-block rounded-2xl border border-beryl-border bg-white px-6 py-4 shadow-soft"
                      >
                        <span className="text-xs font-medium uppercase tracking-wider text-beryl-gold">
                          Step {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-1 text-lg font-medium text-beryl-text">
                          {step}
                        </p>
                      </motion.div>
                    </div>

                    <div className="absolute left-1/2 hidden -translate-x-1/2 lg:flex">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                        className="flex h-4 w-4 items-center justify-center rounded-full bg-beryl-green ring-4 ring-beryl-section"
                      />
                    </div>

                    <div className="lg:hidden">
                      <div className="flex items-center gap-4 rounded-2xl border border-beryl-border bg-white p-5 shadow-soft">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beryl-green text-sm font-medium text-white">
                          {index + 1}
                        </div>
                        <p className="text-base font-medium text-beryl-text">
                          {step}
                        </p>
                      </div>
                      {index < PROCESS_STEPS.length - 1 && (
                        <div className="mx-auto my-2 flex justify-center">
                          <div className="h-6 w-px bg-beryl-gold/50" />
                        </div>
                      )}
                    </div>

                    <div className="hidden lg:block lg:w-1/2" />
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
