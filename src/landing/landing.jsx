import React from "react";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import Hero from "./components/hero";
import Different from "./components/different";
import Features from "./components/features";
import About from "./components/about";
import Results from "./components/results";
import Tools from "./components/tools";
import Join from "./components/join";
import Pricing from "./components/pricing";

const Landing = () => {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <Different />
        <Features />
        <About />
        <Results />
        <Pricing />
        <Tools />
        <Join />
        <Footer />
      </main>
    </>
  );
};

export default Landing;
