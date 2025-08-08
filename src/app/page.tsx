'use client';

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Customers from "./components/customers";
import Features from "./components/features";
import Services from "./components/service";
import Footer from "./components/footers";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Navbar />
      
      <section id="hero">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="customers">
        <Customers />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="services">
        <Services />
      </section>

      <Footer />
    </main>
  );
}
