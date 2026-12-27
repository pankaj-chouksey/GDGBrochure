import { ArrowUpRight, Check, Gift } from "lucide-react";
import {
  IN_KIND_PARTNERSHIP,
  SPONSORSHIP_PACKAGES,
  type SponsorshipPackage,
} from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";
import { buildSponsorshipMailto, cn } from "@/lib/utils";

function PackageCard({ pkg }: { pkg: SponsorshipPackage }) {
  const isFeatured = Boolean(pkg.featured);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[32px] border p-8 transition-all duration-300 sm:p-9",
        isFeatured
          ? "border-[#17233B] bg-[#17233B] text-white shadow-[0_28px_60px_-24px_rgba(23,35,59,0.45)] lg:-mt-4 lg:mb-4"
          : "border-[#E5E9F2] bg-white text-[#17233B] shadow-card hover:-translate-y-1 hover:shadow-card-hover"
      )}
    >
      {/* Top accent bar */}
      {isFeatured ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 flex h-1.5"
        >
          <span className="flex-1 bg-[#4285F4]" />
          <span className="flex-1 bg-[#EA4335]" />
          <span className="flex-1 bg-[#FBBC05]" />
          <span className="flex-1 bg-[#34A853]" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: pkg.accentHex }}
        />
      )}

      {/* Subtle glow for featured card */}
      {isFeatured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#4285F4]/25 blur-3xl"
        />
      )}

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase",
            isFeatured
              ? "bg-[#4285F4]/20 text-[#9EC1FF] ring-1 ring-[#4285F4]/40"
              : "bg-[#F8F9FC] text-[#424A57] border border-[#E5E9F2]"
          )}
        >
          {pkg.tierLabel}
        </span>
        {isFeatured && (
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[#FBBC05]"
          />
        )}
      </div>

      <div className="relative z-10 mt-6">
        <h3
          className={cn(
            "font-display text-2xl font-bold tracking-tight uppercase sm:text-[26px]",
            isFeatured ? "text-white" : "text-[#17233B]"
          )}
        >
          {pkg.name}
        </h3>

        <div className="mt-4 flex items-baseline gap-2">
          <span
            className={cn(
              "font-display text-4xl font-bold tracking-tight sm:text-5xl",
              isFeatured ? "text-white" : "text-[#17233B]"
            )}
          >
            {pkg.price}
          </span>
          <span
            className={cn(
              "text-xs font-medium",
              isFeatured ? "text-slate-300" : "text-[#667085]"
            )}
          >
            proposed
          </span>
        </div>

        <p
          className={cn(
            "mt-4 text-sm leading-relaxed",
            isFeatured ? "text-slate-300" : "text-[#424A57]"
          )}
        >
          {pkg.description}
        </p>
      </div>

      {/* Divider */}
      <div
        className={cn(
          "relative z-10 my-7 h-px",
          isFeatured ? "bg-white/12" : "bg-[#E5E9F2]"
        )}
      />

      {/* Benefits */}
      <ul className="relative z-10 flex-1 space-y-3.5">
        {pkg.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-3">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                isFeatured
                  ? "bg-[#4285F4]/25 text-[#9EC1FF]"
                  : "bg-[#F8F9FC] text-[#17233B] border border-[#E5E9F2]"
              )}
              style={
                !isFeatured ? { color: pkg.accentHex } : undefined
              }
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span
              className={cn(
                "text-sm leading-snug",
                isFeatured ? "text-slate-200" : "text-[#424A57]"
              )}
            >
              {benefit}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="relative z-10 mt-9">
        <a
          href={buildSponsorshipMailto(pkg.emailPackageName)}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2",
            isFeatured
              ? "bg-[#4285F4] text-white shadow-lg shadow-[#4285F4]/30 hover:-translate-y-0.5 hover:bg-[#5B98F6] focus-visible:ring-offset-[#17233B]"
              : "bg-[#17233B] text-white hover:-translate-y-0.5 hover:bg-[#4285F4]"
          )}
        >
          {pkg.ctaLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function SponsorPackages() {
  return (
    <section
      id="packages"
      className="relative border-t border-[#E5E9F2] bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#FBBC05] uppercase">
              Sponsorship Packages
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
              Choose how you want to make an impact.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#424A57]">
              Flexible proposed partnership tiers designed for companies,
              startups and local businesses supporting student innovation.
            </p>
          </Reveal>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {SPONSORSHIP_PACKAGES.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 0.08} className="h-full">
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>

        {/* In-Kind Partnership Horizontal Banner */}
        <Reveal delay={0.2} className="mt-8">
          <div className="relative overflow-hidden rounded-[30px] border border-[#E5E9F2] bg-[#F8F9FC] p-7 sm:p-9 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EA4335]/12 text-[#EA4335]">
                  <Gift className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#17233B] uppercase">
                    {IN_KIND_PARTNERSHIP.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#424A57] sm:text-[15px]">
                    {IN_KIND_PARTNERSHIP.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {IN_KIND_PARTNERSHIP.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E5E9F2] bg-white px-3.5 py-1 text-xs font-medium text-[#17233B]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={buildSponsorshipMailto(IN_KIND_PARTNERSHIP.emailPackageName)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#17233B] bg-white px-7 py-3.5 text-sm font-semibold text-[#17233B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17233B] hover:text-white lg:w-auto"
                >
                  {IN_KIND_PARTNERSHIP.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mt-8 text-center text-xs text-[#667085] sm:text-sm">
            Note: These are proposed contribution levels, not confirmed
            sponsorship commitments. Custom partnerships can be discussed upon
            enquiry.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
