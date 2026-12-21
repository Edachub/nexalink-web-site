import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Flow } from "@/components/Flow";
import { Modules } from "@/components/Modules";
import { Showcase } from "@/components/Showcase";
import { Updates } from "@/components/Updates";
import { Platform } from "@/components/Platform";
import { Brochure } from "@/components/Brochure";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ScrollProgress, SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Flow />
        <Modules />
        <Showcase />
        <Updates />
        <Platform />
        <Brochure />
        <About />
        <Contact />
      </main>
    </>
  );
}
