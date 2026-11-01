"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Building2 } from "lucide-react";
import { company } from "@/data/company";

// Single complete luxury architectural tower video
const HERO_TOWER_VIDEO = {
  id: "london-commercial-towers",
  title: "Commercial & Business Towers",
  location: "City of London & Mayfair",
  url: "https://assets.mixkit.co/videos/4170/4170-720.mp4",
  poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=95"
};

export function HomeHero3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play single video immediately on mount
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

  // Scroll dynamics across the expanded sticky viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001
  });

  // Cinematic scroll tour effect: camera zooms and pans upward into the architectural tower
  const videoScale = useTransform(smoothProgress, [0, 1], [1, 1.22]);
  const videoY = useTransform(smoothProgress, [0, 1], ["0%", "-7%"]);

  // Overlay transparency lightens as user scrolls to give 100% full clarity to the tower tour
  const overlayOpacity = useTransform(smoothProgress, [0, 0.65], [1, 0.35]);

  // Headline parallax shift and soft fade as user scrolls into the tower tour
  const textY = useTransform(smoothProgress, [0, 0.55], ["0px", "-95px"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.42], [1, 0]);

  // Architectural tour indicator that gently reveals during the mid-scroll tour
  const tourBadgeOpacity = useTransform(smoothProgress, [0.22, 0.42, 0.82, 0.98], [0, 1, 1, 0]);
  const tourBadgeY = useTransform(smoothProgress, [0.22, 0.42], ["20px", "0px"]);

  // Scroll to explore prompt fades out immediately when scrolling starts
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[185vh] w-full bg-[#F7F6F2] select-none"
    >
      {/* Sticky Fullscreen Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* 1. Single Complete Cinematic Video Background with Upward Tower Scroll Tour */}
        <motion.div
          style={{
            scale: videoScale,
            y: videoY
          }}
          className="absolute inset-0 h-full w-full overflow-hidden origin-bottom"
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_TOWER_VIDEO.poster}
            className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[1.03] contrast-[0.98]"
          >
            <source src={HERO_TOWER_VIDEO.url} type="video/mp4" />
          </video>

          {/* Lighter, Luminous Luxury Daylight Overlay (Lightens dynamically during the tour) */}
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.30) 100%), radial-gradient(ellipse 95% 85% at 50% 50%, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.38) 100%)"
              }}
            />
          </motion.div>
        </motion.div>

        {/* 2. Headline & Content Layer Centered Over Video */}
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

        {/* 3. Floating Architectural Tour Pill (Unveils during mid-scroll) */}
        <motion.div
          style={{
            opacity: tourBadgeOpacity,
            y: tourBadgeY
          }}
          className="absolute bottom-10 inset-x-0 mx-auto w-fit z-30 flex items-center gap-3 rounded-full border border-white/30 bg-black/50 px-5 py-2.5 backdrop-blur-md shadow-2xl text-white pointer-events-none"
        >
          <div className="grid h-5 w-5 place-items-center rounded-full bg-[#781F32] text-white">
            <Building2 size={11} />
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-white/95">
            Prime Real Estate & Corporate Towers · Architectural Perspective
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70] animate-pulse" />
        </motion.div>

        {/* 4. Initial Scroll Cue (Fades out when user starts scrolling) */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-8 inset-x-0 mx-auto w-fit z-30 flex flex-col items-center gap-2.5 text-white/80 pointer-events-none"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-mono text-white/70">
            Scroll to explore
          </span>
          <div className="h-6 w-px bg-gradient-to-b from-white/90 to-transparent animate-pulse" />
        </motion.div>

      </div>
    </section>
  );
}
