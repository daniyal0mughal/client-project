import { HomeHero3D } from "@/components/home/HomeHero3D";
import { HomeCompanyIntro } from "@/components/home/HomeCompanyIntro";
import { HomeDivisions3D } from "@/components/home/HomeDivisions3D";
import { HomeDifferentiators } from "@/components/home/HomeDifferentiators";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#F7F6F2] text-[#171717]">
      {/* SECTION 2 — LUXURY 3D HERO */}
      <HomeHero3D />

      {/* SECTION 3 — COMPANY INTRODUCTION */}
      <HomeCompanyIntro />

      {/* SECTION 4 — THREE BUSINESS DIVISIONS */}
      <HomeDivisions3D />

      {/* SECTION 5 — THE BERKELEY SQUARE DIFFERENCE */}
      <HomeDifferentiators />

      {/* SECTION 6 — PREMIUM CONTACT CTA */}
      <HomeContactCTA />
    </main>
  );
}
