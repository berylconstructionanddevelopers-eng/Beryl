import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "@/components/shared/social-icons";
import { COMPANY } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-beryl-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="footer" />
            <p className="mt-4 text-sm font-medium text-beryl-gold">
              {COMPANY.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-beryl-muted">
              Premium construction and real estate solutions across Bengaluru.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-beryl-text">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="#services"
                  className="text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                >
                  Construction
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                >
                  Real Estate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-beryl-text">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2 text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                >
                  <Phone className="h-4 w-4" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-sm text-beryl-muted transition-colors hover:text-beryl-green"
                >
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-beryl-text">
              Follow Us
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-beryl-border text-beryl-muted transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-soft"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-beryl-border text-beryl-muted transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-soft"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-beryl-border text-beryl-muted transition-all hover:border-beryl-green hover:text-beryl-green hover:shadow-soft"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-beryl-border pt-8 sm:flex-row">
          <p className="text-xs text-beryl-muted">
            &copy; {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-xs text-beryl-muted">
            {COMPANY.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
