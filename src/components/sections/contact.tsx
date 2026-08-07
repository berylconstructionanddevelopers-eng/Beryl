"use client";

import { Mail, MapPin, Globe, Phone } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeader } from "@/components/shared/section-header";
import { ContactForm } from "@/components/forms/contact-form";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "@/components/shared/social-icons";
import { COMPANY } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="bg-beryl-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            label="Contact Us"
            title="Start Your Journey With BERYL"
            subtitle="Reach out for a free consultation. We're here to help you build, invest, and grow."
          />
        </FadeIn>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="right">
            <div>
              <h3 className="text-xl font-medium text-beryl-text">
                {COMPANY.name}
              </h3>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-soft">
                    <MapPin className="h-5 w-5 text-beryl-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-beryl-text">Location</p>
                    <p className="mt-1 text-sm text-beryl-muted">{COMPANY.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-soft">
                    <Mail className="h-5 w-5 text-beryl-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-beryl-text">Email</p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-1 text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-soft">
                    <Phone className="h-5 w-5 text-beryl-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-beryl-text">Phone</p>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-1 text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                    >
                      {COMPANY.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-soft">
                    <Globe className="h-5 w-5 text-beryl-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-beryl-text">Website</p>
                    <a
                      href={COMPANY.website}
                      className="mt-1 text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                    >
                      www.berylgroup.co.in
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <p className="text-sm font-medium text-beryl-text">Connect With Us</p>
                <div className="mt-4 flex gap-3">
                  <a
                    href={COMPANY.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-beryl-border bg-white text-beryl-muted shadow-soft transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-lift"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={COMPANY.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-beryl-border bg-white text-beryl-muted shadow-soft transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-lift"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-beryl-border bg-white text-beryl-muted shadow-soft transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-lift"
                    aria-label="WhatsApp"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.15}>
            <div className="rounded-2xl border border-beryl-border bg-white p-8 shadow-soft lg:p-10">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
