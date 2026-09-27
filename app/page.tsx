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
      <CursorTrail />
      <WhoamiEgg />
      <main>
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

