import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { NAV_LINKS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/sponsorship";
import { buildSponsorshipMailto } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E9F2] bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark size="sm" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-bold text-[#17233B]">
                  {SITE_CONFIG.organization}
                </span>
                <span className="mt-1 text-xs text-[#667085]">
                  Student Technology Community · Bhopal
                </span>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#424A57]">
              A student-driven community helping engineering students explore
              modern technologies, collaborate on projects and connect with the
              wider developer ecosystem.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#667085]">
              <MapPin className="h-4 w-4 text-[#EA4335]" aria-hidden="true" />
              <span>{SITE_CONFIG.venue}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#17233B] uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#424A57] transition-colors hover:text-[#4285F4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#17233B] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#424A57]">
              <li>
                <a
                  href={buildSponsorshipMailto()}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#4285F4]"
                >
                  <Mail className="h-4 w-4 text-[#4285F4]" aria-hidden="true" />
                  <span>{SITE_CONFIG.organizerEmailLabel}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
                <span>{SITE_CONFIG.contactNumber}</span>
              </li>
            </ul>
          </div>

          {/* Configurable Social Placeholders */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#17233B] uppercase">
              Social
            </h3>
            <ul className="mt-4 space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    className="text-sm text-[#424A57] transition-colors hover:text-[#4285F4]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E5E9F2] pt-8 text-xs text-[#667085] sm:flex-row">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.organization}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
            <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
            <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
            <span className="h-2 w-2 rounded-full bg-[#34A853]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
