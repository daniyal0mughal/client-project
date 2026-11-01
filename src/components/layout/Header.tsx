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

  const isLight = theme === "light";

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
            style={{ opacity: open ? 1 : backdropOpacity }}
            className={cn(
              "pointer-events-none absolute inset-0 -z-10 rounded-full backdrop-blur-xl transition-all duration-300",
              isLight
                ? "border border-[#E8E5DF] bg-[#F7F6F2]/95 shadow-[0_10px_30px_rgba(23,23,23,0.05)]"
                : "border border-white/15 bg-black/85 shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(120,31,50,0.15)]"
            )}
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
            className={cn(
              "hidden items-center gap-0.5 xl:gap-1 rounded-full p-1 backdrop-blur-md lg:flex shrink border transition-colors",
              isLight
                ? "border-[#E8E5DF] bg-white/70"
                : "border-white/[0.08] bg-white/[0.03]"
            )}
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
                      ? isLight ? "text-[#781F32]" : "text-white"
                      : isLight ? "text-[#555555] hover:text-[#171717]" : "text-white/70 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className={cn(
                        "absolute inset-0 rounded-full border transition-all",
                        isLight
                          ? "border-[#781F32]/25 bg-[#781F32]/10 shadow-[0_0_8px_rgba(120,31,50,0.1)]"
                          : "border-legacy-red/40 bg-legacy-red/20 shadow-[0_0_10px_rgba(225,18,45,0.25)]"
                      )}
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
              className={cn(
                "min-h-7.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap",
                isLight
                  ? "!border-[#E8E5DF] !bg-none !bg-white !text-[#171717] shadow-[0_2px_8px_rgba(23,23,23,0.04)] hover:!border-[#B69A70] hover:!bg-[#F7F6F2]"
                  : ""
              )}
            >
              APPOINTMENT <CalendarCheck size={11} className={isLight ? "text-[#B69A70]" : ""} />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              className={cn(
                "min-h-7.5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shadow-md",
                isLight
                  ? "!bg-[#781F32] !border-[#781F32] !text-white hover:!bg-[#601726]"
                  : ""
              )}
            >
              ENQUIRE <ArrowUpRight size={11} />
            </ButtonLink>
          </div>

          {/* Mobile Menu Toggle Button in Nav Bar */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              suppressHydrationWarning
              className={cn(
                "focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-200 active:scale-95",
                isLight
                  ? "bg-white text-[#171717] border-[#E8E5DF] shadow-sm hover:bg-[#F7F6F2]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              )}
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? (
                <X size={16} className={isLight ? "text-[#171717]" : "text-white"} />
              ) : (
                <Menu size={16} className={isLight ? "text-[#171717]" : "text-white"} />
              )}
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
              className={cn(
                "fixed inset-0 z-40 backdrop-blur-sm lg:hidden",
                isLight ? "bg-black/30" : "bg-black/65"
              )}
              aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={cn(
                "fixed inset-x-3 top-14 sm:top-16 z-50 max-w-md mx-auto rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-2xl lg:hidden overflow-y-auto max-h-[calc(100vh-4.5rem)] border",
                isLight
                  ? "bg-[#F7F6F2]/98 border-[#E8E5DF] shadow-[0_20px_50px_rgba(23,23,23,0.12)] text-[#171717]"
                  : "bg-black/95 border-white/20 text-white"
              )}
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
                        isLight
                          ? isActive
                            ? "bg-[#781F32]/10 text-[#781F32]"
                            : "text-[#555555] hover:bg-white/80 hover:text-[#171717]"
                          : isActive
                            ? "bg-legacy-red/20 text-white"
                            : "text-white/80 hover:bg-white/5"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                      {isActive && <Sparkles size={13} className={isLight ? "text-[#781F32]" : "text-legacy-red"} />}
                    </Link>
                  );
                })}

                <div className={cn("mt-2.5 grid gap-2 border-t pt-3", isLight ? "border-[#E8E5DF]" : "border-white/10")}>
                  <ButtonLink
                    href="/appointment"
                    variant="secondary"
                    className={cn(
                      "w-full justify-center text-[11px] font-bold uppercase",
                      isLight
                        ? "!border-[#E8E5DF] !bg-none !bg-white !text-[#171717] shadow-sm hover:!bg-[#F7F6F2]"
                        : ""
                    )}
                    onClick={() => setOpen(false)}
                  >
                    Book Appointment <CalendarCheck size={13} className={isLight ? "text-[#B69A70]" : ""} />
                  </ButtonLink>
                  <ButtonLink
                    href="/contact"
                    className={cn(
                      "w-full justify-center text-[11px] font-bold uppercase shadow-md",
                      isLight
                        ? "!bg-[#781F32] !border-[#781F32] !text-white hover:!bg-[#601726]"
                        : ""
                    )}
                    onClick={() => setOpen(false)}
                  >
                    Enquire With Adviser <ArrowUpRight size={13} />
                  </ButtonLink>
                </div>

                {/* Direct Mayfair Concierge Contacts in Mobile Drawer */}
                <div className={cn("mt-3 pt-3 border-t flex items-center justify-between text-[10px]", isLight ? "border-[#E8E5DF] text-[#777777]" : "border-white/10 text-white/50")}>
                  <a
                    href="tel:+447930472993"
                    className={cn("flex items-center gap-1.5 transition-colors", isLight ? "hover:text-[#781F32]" : "hover:text-white")}
                  >
                    <Phone size={11} className={isLight ? "text-[#781F32]" : "text-legacy-red"} />
                    <span>+44 7930 472993</span>
                  </a>
                  <a
                    href="mailto:Info@bsqcap.com"
                    className={cn("flex items-center gap-1.5 transition-colors", isLight ? "hover:text-[#781F32]" : "hover:text-white")}
                  >
                    <Mail size={11} className={isLight ? "text-[#781F32]" : "text-legacy-red"} />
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
