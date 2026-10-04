"use client";
import PublicHeader from "@/components/organisms/PublicHeader";
import HomeHero from "@/components/organisms/HomeHero";
import HomeHowItWorks from "@/components/organisms/HomeHowItWorks";
import HomeRoomTypes from "@/components/organisms/HomeRoomTypes";
import HomeTrustStrip from "@/components/organisms/HomeTrustStrip";
import HomeFooter from "@/components/organisms/HomeFooter";

export default function HomePage() {
  return (
    <>
      <PublicHeader />
      <HomeHero />
      <HomeHowItWorks />
      <HomeRoomTypes />
      <HomeTrustStrip />
      <HomeFooter />
    </>
  );
}