import {
  Cloud,
  Code2,
  Globe,
  Palette,
  Sparkles,
  Users,
} from "lucide-react";
import { ECOSYSTEM_DOMAINS, type EcosystemDomain } from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const ICONS = {
  sparkles: Sparkles,
  globe: Globe,
  cloud: Cloud,
  code: Code2,
  palette: Palette,
  users: Users,
};

function DomainCard({ domain }: { domain: EcosystemDomain }) {
  const Icon = ICONS[domain.icon];
  const isDark =
    domain.variant === "feature-dark" || domain.variant === "wide-navy";

  const surfaceClasses: Record<EcosystemDomain["variant"], string> = {
    "feature-dark":
      "bg-[#17233B] text-white border-[#243456] hover:border-[#4285F4]/60",
    "light-green":
      "bg-[#F2FAF4] text-[#17233B] border-[#D5EEDB] hover:border-[#34A853]/50",
    "light-blue":
      "bg-[#F0F5FE] text-[#17233B] border-[#D6E4FC] hover:border-[#4285F4]/50",
    "light-red":
      "bg-[#FEF3F2] text-[#17233B] border-[#FAD7D4] hover:border-[#EA4335]/50",
    "light-yellow":
      "bg-[#FFFAEC] text-[#17233B] border-[#FBE8AD] hover:border-[#FBBC05]/70",
    "wide-navy":
      "bg-[#17233B] text-white border-[#243456] hover:border-[#34A853]/55",
  };

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8",
        surfaceClasses[domain.variant]
      )}
    >
      {/* Decorative visuals per variant */}
      {domain.variant === "feature-dark" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#4285F4]/25 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
        />
      )}
      {domain.variant === "wide-navy" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-8 opacity-90 max-md:hidden"
        >
          <div className="flex -space-x-4">
            <span className="h-24 w-24 rounded-full bg-[#4285F4]/25 ring-1 ring-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-x-2" />
            <span className="h-24 w-24 rounded-full bg-[#EA4335]/25 ring-1 ring-white/15 backdrop-blur-sm" />
            <span className="h-24 w-24 rounded-full bg-[#FBBC05]/25 ring-1 ring-white/15 backdrop-blur-sm" />
            <span className="h-24 w-24 rounded-full bg-[#34A853]/25 ring-1 ring-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:translate-x-2" />
          </div>
        </div>
      )}
      {domain.variant === "light-red" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -bottom-4 font-display text-8xl font-bold text-[#EA4335]/10 select-none"
        >
          {"{}"}
        </span>
      )}
      {domain.variant === "light-yellow" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-5 flex items-center gap-1.5 opacity-75"
        >
          <span className="h-4 w-4 rounded-full bg-[#4285F4]" />
          <span className="h-4 w-4 rounded-full bg-[#EA4335]" />
          <span className="h-4 w-4 rounded-full bg-[#FBBC05]" />
          <span className="h-4 w-4 rounded-full bg-[#34A853]" />
        </div>
      )}

      {/* Top Row */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#FFFFFF",
            color: domain.accentHex,
          }}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: domain.accentHex }}
        />
      </div>

      {/* Content */}
      <div
        className={cn(
          "relative z-10 mt-8",
          domain.variant === "wide-navy" && "max-w-xl"
        )}
      >
        <h3
          className={cn(
            "font-display text-2xl font-bold tracking-tight",
            isDark ? "text-white" : "text-[#17233B]",
            domain.variant === "feature-dark" && "sm:text-3xl"
          )}
        >
          {domain.title}
        </h3>
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed sm:text-[15px]",
            isDark ? "text-slate-300" : "text-[#424A57]"
          )}
        >
          {domain.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {domain.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                isDark
                  ? "bg-white/10 text-white/90"
                  : "bg-white/80 text-[#17233B] border border-black/5"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative bg-[#F8F9FC] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#34A853] uppercase">
              <span className="h-1.5 w-6 rounded-full bg-[#34A853]" />
              Technology Ecosystem
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
              Where curiosity meets technology.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#424A57] sm:text-base">
            From foundational algorithms to modern AI and product design, our
            community spans the disciplines shaping today&apos;s software
            industry.
          </p>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ECOSYSTEM_DOMAINS.map((domain, index) => (
            <Reveal
              key={domain.id}
              delay={index * 0.06}
              className={domain.colSpan}
            >
              <DomainCard domain={domain} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
