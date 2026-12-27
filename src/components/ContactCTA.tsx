"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/sponsorship";
import { buildSponsorshipMailto } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

export function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#17233B] py-24 text-white sm:py-32 lg:py-36"
    >
      {/* Subtle dark dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Ambient colored light glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#4285F4]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#34A853]/20 blur-3xl"
      />

      {/* Floating Abstract Geometric 3D Objects */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="orb-blue pointer-events-none absolute top-[14%] left-[6%] hidden h-16 w-16 rounded-full opacity-85 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="orb-red pointer-events-none absolute bottom-[18%] left-[12%] hidden h-11 w-11 rounded-full opacity-80 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="orb-yellow pointer-events-none absolute top-[20%] right-[9%] hidden h-12 w-12 rounded-full opacity-85 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="orb-green pointer-events-none absolute right-[6%] bottom-[16%] hidden h-18 w-18 rounded-full opacity-85 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[48%] right-[14%] hidden h-12 w-12 rounded-full border-[5px] border-[#4285F4]/60 xl:block"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-slate-200 uppercase backdrop-blur-sm">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
              <span className="h-2 w-2 rounded-full bg-[#34A853]" />
            </span>
            Partner With Us · {SITE_CONFIG.eventDateShort}
          </div>

          <h2 className="font-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
            Let&apos;s build something meaningful together.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Support the next generation of developers, creators and innovators.
            Become a partner of GDG on Campus SOIT RGPV.
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={buildSponsorshipMailto("General Sponsorship / Partnership")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4285F4] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#4285F4]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5B98F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#17233B] sm:w-auto sm:text-[15px]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.proposalPdfPath}
              download="GDG-SOIT-RGPV-Sponsorship-Proposal-2027.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#17233B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#17233B] sm:w-auto sm:text-[15px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Proposal
            </a>
          </div>

          {/* Contact Placeholders */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300">
            <a
              href={buildSponsorshipMailto()}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#4285F4]" aria-hidden="true" />
              <span>{SITE_CONFIG.organizerEmailLabel}</span>
            </a>

            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5">
              <Phone className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
              <span>{SITE_CONFIG.contactNumber}</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
