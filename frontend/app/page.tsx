import HomeHero from "@/components/organisms/HomeHero";
import HomeHowItWorks from "@/components/organisms/HomeHowItWorks";
import HomeRoomTypes from "@/components/organisms/HomeRoomTypes";
import HomeTrustStrip from "@/components/organisms/HomeTrustStrip";
import HomeFooter from "@/components/organisms/HomeFooter";

export const metadata = {
  title: "مرقد بني حماد | Beni Hammad Residence — M'Sila, Algeria",
  description:
    "Warm hospitality meets professional management at مرقد بني حماد in M'Sila, Algeria. Book your stay with our seamless guest registration system.",
  openGraph: {
    title: "مرقد بني حماد | Beni Hammad Residence",
    description:
      "Warm hospitality meets professional management in the heart of M'Sila, Algeria.",
    locale: "en_US",
    siteName: "Beni Hammad Residence",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeHowItWorks />
      <HomeRoomTypes />
      <HomeTrustStrip />
      <HomeFooter />
    </>
  );
}