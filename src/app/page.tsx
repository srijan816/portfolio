import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { Projects } from "@/components/sections/projects";
import { Twin } from "@/components/sections/twin";
import { Timeline } from "@/components/sections/timeline";
import { Insights } from "@/components/sections/insights";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { SectionDivider } from "@/components/section-divider";

export default function Home() {
  return (
    <div className="relative z-10">
      <Nav />
      <main id="main">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Expertise />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Twin />
        <SectionDivider />
        <Timeline />
        <SectionDivider />
        <Insights />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
