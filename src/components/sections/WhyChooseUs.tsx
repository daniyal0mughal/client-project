"use client";

import { SectionHeading } from "@/components/sections/SectionHeading";
import { keyDifferentiators } from "@/data/company";

const homeDifferentiators = [
  "Fast, Responsive Decision-Making",
  "International Reach",
  "End-to-End Service Model",
  "Client-Centric Philosophy"
];

export function WhyChooseUs() {
  const differentiators = keyDifferentiators.filter((diff) => homeDifferentiators.includes(diff.title));

  return (
    <section className="relative py-24 select-none overflow-hidden bg-[#ECE6DC] [html.light_&]:bg-gradient-to-b [html.light_&]:from-[#EFE9DF] [html.light_&]:via-[#E3DBD0] [html.light_&]:to-[#EBE5DB] border-y border-[#D5CCBC] [html.dark_&]:bg-[#121114] [html.dark_&]:border-white/10">
      {/* Subtle Warm Amber/Cashmere Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-amber-500/10 [html.light_&]:bg-amber-600/[0.08] blur-3xl -z-10 rounded-full"
      />

      <div className="container relative z-10">
        <SectionHeading
          eyebrow="The Berkeley Square Difference"
          title="Why clients choose Berkeley Square."
          description="A full-service property partner, from sourcing and funding to day-to-day asset management."
        />

        {/* Four Frosted Ivory Pillars on Cashmere Sandstone */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.title}
                className="group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 border border-[#D5CCBC] bg-white/75 backdrop-blur-md shadow-[0_8px_24px_rgba(50,40,30,0.04)] hover:bg-white/95 hover:border-legacy-red/40 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(225,18,45,0.08)] [html.dark_&]:bg-[#18171b]/80 [html.dark_&]:border-white/10 [html.dark_&]:hover:border-legacy-red/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold text-legacy-red tracking-widest">
                      0{index + 1}
                    </span>
                    <div className="grid h-9 w-9 place-items-center rounded-xl border border-legacy-red/25 bg-legacy-red/10 text-legacy-red transition-all duration-300 group-hover:scale-105 group-hover:bg-legacy-red group-hover:text-white">
                      <Icon size={17} />
                    </div>
                  </div>

                  <h3 className="display text-lg sm:text-xl font-bold leading-snug text-[#181818] [html.dark_&]:text-white group-hover:text-legacy-red [html.dark_&]:group-hover:text-white transition-colors">
                    {diff.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4A4844] [html.dark_&]:text-slate-300">
                    {diff.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
