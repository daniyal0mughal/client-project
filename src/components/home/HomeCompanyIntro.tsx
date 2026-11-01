"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Globe2, Landmark, MapPin, ShieldCheck } from "lucide-react";
import { company, stats } from "@/data/company";

export function HomeCompanyIntro() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32 border-y border-[#E8E5DF]">
      {/* Background Architectural Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-[#B69A70]/5 blur-3xl -z-10"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Asymmetrical Editorial Header + Large Architectural Photography Showcase */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          
          {/* Left Text & Institutional Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#781F32] block">
              Institutional Heritage & Advisory
            </span>
            
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#171717] leading-[1.14] tracking-tight">
              Practical, tailored solutions that simplify complex transactions.
            </h2>
            
            <div className="h-1 w-12 bg-[#B69A70]" />

            <p className="font-serif italic text-xl sm:text-2xl text-[#171717] font-normal leading-relaxed pt-2">
              &ldquo;Successful property investment is built on trust, expertise, and long-term partnerships.&rdquo;
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-[#555555]">
              {company.philosophy}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#777777]">
              {company.mission}
            </p>

            {/* Direct Governance Link */}
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#781F32] hover:underline"
              >
                <span>Learn More About Our Governance</span>
                <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Large Architectural Image Composition */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#ECE7DE] shadow-[0_20px_50px_-15px_rgba(23,23,23,0.1)]">
              <Image
                src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85"
                alt="Prime London corporate architecture and financial skyline"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              />

              {/* Elegant Light Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-black/15" />

              {/* Floating Architectural Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 backdrop-blur-md text-white">
                <MapPin size={12} className="text-[#B69A70]" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest">
                  Mayfair & City of London
                </span>
              </div>

              {/* Bottom Inset Architectural Credentials Card */}
              <div className="absolute inset-x-4 bottom-4 z-10 rounded-2xl border border-white/30 bg-white/95 p-5 sm:p-6 backdrop-blur-md shadow-lg text-[#171717]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#781F32]">
                    Mayfair Headquarters
                  </span>
                  <span className="font-mono text-[10px] text-[#777777]">London W1J 6BD</span>
                </div>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#171717]">
                  Berkeley Square House, London
                </p>
                <p className="mt-1 text-xs text-[#555555]">
                  Cross-border real estate acquisition & bespoke capital advisory.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Architectural Institutional Stat Pillars */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-t border-[#E8E5DF] pt-12 sm:pt-16">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="group relative flex flex-col justify-between border-l border-[#E8E5DF] pl-5 sm:pl-7 transition-all duration-300 hover:border-[#781F32]"
            >
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#B69A70]">
                  0{idx + 1} {"//"}
                </span>
                <p className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171717] tracking-tight transition-colors group-hover:text-[#781F32]">
                  {stat.value}
                </p>
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#777777]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width Secondary Architectural Perspective Banner */}
        <div className="mt-16 relative aspect-[21/9] sm:aspect-[24/8] w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#ECE7DE]">
          <Image
            src="https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=2000&q=90"
            alt="Mayfair London heritage stone architecture"
            fill
            sizes="100vw"
            className="object-cover object-center filter brightness-[1.02] contrast-[0.98]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/80 via-[#171717]/40 to-transparent" />
          
          <div className="absolute inset-y-0 left-6 sm:left-12 flex flex-col justify-center max-w-lg text-white">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#B69A70] mb-2">
              Cross-Border Footprint
            </span>
            <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold leading-tight">
              Seamless access to property opportunities across the UK, Europe, MENA, and the USA.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-mono">
              10 Global Hubs · London HQ · Established 2015
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
