import React from "react";

import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Solutions from "./components/Solutions";
import Industries from "./components/Industries";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import TechStack from "./components/TechStack";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Header from "../../components/header";
import Footer from "../../components/footer";

const Home = () => {
  return (
    <div className="w-full overflow-hidden bg-white text-[#101828]">
        <Header />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Industries />
      <WhyChooseUs />
      <Process />
      <TechStack />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;