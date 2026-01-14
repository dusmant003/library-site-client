import { useEffect } from "react";
import AboutBanner from "./AboutBanner";
import MissionVision from "./MissionAndVission";
import WhatWeOffer from "./WhatWeOffer";
import WhyChooseUs from "./WhyChooseUs";
import AOS from "aos";
import "aos/dist/aos.css";


const WhoWeAre = () => {
      useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
    <AboutBanner/>
    <section className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Who We Are
        </h2>
        <p className="text-white/70 text-lg leading-relaxed">
          We are a modern digital library platform designed to make
          book discovery, issuing, and management simple, fast, and
          accessible for everyone.
        </p>
      </div>
    </section>
    <WhatWeOffer/>
    <WhyChooseUs/>
    <MissionVision/>
    </>
    
  );
};

export default WhoWeAre;
