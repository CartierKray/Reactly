import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Ventures } from "@/components/Ventures";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="inhoud">
        <Hero />
        <About />
        <Expertise />
        <Ventures />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
