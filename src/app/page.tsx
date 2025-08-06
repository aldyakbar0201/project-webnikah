import About from "./components/about";
import Customers from "./components/customers";
import Features from "./components/features";
import Footer from "./components/footers";
import Hero from "./components/hero";
import Services from "./components/service";
import Stats from "./components/stats";


export default function Home() {
  return (
    <section>
      <Hero/>
      <About/>
      <Customers/>
      <Features/>
      <Stats/>
      <Services/>
      <Footer/>
    </section>
  );
}