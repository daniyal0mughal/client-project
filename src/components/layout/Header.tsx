"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Mail, Menu, Phone, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { useTheme } from "@/components/theme/ThemeContext";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Financial Services", href: "/loans" },
  { label: "Property", href: "/property" },
  { label: "Asset Management", href: "/construction" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { theme } = useTheme();
  const { scrollY } = useScroll();
  
  // The backdrop fades in smoothly on scroll
  const backdropOpacity = useTransform(scrollY, [15, 80], [0, 1]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 p-2 sm:p-2.5 transition-all duration-300" suppressHydrationWarning>
        <nav
          suppressHydrationWarning
          className="relative isolate mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-3 sm:px-4 py-1.5 sm:py-2"
        >
          {/* Backdrop pill: compact & refined */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: backdropOpacity }}
            className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/15 bg-black/85 shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(225,18,45,0.08)] backdrop-blur-xl [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-[#F7F5F2]/95 [html.light_&]:shadow-[0_10px_30px_rgba(24,24,24,0.04),0_0_15px_rgba(225,18,45,0.04)]"
          />

          {/* Brand Logo with BSQ Emblem */}
          <Link
            href="/"
            className="focus-ring group flex items-center shrink-0"
            onClick={() => setOpen(false)}
            suppressHydrationWarning
          >
            <BSQLogo variant="horizontal" theme={theme} size="sm" priority />
          </Link>

          {/* Desktop Navigation with Animated Active Pill */}
          <div
            className="hidden items-center gap-0.5 xl:gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md lg:flex shrink [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-[#ECE7DE]/75"
            suppressHydrationWarning
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  suppressHydrationWarning
                  className={cn(
                    "focus-ring relative rounded-full px-2.5 xl:px-3 py-1 text-[11px] xl:text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap",
                    isActive
                      ? "text-white [html.light_&]:text-[#181818]"
                      : "text-white/70 hover:text-white [html.light_&]:text-[#4A4844] [html.light_&]:hover:text-[#181818]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full border border-legacy-red/40 bg-legacy-red/20 shadow-[0_0_10px_rgba(225,18,45,0.25)] [html.light_&]:border-legacy-red/30 [html.light_&]:bg-legacy-red/10 [html.light_&]:shadow-[0_0_6px_rgba(225,18,45,0.1)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Action CTA Buttons */}
          <div className="hidden items-center gap-2 shrink-0 lg:flex" suppressHydrationWarning>
            <ButtonLink
              href="/appointment"
              variant="secondary"
              className="min-h-7.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-none [html.light_&]:bg-[#ECE7DE] [html.light_&]:text-[#181818] [html.light_&]:shadow-[0_4px_12px_rgba(24,24,24,0.08)] [html.light_&]:hover:bg-[#E4DFD4]"
            >
              APPOINTMENT <CalendarCheck size={11} />
            </ButtonLink>
            <ButtonLink
              href="/loan-application"
              className="min-h-7.5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shadow-[0_0_12px_rgba(225,18,45,0.35)]"
            >
              GET FUNDED <ArrowUpRight size={11} />
            </ButtonLink>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              suppressHydrationWarning
              className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-white [html.light_&]:text-[#181818] [html.light_&]:shadow-sm active:scale-95 transition-transform"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer / Overlay with Animated Backdrop */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed inset-x-3 top-14 sm:top-16 z-50 max-w-md mx-auto rounded-2xl border border-white/20 bg-black/95 [html.light_&]:bg-[#FAF8F5]/98 [html.light_&]:border-[#E4DFD4] p-4 sm:p-5 shadow-2xl backdrop-blur-2xl lg:hidden overflow-y-auto max-h-[calc(100vh-4.5rem)]"
            >
              <div className="grid gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "focus-ring flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-colors",
                        isActive
                          ? "bg-legacy-red/20 text-white [html.light_&]:bg-legacy-red/10 [html.light_&]:text-[#181818]"
                          : "text-white/80 hover:bg-white/5 [html.light_&]:text-[#4A4844] [html.light_&]:hover:bg-[#ECE7DE]/60 [html.light_&]:hover:text-[#181818]"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                      {isActive && <Sparkles size={13} className="text-legacy-red" />}
                    </Link>
                  );
                })}

                <div className="mt-2.5 grid gap-2 border-t border-white/10 [html.light_&]:border-[#E4DFD4] pt-3">
                  <ButtonLink
                    href="/appointment"
                    variant="secondary"
                    className="w-full justify-center text-[11px] font-bold uppercase [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-none [html.light_&]:bg-[#ECE7DE] [html.light_&]:text-[#181818] [html.light_&]:shadow-[0_4px_12px_rgba(24,24,24,0.08)] [html.light_&]:hover:bg-[#E4DFD4]"
                    onClick={() => setOpen(false)}
                  >
                    Book Appointment <CalendarCheck size={13} />
                  </ButtonLink>
                  <ButtonLink
                    href="/loan-application"
                    className="w-full justify-center text-[11px] font-bold uppercase shadow-[0_0_12px_rgba(225,18,45,0.35)]"
                    onClick={() => setOpen(false)}
                  >
                    Get Funded <ArrowUpRight size={13} />
                  </ButtonLink>
                </div>

                {/* Direct Mayfair Concierge Contacts in Mobile Drawer */}
                <div className="mt-3 pt-3 border-t border-white/10 [html.light_&]:border-[#E4DFD4] flex items-center justify-between text-[10px] text-white/50 [html.light_&]:text-[#666460]">
                  <a
                    href="tel:+447930472993"
                    className="flex items-center gap-1.5 hover:text-white [html.light_&]:hover:text-black transition-colors"
                  >
                    <Phone size={11} className="text-legacy-red" />
                    <span>+44 7930 472993</span>
                  </a>
                  <a
                    href="mailto:Info@bsqcap.com"
                    className="flex items-center gap-1.5 hover:text-white [html.light_&]:hover:text-black transition-colors"
                  >
                    <Mail size={11} className="text-legacy-red" />
                    <span>Mayfair HQ</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
