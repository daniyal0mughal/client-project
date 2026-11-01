"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";

export function HomeContactCTA() {
  return (
    <section className="relative overflow-hidden bg-[#171717] py-24 sm:py-32 text-white select-none">
      {/* Background Architectural Photographic Ambience */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85"
          alt="Prime architectural estate and luxury property grounds"
          fill
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.25] saturate-[0.8]"
        />
        {/* Soft Burgundy and Charcoal Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/85 to-[#171717]/90" />
      </div>

      {/* Subtle Burgundy & Champagne Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#781F32]/30 blur-[120px] z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[500px] h-[250px] rounded-full bg-[#B69A70]/15 blur-[100px] z-10"
      />

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#B69A70] block mb-4">
            Direct Mayfair Advisory
          </span>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-white tracking-tight leading-[1.12]">
            Connect with our Mayfair advisory team.
          </h2>

          <p className="mt-6 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {company.slogan}
          </p>

          {/* Action CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#781F32] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_25px_rgba(120,31,50,0.4)] transition-all duration-300 hover:bg-[#91253c] hover:shadow-[0_12px_32px_rgba(120,31,50,0.55)] hover:-translate-y-0.5"
            >
              <span>Speak with an Adviser</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/appointment"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#B69A70] hover:bg-white/10 hover:-translate-y-0.5"
            >
              <span>Book Appointment</span>
              <CalendarCheck size={14} className="text-[#B69A70]" />
            </Link>
          </div>

          {/* Direct Address & Contact Bar */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-400">
            <div className="flex items-center justify-center gap-2.5">
              <MapPin size={14} className="text-[#B69A70] shrink-0" />
              <span className="font-mono text-[11px] text-slate-300">
                Berkeley Square House, London W1J 6BD
              </span>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <Phone size={14} className="text-[#B69A70] shrink-0" />
              <a
                href={`tel:${company.phone}`}
                className="font-mono text-[11px] text-slate-300 hover:text-white transition-colors"
              >
                {company.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <Mail size={14} className="text-[#B69A70] shrink-0" />
              <a
                href={`mailto:${company.email}`}
                className="font-mono text-[11px] text-slate-300 hover:text-white transition-colors"
              >
                {company.email}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
