"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";

// Single complete luxury home interior walkthrough tour video
const HERO_INTERIOR_VIDEO = {
  id: "luxury-estate-interior-tour",
  title: "Grand Estate Living Room (Interior)",
  location: "Mayfair Prime Residential Portfolio",
  url: "https://assets.mixkit.co/videos/39177/39177-720.mp4",
  poster: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90"
};

export function HomeHero3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play single interior video immediately on mount
  useEffect(() => {
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay fallback for strict browser settings
        });
      }
    }
  }, []);

  // Scroll dynamics across the hero section (no empty space, seamless transition to next section)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Camera movement effect: as user scrolls, the camera zooms and glides forward through the luxury home interior
  const videoScale = useTransform(smoothProgress, [0, 1], [1, 1.16]);
  const videoY = useTransform(smoothProgress, [0, 1], ["0px", "-45px"]);

  // Headline parallax shift and soft fade on scroll
  const textY = useTransform(smoothProgress, [0, 1], ["0px", "-75px"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#F7F6F2] select-none"
    >
      {/* 1. Full-Bleed Single Cinematic Home Interior Video Background with Scroll Camera Movement */}
      <motion.div
        style={{
          scale: videoScale,
          y: videoY
        }}
        className="absolute inset-0 h-full w-full overflow-hidden"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_INTERIOR_VIDEO.poster}
          className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[1.02] contrast-[0.98]"
        >
          <source src={HERO_INTERIOR_VIDEO.url} type="video/mp4" />
        </video>

        {/* Luminous Luxury Daylight Overlay: crystal-clear visibility for the home interior and grand chandelier */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.44) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.28) 100%), radial-gradient(ellipse 95% 85% at 50% 50%, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.38) 100%)"
          }}
        />
      </motion.div>

      {/* 2. Headline & Content Layer Centered Over Interior Video */}
      <motion.div
        style={{
          y: textY,
          opacity: textOpacity
        }}
        className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center select-none pointer-events-none"
      >
        {/* Subtle Institutional Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 backdrop-blur-md text-white shadow-lg mb-6 pointer-events-auto"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70] animate-pulse" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#B69A70]">
            EST. 2015 · MAYFAIR, LONDON
          </span>
          <span className="h-2.5 w-px bg-white/20" />
          <span className="font-mono text-[10px] font-medium tracking-wider text-white/90">
            PRIVATE CAPITAL & REAL ESTATE
          </span>
        </motion.div>

        {/* Grand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] text-white max-w-5xl tracking-tight leading-[1.08] font-bold drop-shadow-[0_4px_28px_rgba(0,0,0,0.9)]"
          style={{
            letterSpacing: "-0.03em"
          }}
        >
          Your Global Partner in Real Estate & Finance.
        </motion.h1>

        {/* Supporting Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-medium drop-shadow-md"
        >
          {company.slogan}
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#781F32] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_25px_rgba(120,31,50,0.45)] transition-all duration-300 hover:bg-[#91253c] hover:shadow-[0_12px_32px_rgba(120,31,50,0.6)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Speak with an Adviser</span>
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href="#divisions"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/30 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:border-white hover:bg-black/50 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore Divisions</span>
            <ArrowDown size={13} className="text-[#B69A70] transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </motion.div>

      {/* 3. Bottom Scroll Cue */}
      <div className="absolute bottom-8 inset-x-0 mx-auto w-fit z-30 flex flex-col items-center gap-2.5 text-white/80 pointer-events-none">
        <span className="text-[10px] tracking-[0.3em] uppercase font-mono text-white/70">
          Scroll to explore
        </span>
        <div className="h-6 w-px bg-gradient-to-b from-white/90 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
