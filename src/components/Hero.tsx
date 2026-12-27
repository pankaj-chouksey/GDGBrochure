"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Calendar,
  Download,
  MapPin,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/sponsorship";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const rotateRing = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F9FC] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:flex lg:items-center lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hairline-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#4285F4]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[360px] w-[360px] rounded-full bg-[#FBBC05]/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Content */}
        <div className="lg:col-span-7">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E5E9F2] bg-white/90 px-4 py-2 shadow-sm backdrop-blur-sm"
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
              <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
              <span className="h-2 w-2 rounded-full bg-[#34A853]" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#17233B] sm:text-xs">
              {SITE_CONFIG.eyebrow}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.5rem,5.4vw,4.65rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#17233B]"
          >
            Build the next generation of{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#4285F4]">tech talent.</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 -z-0 h-3 w-full rounded-full bg-[#FBBC05]/30 sm:bottom-2 sm:h-3.5"
              />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#424A57] sm:text-lg"
          >
            Partner with GDG on Campus SOIT RGPV and help empower aspiring
            developers, designers and technology enthusiasts through learning,
            collaboration and innovation.
          </motion.p>

          {/* Event Info Meta Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#E5E9F2] py-4 text-sm font-medium text-[#17233B]"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4285F4]/10 text-[#4285F4]">
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{SITE_CONFIG.eventDateShort}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EA4335]/10 text-[#EA4335]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{SITE_CONFIG.venueShort}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#34A853]/10 text-[#34A853]">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{SITE_CONFIG.expectedAttendance}</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#packages"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#17233B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#17233B]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4285F4] hover:shadow-[#4285F4]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 sm:text-[15px]"
            >
              Explore Partnership Opportunities
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.proposalPdfPath}
              download="GDG-SOIT-RGPV-Sponsorship-Proposal-2027.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4DAE6] bg-white px-7 py-3.5 text-sm font-semibold text-[#17233B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17233B] hover:bg-[#F8F9FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 sm:text-[15px]"
            >
              <Download className="h-4 w-4 text-[#4285F4]" aria-hidden="true" />
              Download Sponsorship Proposal
            </a>
          </motion.div>
        </div>

        {/* Right Abstract 3D Geometric Composition */}
        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center sm:max-w-[480px] lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient glow base */}
          <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#4285F4]/12 via-[#FBBC05]/10 to-[#34A853]/12 blur-2xl" />

          {/* Outer Orbital SVG Ring */}
          <motion.div
            style={{ rotate: rotateRing }}
            className="absolute inset-2 flex items-center justify-center"
          >
            <svg viewBox="0 0 400 400" className="h-full w-full opacity-90">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4285F4" stopOpacity="0.55" />
                  <stop offset="35%" stopColor="#EA4335" stopOpacity="0.4" />
                  <stop offset="70%" stopColor="#FBBC05" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#34A853" stopOpacity="0.55" />
                </linearGradient>
              </defs>
              <ellipse
                cx="200"
                cy="200"
                rx="172"
                ry="88"
                transform="rotate(-24 200 200)"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="2.5"
                strokeDasharray="10 8"
              />
              <ellipse
                cx="200"
                cy="200"
                rx="156"
                ry="156"
                fill="none"
                stroke="#17233B"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Center White Rounded 3D Cube Platform */}
          <motion.div
            style={{ y: ySlow }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="cube-surface relative z-20 flex h-44 w-44 rotate-[12deg] flex-col items-center justify-center rounded-[38px] border border-white/80 sm:h-56 sm:w-56"
          >
            <div className="flex -rotate-[12deg] flex-col items-center">
              <svg
                viewBox="0 0 88 54"
                fill="none"
                className="h-12 w-20 sm:h-14 sm:w-24"
              >
                <path
                  d="M32 10L12 27"
                  stroke="#EA4335"
                  strokeWidth="9.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 27L32 44"
                  stroke="#4285F4"
                  strokeWidth="9.5"
                  strokeLinecap="round"
                />
                <path
                  d="M56 10L76 27"
                  stroke="#34A853"
                  strokeWidth="9.5"
                  strokeLinecap="round"
                />
                <path
                  d="M76 27L56 44"
                  stroke="#FBBC05"
                  strokeWidth="9.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-3 font-display text-xs font-bold tracking-[0.2em] text-[#17233B]/80 uppercase">
                Orientation &apos;27
              </span>
            </div>
          </motion.div>

          {/* Floating Blue Sphere (Top Left) */}
          <motion.div
            style={{ y: yFast }}
            animate={{ y: [0, -14, 0], x: [0, 4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="orb-blue absolute top-[8%] left-[10%] z-30 h-20 w-20 rounded-full sm:h-24 sm:w-24"
          />

          {/* Floating Red Sphere (Bottom Left) */}
          <motion.div
            animate={{ y: [0, 12, 0], x: [0, -5, 0] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="orb-red absolute bottom-[12%] left-[8%] z-10 h-14 w-14 rounded-full sm:h-16 sm:w-16"
          />

          {/* Floating Yellow Sphere (Top Right) */}
          <motion.div
            animate={{ y: [0, -10, 0], x: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
            className="orb-yellow absolute top-[14%] right-[11%] z-10 h-16 w-16 rounded-full sm:h-[74px] sm:w-[74px]"
          />

          {/* Floating Green Sphere (Bottom Right) */}
          <motion.div
            style={{ y: yFast }}
            animate={{ y: [0, 11, 0], x: [0, 5, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="orb-green absolute right-[8%] bottom-[13%] z-30 h-18 w-18 rounded-full sm:h-[82px] sm:w-[82px]"
          />

          {/* Small Navy Tilted Cube (Mid Left) */}
          <motion.div
            animate={{ rotate: [-14, -6, -14], y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="cube-navy absolute top-[44%] left-[4%] z-30 flex h-12 w-12 items-center justify-center rounded-2xl text-[11px] font-bold text-white/90 sm:h-14 sm:w-14"
          >
            &lt;/&gt;
          </motion.div>

          {/* 3D Floating Ring Accent (Top Center) */}
          <motion.div
            animate={{ rotate: [12, 24, 12], y: [0, -6, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[2%] right-[32%] z-20 h-10 w-10 rounded-full border-[6px] border-[#4285F4]/80 bg-transparent shadow-lg shadow-[#4285F4]/25 sm:h-12 sm:w-12"
          />

          {/* Floating Developer Tag Pill (Bottom Center) */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute bottom-[4%] left-[34%] z-30 flex items-center gap-2 rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs font-semibold text-[#17233B] shadow-soft backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#34A853]" />
            Learn · Connect · Build
          </motion.div>

          {/* Decorative Floating Chip (Right Mid) */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
            className="absolute top-[42%] right-[2%] z-30 rounded-2xl border border-[#E5E9F2] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-md"
          >
            <p className="font-display text-xs font-bold text-[#17233B]">₹15k</p>
            <p className="text-[10px] font-medium text-[#667085]">Target</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
