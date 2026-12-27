import { COMMUNITY_PRINCIPLES } from "@/data/sponsorship";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#E5E9F2] bg-white py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-80 w-80 bg-dot-grid opacity-50 [mask-image:radial-gradient(circle_at_top_right,#000_25%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#4285F4] uppercase">
                <span className="h-1.5 w-6 rounded-full bg-[#4285F4]" />
                About the Community
              </span>

              <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#17233B]">
                A community built to learn, create and grow.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#424A57] sm:text-[17px]">
                GDG on Campus SOIT RGPV is a student-driven technology community
                focused on helping students explore modern technologies, develop
                practical skills, collaborate on projects and connect with the
                developer ecosystem.
              </p>

              {/* Minimal Editorial Accent Strip */}
              <div className="mt-10 rounded-3xl border border-[#E5E9F2] bg-[#F8F9FC] p-6 sm:p-7">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-10 rounded-full bg-[#4285F4]" />
                  <span className="h-2.5 w-6 rounded-full bg-[#EA4335]" />
                  <span className="h-2.5 w-6 rounded-full bg-[#FBBC05]" />
                  <span className="h-2.5 w-10 rounded-full bg-[#34A853]" />
                </div>
                <p className="mt-5 font-display text-lg font-semibold leading-snug text-[#17233B]">
                  Student-led curiosity, structured around real-world craft and
                  open collaboration.
                </p>
                <p className="mt-2 text-sm text-[#667085]">
                  School of Information Technology · RGPV, Bhopal
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Asymmetric Principles Composition */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {COMMUNITY_PRINCIPLES.map((principle, index) => {
                const offsetClass =
                  index === 1
                    ? "sm:mt-10"
                    : index === 3
                    ? "sm:mt-10"
                    : "";

                return (
                  <Reveal
                    key={principle.title}
                    delay={index * 0.08}
                    className={offsetClass}
                  >
                    <article className="group relative h-full overflow-hidden rounded-[28px] border border-[#E5E9F2] bg-[#F8F9FC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-card-hover sm:p-8">
                      {/* Top Color Accent Bar */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1.5 transition-all duration-300 group-hover:h-2"
                        style={{ backgroundColor: principle.accentHex }}
                      />

                      <div className="flex items-start justify-between">
                        <span
                          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl font-display text-sm font-bold"
                          style={{
                            backgroundColor: principle.softBg,
                            color: principle.accentHex,
                          }}
                        >
                          {principle.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 rounded-full opacity-60 transition-transform duration-300 group-hover:scale-125"
                          style={{ backgroundColor: principle.accentHex }}
                        />
                      </div>

                      <h3 className="mt-7 font-display text-2xl font-bold tracking-tight text-[#17233B]">
                        {principle.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#424A57] sm:text-[15px]">
                        {principle.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
