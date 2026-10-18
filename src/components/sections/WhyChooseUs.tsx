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
    <section className="relative py-24 select-none [html.light_&]:bg-[#ECE7DE]/50 overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="The Berkeley Square Difference"
          title="Why clients choose Berkeley Square."
          description="A full-service property partner, from sourcing and funding to day-to-day asset management."
        />

        {/* Institutional Pillar Band (Clean architectural columns, no repetitive cards) */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 [html.light_&]:divide-[#DDD8CE] border-y border-white/10 [html.light_&]:border-[#DDD8CE]">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.title}
                className="group p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:bg-white/[0.02] [html.light_&]:hover:bg-white/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-legacy-red tracking-widest">
                      0{index + 1}
                    </span>
                    <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 group-hover:border-legacy-red/40 group-hover:bg-legacy-red/10 group-hover:text-legacy-red [html.light_&]:border-[#DDD8CE] [html.light_&]:bg-white [html.light_&]:text-[#181818]">
                      <Icon size={15} />
                    </div>
                  </div>

                  <h3 className="display text-lg sm:text-xl text-white font-bold leading-snug group-hover:text-white [html.light_&]:text-[#181818]">
                    {diff.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 [html.light_&]:text-[#555d6b]">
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
