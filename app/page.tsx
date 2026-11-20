import Image from "next/image";
import Hero from "@/components/hero/Hero";
import Arsenal from "@/components/sections/Arsenal";
import Capabilities from "@/components/sections/Capabilities";
import Loadout from "@/components/sections/Loadout";
import GithubActivity from "@/components/sections/GithubActivity";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import CursorTrail from "@/components/motion/CursorTrail";
import WhoamiEgg from "@/components/effects/WhoamiEgg";

export default function Home() {
  return (
    <>
      {/* ── Fixed wolf background — stays visible while scrolling ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {/* Wolf portrait — right-aligned, reduced opacity */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[60%]">
          <Image
            src="/vishal_defender_hero.png"
            alt=""
            fill
            priority
            unoptimized
            className="character-portrait"
            style={{ opacity: 0.18 }}
          />
        </div>
        {/* Left fade — seamless blend into dark bg */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #04060a 0%, rgba(4,6,10,0.85) 20%, rgba(4,6,10,0.4) 50%, rgba(4,6,10,0.15) 70%, transparent 90%)",
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "50%",
            background:
              "linear-gradient(to top, #04060a 0%, rgba(4,6,10,0.8) 40%, transparent 100%)",
          }}
        />
        {/* Top fade */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: "30%",
            background:
              "linear-gradient(to bottom, #04060a 0%, transparent 100%)",
          }}
        />
      </div>

      <CursorTrail />
      <WhoamiEgg />
      <main className="relative" style={{ zIndex: 1 }}>
        <Hero />
        <Arsenal />
        <Capabilities />
        <Loadout />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

