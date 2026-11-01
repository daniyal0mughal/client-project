"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";

// Curated daylight luxury property & architectural videos from previous commit
const HERO_VIDEOS = [
  {
    id: "exterior-modern-villa",
    label: "Modern Coastal Villa (Daylight Exterior)",
    location: "Prime International Real Estate",
    url: "https://assets.mixkit.co/videos/27543/27543-720.mp4",
    poster: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85"
  },
  {
    id: "exterior-sunlit-estate",
    label: "Sunlit Grand Villa & Private Grounds",
    location: "Prime Residential Estates",
    url: "https://assets.mixkit.co/videos/47286/47286-720.mp4",
    poster: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2000&q=85"
  },
  {
    id: "london-commercial-towers",
    label: "Commercial & Business Towers",
    location: "City of London & Mayfair",
    url: "https://assets.mixkit.co/videos/4170/4170-720.mp4",
    poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90"
  },
  {
    id: "exterior-manor-drone",
    label: "Prime Architectural Manor Estate",
    location: "High-Value Capital Assets",
    url: "https://assets.mixkit.co/videos/8603/8603-720.mp4",
    poster: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
  },
  {
    id: "exterior-heritage-residences",
    label: "European Prime Heritage Residences",
    location: "Mayfair & West End",
    url: "https://assets.mixkit.co/videos/4352/4352-720.mp4",
    poster: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=2000&q=85"
  }
];

export function HomeHero3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Random starting video or first
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * HERO_VIDEOS.length);
    setActiveVideoIndex(randomIndex);
  }, []);

  // When activeVideoIndex changes, play from start
  useEffect(() => {
    const currentVideo = videoRefs.current[activeVideoIndex];
    if (currentVideo) {
      currentVideo.currentTime = 0;
      const playPromise = currentVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [activeVideoIndex]);

  const handleVideoEnded = () => {
    setActiveVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  // Smooth scroll dynamics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Background video subtle cinematic scale on scroll
  const videoScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);

  // Headline parallax shift and soft fade on scroll
  const textY = useTransform(smoothProgress, [0, 1], ["0px", "-70px"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#F7F6F2] select-none"
    >
      {/* 1. Full-Bleed Cinematic Video Background (Clean & Clear) */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 h-full w-full overflow-hidden"
      >
        {HERO_VIDEOS.map((vid, idx) => (
          <div
            key={vid.id}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              idx === activeVideoIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              autoPlay={idx === activeVideoIndex}
              muted
              playsInline
              preload="auto"
              poster={vid.poster}
              onEnded={handleVideoEnded}
              className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[1.02] contrast-[0.98]"
            >
              <source src={vid.url} type="video/mp4" />
            </video>
          </div>
        ))}

        {/* Lighter, Luminous Luxury Daylight Overlay (Clear & Transparent like previous commit) */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.28) 100%), radial-gradient(ellipse 95% 85% at 50% 50%, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.38) 100%)"
          }}
        />
      </motion.div>

      {/* 2. Headline & Content Layer Centered Over Full Video */}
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

        {/* Grand Headline: Exactly As Requested */}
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

        {/* 3. Bottom Interactive Video Switcher & Scroll Cue */}
        <div className="absolute bottom-8 flex flex-col items-center gap-3 text-white/80 pointer-events-auto">
          {/* Interactive Video Switcher Dots */}
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A70] pr-1">
              Reel:
            </span>
            {HERO_VIDEOS.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeVideoIndex
                    ? "w-7 bg-[#781F32] shadow-[0_0_10px_#781F32]"
                    : "w-2 bg-white/40 hover:bg-white/80"
                }`}
                title={vid.label}
                aria-label={`Switch to: ${vid.label}`}
              />
            ))}
          </div>

          <span className="text-[10px] tracking-[0.3em] uppercase font-mono text-white/70">
            Scroll to explore
          </span>
          <div className="h-6 w-px bg-gradient-to-b from-white/90 to-transparent animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
