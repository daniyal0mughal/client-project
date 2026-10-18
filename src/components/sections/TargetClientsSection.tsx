"use client";

import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { targetClients } from "@/data/company";

export function TargetClientsSection() {
  return (
    <section className="relative py-24 select-none overflow-hidden border-t border-white/10 [html.light_&]:border-[#E4DFD4]">
      {/* Background Architectural Imagery with Cinematic Theme Overlay */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85"
          alt="Prime architectural estate interior"
          fill
          priority={false}
          sizes="100vw"
          quality={85}
          className="object-cover object-center filter saturate-[0.8] scale-105"
        />
        {/* Dual-theme luxury ambient overlays for guaranteed text contrast */}
        <div className="absolute inset-0 bg-[#07070a]/90 [html.light_&]:bg-[#F7F5F2]/92 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a] via-[#07070a]/80 to-transparent [html.light_&]:from-[#F7F5F2] [html.light_&]:via-[#F7F5F2]/85 [html.light_&]:to-[#F7F5F2]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 [html.light_&]:from-[#F7F5F2]/50 [html.light_&]:via-transparent [html.light_&]:to-[#F7F5F2]/80" />
      </div>

      <div className="container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Authoritative Editorial Statement & Bespoke Advisory Prompt */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="eyebrow mb-3">Who We Serve</p>
            <h2 className="display text-3xl sm:text-4xl text-white [html.light_&]:text-[#181818] font-bold leading-tight tracking-tight">
              Tailored solutions for discerning property capital.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 [html.light_&]:text-[#555d6b]">
              From private family offices and high-net-worth individuals to institutional developers, we engineer capital structures and source prime assets tailored precisely to your mandate.
            </p>

            {/* Bespoke Advisory Direct Box */}
            <div className="mt-8 rounded-2xl border border-white/15 bg-[#0d0d12]/80 backdrop-blur-xl [html.light_&]:bg-white/90 [html.light_&]:border-[#E4DFD4] p-6 shadow-xl [html.light_&]:shadow-[0_12px_30px_rgba(24,24,24,0.04)]">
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

          {/* Right Column: Editorial Investor Roster (No repetitive cards) */}
          <div className="lg:col-span-7 divide-y divide-white/10 [html.light_&]:divide-[#E4DFD4] border-y border-white/10 [html.light_&]:border-[#E4DFD4]">
            {targetClients.map((client, idx) => {
              const Icon = client.icon;
              return (
                <div
                  key={client.title}
                  className="group py-6 sm:py-7 transition-colors duration-300 hover:bg-white/[0.02] [html.light_&]:hover:bg-white/60 px-3 sm:px-4 rounded-xl -mx-3 sm:-mx-4"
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

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 [html.light_&]:text-[#555d6b] max-w-2xl">
                    {client.description}
                  </p>

                  {/* Capabilities Tags */}
                  {client.capabilities && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {client.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-white px-2.5 py-1 text-[11px] text-slate-300 [html.light_&]:text-[#4A4844]"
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
