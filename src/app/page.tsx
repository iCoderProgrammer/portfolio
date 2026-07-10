import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Highlights } from "@/components/sections/Highlights";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Certifications } from "@/components/sections/Certifications";
import { TechStack } from "@/components/sections/TechStack";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <About />
      <Skills />
      <Experience />
      <Highlights />
      <Projects />
      <Services />
      <Certifications />
      <Contact />
    </>
  );
}