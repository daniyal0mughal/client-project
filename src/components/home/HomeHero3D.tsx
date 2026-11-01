"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Building2, Play, Volume2, VolumeX } from "lucide-react";
import { company } from "@/data/company";

// Curated high-resolution daylight architectural videos
const HERO_VIDEOS = [
  {
    id: "london-commercial-towers",
    title: "Commercial & Business Towers",
    location: "City of London & Mayfair",
    url: "https://assets.mixkit.co/videos/4170/4170-720.mp4",
    poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90"
  },
  {
    id: "london-skyline-daylight",
    title: "London Skyline & Riverfront",
    location: "Central London Landmark",
    url: "https://assets.mixkit.co/videos/4457/4457-720.mp4",
    poster: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2000&q=90"
  },
  {
    id: "mayfair-heritage-architecture",
    title: "Prime Classical Architecture",
    location: "Mayfair & West End",
    url: "https://assets.mixkit.co/videos/4352/4352-720.mp4",
    poster: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=2000&q=90"
  },
  {
    id: "luxury-coastal-villa",
    title: "Prime Modern Real Estate",
    location: "International Portfolio",
    url: "https://assets.mixkit.co/videos/27543/27543-720.mp4",
    poster: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90"
  }
];

export function HomeHero3D() {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse physics for interactive 3D perspective
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-10deg", "10deg"]);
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

  // Play active video when index changes
  useEffect(() => {
    const vid = videoRefs.current[activeVideoIndex];
    if (vid) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [activeVideoIndex]);

  const handleVideoEnded = () => {
    setActiveVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const currentVideo = HERO_VIDEOS[activeVideoIndex];

  return (
    <section className="relative min-h-[95vh] lg:min-h-screen w-full overflow-hidden bg-[#F7F6F2] pt-28 pb-16 lg:pt-36 lg:pb-24 select-none">
      
      {/* 1. Cinematic Architectural Video Background (LIGHT THEME) */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        {HERO_VIDEOS.map((vid, idx) => (
          <div
            key={vid.id}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              idx === activeVideoIndex ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
          >
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              autoPlay={idx === activeVideoIndex}
              muted
              loop={false}
              playsInline
              preload="auto"
              poster={vid.poster}
              onEnded={handleVideoEnded}
              className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[1.03] saturate-[0.95]"
            >
              <source src={vid.url} type="video/mp4" />
            </video>
          </div>
        ))}

        {/* Luminous Light Luxury Scrim & Vignette */}
        {/* Soft left-to-right ivory mist to ensure flawless charcoal typography contrast */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(247,246,242,0.96) 0%, rgba(247,246,242,0.90) 38%, rgba(247,246,242,0.65) 65%, rgba(247,246,242,0.40) 100%)"
          }}
        />
        {/* Soft vertical fade top and bottom */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(247,246,242,0.6) 0%, transparent 18%, transparent 80%, rgba(247,246,242,1) 100%)"
          }}
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column: Editorial Headline & Value Narrative */}
          <div className="lg:col-span-7">
            {/* Top Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E8E5DF] bg-white/90 px-3.5 py-1.5 backdrop-blur-md shadow-[0_2px_8px_rgba(23,23,23,0.03)] mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#781F32]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#781F32]">
                EST. 2015 · MAYFAIR, LONDON
              </span>
              <span className="h-2.5 w-px bg-[#E8E5DF]" />
              <span className="font-mono text-[10px] font-medium tracking-wider text-[#777777]">
                PRIVATE CAPITAL & PROPERTY
              </span>
            </motion.div>

            {/* Editorial Serif Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold tracking-tight text-[#171717] leading-[1.08] drop-shadow-sm"
            >
              Your Global Partner in Real Estate & Finance.
            </motion.h1>

            {/* Company Slogan & Editorial Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A4844] font-medium"
            >
              {company.slogan}
            </motion.p>

            {/* Pillar Badges & Trust Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[#E8E5DF] text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#B69A70]" />
                <span className="text-[#171717] font-bold">{company.brandPillars}</span>
              </div>
              <div className="hidden sm:block h-3 w-px bg-[#E8E5DF]" />
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#555555]">
                <span>London HQ</span> · <span>10 Global Hubs</span> · <span>£350M+ Completed</span>
              </div>
            </motion.div>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#781F32] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(120,31,50,0.25)] transition-all duration-300 hover:bg-[#601726] hover:shadow-[0_12px_28px_rgba(120,31,50,0.35)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Speak with an Adviser</span>
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href="#divisions"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#E8E5DF] bg-white/95 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#171717] backdrop-blur-md shadow-[0_4px_12px_rgba(23,23,23,0.04)] transition-all duration-300 hover:border-[#B69A70] hover:bg-white hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Specialist Divisions</span>
                <ArrowDown size={13} className="text-[#B69A70] transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Interactive Cinematic Reel Switcher Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E8E5DF] bg-white/80 p-1.5 backdrop-blur-md shadow-sm"
            >
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#781F32] px-2.5 py-1">
                Cinematic Reel:
              </span>
              {HERO_VIDEOS.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold transition-all duration-300 ${
                    idx === activeVideoIndex
                      ? "bg-[#781F32] text-white shadow-sm"
                      : "text-[#555555] hover:text-[#171717] hover:bg-white"
                  }`}
                >
                  0{idx + 1} {vid.title.split(" ")[0]}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Layered 3D Architectural Showcase Monument */}
          <div className="lg:col-span-5">
            <div
              style={{ perspective: 1200 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d"
                }}
                className="relative cursor-pointer rounded-3xl border border-[#E8E5DF] bg-white p-4 sm:p-5 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.12),0_0_0_1px_rgba(232,229,223,0.6)] backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_32px_70px_-15px_rgba(120,31,50,0.18),0_0_0_1px_rgba(182,154,112,0.4)]"
              >
                {/* 3D Dynamic Specular Glare */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    background: useTransform(
                      [glareX, glareY],
                      ([gx, gy]) =>
                        `radial-gradient(circle 320px at ${gx} ${gy}, rgba(255,255,255,0.45), transparent 70%)`
                    )
                  }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Architectural Prime Visual Container */}
                <div
                  style={{ transform: "translateZ(30px)" }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#ECE7DE]"
                >
                  <Image
                    src={currentVideo.poster}
                    alt={`${currentVideo.title} - ${currentVideo.location}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                  />

                  {/* Elegant Architectural Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-black/20 to-black/15" />

                  {/* Top Floating Badge */}
                  <div
                    style={{ transform: "translateZ(45px)" }}
                    className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3.5 py-1.5 backdrop-blur-md text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70] animate-pulse" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest">
                      {currentVideo.location}
                    </span>
                  </div>

                  {/* Bottom Overlay: Institutional Credentials Card */}
                  <div
                    style={{ transform: "translateZ(50px)" }}
                    className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-white/25 bg-white/95 p-4.5 backdrop-blur-md shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#781F32]">
                        {currentVideo.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#777777]">London W1J 6BD</span>
                    </div>

                    <p className="mt-1.5 font-display text-lg font-semibold text-[#171717]">
                      {company.legalName}
                    </p>

                    <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[#E8E5DF] pt-3 text-center">
                      <div>
                        <p className="font-display text-sm font-bold text-[#171717]">£350M+</p>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#777777]">Completed</p>
                      </div>
                      <div className="border-x border-[#E8E5DF]">
                        <p className="font-display text-sm font-bold text-[#781F32]">10</p>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#777777]">Global Hubs</p>
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-[#B69A70]">2015</p>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#777777]">Established</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Accent Corner Badge */}
                <div
                  style={{ transform: "translateZ(65px)" }}
                  className="absolute -bottom-3 -right-3 hidden sm:flex items-center gap-2 rounded-2xl border border-[#E8E5DF] bg-[#F7F6F2] px-4 py-2.5 shadow-xl"
                >
                  <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#781F32] text-white">
                    <Building2 size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#171717]">Mayfair Headquarters</p>
                    <p className="font-mono text-[9px] text-[#777777]">Berkeley Square House</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
