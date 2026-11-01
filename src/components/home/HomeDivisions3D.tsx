"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Building2, Landmark, ShieldCheck } from "lucide-react";
import { divisions } from "@/data/company";

// Tailored real architectural imagery for each division
const DIVISION_IMAGES: Record<string, string> = {
  "Financial Services": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
  "Property Transactions": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
  "Asset & Portfolio Management": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85"
};

function Division3DCard({
  division,
  index
}: {
  division: (typeof divisions)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = division.icon;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 22 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-7deg", "7deg"]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const imageUrl = DIVISION_IMAGES[division.name] || division.image;

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white transition-all duration-500 hover:border-[#B69A70] hover:shadow-[0_24px_50px_-15px_rgba(120,31,50,0.14),0_0_0_1px_rgba(182,154,112,0.35)]"
      >
        {/* Dynamic Specular Sheen on Hover */}
        <motion.div
          aria-hidden="true"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle 300px at ${gx} ${gy}, rgba(255,255,255,0.45), transparent 70%)`
            )
          }}
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Cinematic Architectural Image Frame */}
        <div className="relative aspect-[16/11] overflow-hidden bg-[#ECE7DE]">
          <Image
            src={imageUrl}
            alt={`${division.name} architecture and institutional assets`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 420px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          {/* Subtle Contrast Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

          {/* Monospace Division Index & Micro-Badge */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3 py-1 backdrop-blur-md text-white">
            <span className="font-mono text-[10px] font-bold text-[#B69A70]">
              0{index + 1}
            </span>
            <span className="h-2 w-px bg-white/30" />
            <span className="font-mono text-[9px] font-medium tracking-wider uppercase">
              {division.badge}
            </span>
          </div>
        </div>

        {/* Editorial Text Content */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#781F32]">
                Division 0{index + 1}
              </span>
              <div className="grid h-8 w-8 place-items-center rounded-lg border border-[#E8E5DF] bg-[#F7F6F2] text-[#781F32] transition-colors duration-300 group-hover:border-[#781F32] group-hover:bg-[#781F32] group-hover:text-white">
                <Icon size={15} />
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171717] tracking-tight transition-colors duration-300 group-hover:text-[#781F32]">
              {division.name}
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#555555]">
              {division.summary}
            </p>
          </div>

          {/* Dedicated Page Link */}
          <div className="mt-8 pt-5 border-t border-[#E8E5DF] flex items-center justify-between">
            <Link
              href={division.href}
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition-colors group-hover:text-[#781F32]"
            >
              <span>Explore Dedicated Division</span>
              <ArrowUpRight size={13} className="text-[#B69A70] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function HomeDivisions3D() {
  return (
    <section id="divisions" className="relative overflow-hidden bg-[#F7F6F2] py-24 sm:py-32">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#781F32] block mb-3">
            Core Business Pillars
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#171717] tracking-tight leading-[1.12]">
            Three integrated divisions, one institutional standard.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#555555] max-w-2xl mx-auto leading-relaxed">
            Finance, property sourcing, and lifecycle asset management orchestrated under a unified Mayfair advisory model.
          </p>
          <div className="mt-6 mx-auto h-1 w-12 bg-[#B69A70]" />
        </div>

        {/* 3 Interactive Cards Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division, index) => (
            <Division3DCard key={division.name} division={division} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
