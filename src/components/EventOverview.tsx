import {
  Calendar,
  Compass,
  Handshake,
  MapPin,
  Rocket,
  Users,
} from "lucide-react";
import { EVENT_HIGHLIGHTS, SITE_CONFIG } from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";

const HIGHLIGHT_ICONS = {
  compass: Compass,
  handshake: Handshake,
  rocket: Rocket,
};

export function EventOverview() {
  return (
    <section
      id="event"
      className="relative overflow-hidden border-y border-[#E5E9F2] bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#EA4335] uppercase">
              <span className="h-1.5 w-6 rounded-full bg-[#EA4335]" />
              Event Overview
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
              One community. Endless possibilities.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#424A57]">
              The {SITE_CONFIG.eventName} marks the start of the academic year
              for GDG on Campus SOIT RGPV—bringing together curious students,
              organizers and aspiring builders to introduce our vision, domains
              and upcoming initiatives.
            </p>
          </Reveal>
        </div>

        {/* Event Key Details Strip */}
        <Reveal delay={0.12} className="mt-12">
          <div className="grid grid-cols-1 divide-y divide-[#E5E9F2] overflow-hidden rounded-[28px] border border-[#E5E9F2] bg-[#F8F9FC] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex items-center gap-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#4285F4]/12 text-[#4285F4]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                  Event Date
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-[#17233B]">
                  {SITE_CONFIG.eventDateShort}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EA4335]/12 text-[#EA4335]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                  Venue
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-[#17233B]">
                  {SITE_CONFIG.venueShort}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#34A853]/12 text-[#34A853]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                  Expected Attendance
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-[#17233B]">
                  {SITE_CONFIG.expectedAttendanceValue} Students
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Distinct Highlights */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {/* Connecting subtle line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-gradient-to-r from-[#4285F4]/30 via-[#EA4335]/30 to-[#34A853]/30 md:block"
          />

          {EVENT_HIGHLIGHTS.map((item, index) => {
            const Icon = HIGHLIGHT_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.1}>
                <div className="group relative flex flex-col">
                  <div className="relative z-10 flex items-center gap-4">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5E9F2] bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md"
                      style={{ color: item.accentHex }}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className="font-display text-sm font-bold tracking-widest"
                      style={{ color: item.accentHex }}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#17233B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#424A57] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
