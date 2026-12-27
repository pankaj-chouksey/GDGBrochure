import { Eye, Megaphone, Mic, QrCode } from "lucide-react";
import { SPONSOR_BENEFITS } from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";

const BENEFIT_ICONS = {
  eye: Eye,
  megaphone: Megaphone,
  mic: Mic,
  qr: QrCode,
};

export function WhySponsor() {
  return (
    <section
      id="why-sponsor"
      className="relative overflow-hidden bg-[#F8F9FC] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#4285F4] uppercase">
              Why Partner With Us
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
              Put your brand where future talent grows.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#424A57] sm:text-lg">
              Partner with a growing student technology community and connect
              your brand with students interested in technology, innovation and
              professional development.
            </p>
          </Reveal>
        </div>

        {/* 4 Benefit Blocks */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {SPONSOR_BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];
            return (
              <Reveal key={benefit.id} delay={index * 0.08}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] border border-[#E5E9F2] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card-hover sm:p-9">
                  {/* Oversized subtle index number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-6 font-display text-7xl font-bold leading-none text-[#17233B]/[0.04] transition-transform duration-300 group-hover:scale-105 select-none"
                  >
                    {benefit.number}
                  </span>

                  <div className="relative z-10 flex items-center gap-4">
                    <div
                      className="flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: benefit.softBg,
                        color: benefit.accentHex,
                      }}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-1 w-8 rounded-full opacity-75"
                      style={{ backgroundColor: benefit.accentHex }}
                    />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#17233B]">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#424A57] sm:text-[15px]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Honest, transparent note */}
        <Reveal delay={0.18}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-[#667085] sm:text-sm">
            All placements, acknowledgements and shared materials are subject to
            mutual coordination and event approvals. Partnerships focus on
            meaningful community support and visibility—without guaranteed
            recruitment or commercial outcome claims.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
