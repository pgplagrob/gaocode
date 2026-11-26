import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WhatIDo from "@/components/WhatIDo";
import SelectedWork from "@/components/SelectedWork";
import About from "@/components/About";
import Skills from "@/components/Skills";
import HowIWork from "@/components/HowIWork";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <WhatIDo />
        <SelectedWork />
        <About />
        <Skills />
        <HowIWork />
        <Contact />
      </main>
    </>
  );
}
