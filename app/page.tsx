import Hero from "@/components/Hero";
import Signature from "@/components/Signature";
import ScrollFx from "@/components/ScrollFx";
import ChatWidget from "@/components/ChatWidget";
import {
  LimeMarquee,
  PhotoStrip,
  Split,
  Stats,
  Projects,
  TechMarquee,
  Timeline,
  Writing,
  Faq,
  Contact,
} from "@/components/Sections";

export default function Home() {
  return (
    <main id="root" className="overflow-x-hidden">
      <Hero />
      <LimeMarquee />
      <Signature />
      <PhotoStrip />
      <Split />
      <Stats />
      <Projects />
      <TechMarquee />
      <Timeline />
      <Writing />
      <Faq />
      <Contact />
      <ScrollFx />
      <ChatWidget />
    </main>
  );
}
