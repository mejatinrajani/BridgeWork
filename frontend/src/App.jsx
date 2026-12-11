import React from "react";
import Hero from "./components/Hero";
import EcosystemOrbit from "./components/EcosystemOrbit";
import ServiceShowcase from "./components/ServiceShowcase";
import HowWeShip from "./components/HowWeShip";
import Testimonials from "./components/Testimonials";
import FaqSection from "./components/FaqSection";
import ProjectConfigurator from "./components/ProjectConfigurator";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen bg-[#FFF9F6] text-stone-900 antialiased selection:bg-[#FF5A36] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <main>
        <Hero />
        <EcosystemOrbit />
        <ServiceShowcase />
        <HowWeShip />
        <Testimonials />
        <FaqSection />
        <ProjectConfigurator />
      </main>
      <Footer />
    </div>
  );
}