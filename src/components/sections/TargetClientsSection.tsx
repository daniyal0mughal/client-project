"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { targetClients } from "@/data/company";

export function TargetClientsSection() {
  return (
    <section className="relative py-24 select-none overflow-hidden border-t border-white/10 [html.light_&]:border-[#E4DFD4]">
      {/* Background Architectural Imagery - Vividly visible across the entire section */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85"
          alt="Prime architectural estate interior"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center opacity-85 [html.light_&]:opacity-75 transition-opacity duration-500"
        />
        {/* Soft atmospheric scrim: preserves image visibility while ensuring high readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/75 [html.light_&]:from-[#FAF8F5]/85 [html.light_&]:via-[#FAF8F5]/65 [html.light_&]:to-[#FAF8F5]/80" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FAF8F5] to-transparent [html.dark_&]:from-black pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF8F5] to-transparent [html.dark_&]:from-black pointer-events-none" />
      </div>

      <div className="container relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Authoritative Editorial Statement & Bespoke Advisory Prompt */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl p-6 sm:p-7 border border-white/10 bg-black/60 [html.light_&]:bg-white/85 [html.light_&]:border-[#E4DFD4] backdrop-blur-md shadow-lg">
              <p className="eyebrow mb-2">Who We Serve</p>
              <h2 className="display text-2xl sm:text-3xl text-white [html.light_&]:text-[#181818] font-bold leading-tight tracking-tight">
                Tailored solutions for discerning property capital.
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-200 [html.light_&]:text-[#555d6b]">
                From private family offices and high-net-worth individuals to institutional developers, we engineer capital structures and source prime assets tailored precisely to your mandate.
              </p>
            </div>

            {/* Bespoke Advisory Direct Box */}
            <div className="mt-5 rounded-2xl border border-white/15 bg-black/75 [html.light_&]:bg-white/90 [html.light_&]:border-[#E4DFD4] p-6 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2 text-legacy-red text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles size={14} />
                <span>Bespoke Advisory</span>
              </div>
              <h3 className="display text-lg text-white [html.light_&]:text-[#181818] font-semibold">
                Complex or multi-jurisdictional scenario?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 [html.light_&]:text-[#555d6b]">
                Speak directly with an advisory partner in Mayfair. We structure non-standard liquidity, overseas buyer borrowing, and prime acquisitions with complete discretion.
              </p>
              <div className="mt-5">
                <ButtonLink href="/contact" className="w-full justify-center text-xs font-bold uppercase py-2">
                  Speak with an Advisory Partner <ArrowRight size={13} className="ml-1" />
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Investor Roster with Frosted Glass Panels */}
          <div className="lg:col-span-7 space-y-4">
            {targetClients.map((client, idx) => {
              return (
                <div
                  key={client.title}
                  className="group rounded-2xl border border-white/10 bg-black/60 [html.light_&]:bg-white/85 [html.light_&]:border-[#E4DFD4] [html.light_&]:shadow-sm p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:border-legacy-red/40 [html.light_&]:hover:bg-white/95 hover:-translate-y-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-legacy-red">
                        0{idx + 1}
                      </span>
                      <h3 className="display text-lg sm:text-xl text-white [html.light_&]:text-[#181818] font-bold group-hover:text-legacy-red transition-colors">
                        {client.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-[#FAF8F5] px-3 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider text-white/70 [html.light_&]:text-[#4A4844]">
                      {client.badge}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-200 [html.light_&]:text-[#555d6b] max-w-2xl">
                    {client.description}
                  </p>

                  {/* Capabilities Tags */}
                  {client.capabilities && (
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {client.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-white px-2.5 py-1 text-[11px] text-slate-300 [html.light_&]:text-[#4A4844]"
                        >
                          <span className="h-1 w-1 rounded-full bg-legacy-red/80" />
                          <span>{cap}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
