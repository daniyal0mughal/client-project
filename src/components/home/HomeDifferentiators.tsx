"use client";

import Image from "next/image";
import { ArrowUpRight, Building2, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { keyDifferentiators } from "@/data/company";

export function HomeDifferentiators() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32 border-y border-[#E8E5DF]">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#781F32] block mb-3">
            The Berkeley Square Difference
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#171717] tracking-tight leading-[1.12]">
            Why investors and property owners choose us.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#555555] max-w-xl mx-auto leading-relaxed">
            An institutional standard engineered around speed, absolute confidentiality, and end-to-end alignment across every real estate and capital transaction.
          </p>
          <div className="mt-6 mx-auto h-1 w-12 bg-[#B69A70]" />
        </div>

        {/* Asymmetrical Photographic & Differentiators Composition */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          
          {/* Left Column: Full-Height Prime Architectural Photography */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#ECE7DE] shadow-[0_20px_50px_-15px_rgba(23,23,23,0.12)]">
                <Image
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=85"
                  alt="Prime Mayfair London classic architectural residence"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                />

                {/* Subtle Contrast Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-black/20 to-transparent" />

                {/* Floating Top Pill */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 backdrop-blur-md text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70]" />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest">
                    Mayfair Quality & Standard
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-2xl border border-white/30 bg-white/95 p-5 sm:p-6 backdrop-blur-md shadow-lg text-[#171717]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#781F32]">
                    Bespoke Advisory
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold leading-snug">
                    Fast. Trusted. Bespoke.
                  </p>
                  <p className="mt-1 text-xs text-[#555555] leading-relaxed">
                    Combining market insight with disciplined capital structuring.
                  </p>
                </div>
              </div>

              {/* Trust Metric Banner */}
              <div className="rounded-2xl border border-[#E8E5DF] bg-[#F7F6F2] p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={16} className="text-[#781F32]" />
                  <span className="font-semibold text-[#171717]">FCA Regulated Partners</span>
                </div>
                <span className="font-mono text-[10px] text-[#777777]">100% Confidential</span>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Key Differentiators with Fine Divider Lines */}
          <div className="lg:col-span-7 border-t border-[#E8E5DF] divide-y divide-[#E8E5DF]">
            {keyDifferentiators.map((diff, index) => {
              const Icon = diff.icon;
              return (
                <div
                  key={diff.title}
                  className="group py-7 sm:py-8 transition-colors duration-300 hover:bg-[#F7F6F2]/50 px-2 sm:px-4 rounded-xl"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#B69A70] pt-1 shrink-0">
                      0{index + 1}
                    </span>
                    <div className="grid h-7 w-7 place-items-center rounded-md border border-[#E8E5DF] bg-white text-[#781F32] transition-colors group-hover:border-[#781F32] group-hover:bg-[#781F32] group-hover:text-white shrink-0 mt-0.5">
                      <Icon size={14} />
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#171717] transition-colors group-hover:text-[#781F32]">
                        {diff.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {diff.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
