import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero.jsx";
import HeroCard from "./components/HeroCard/HeroCard.jsx";
import BgVideo from "./assets/earth-bg.mp4";
import BgVideo1 from "./assets/hero111.mp4";
import wave from "./assets/wave Gif.gif";
import Rapidscat from "./components/Mission1/Mission1.jsx";
import Satelite from "./components/Mission2/Mission2.jsx";
import Footer5 from "./components/Footer/Footer.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import Features3 from "./components/Mission3/Mission3.jsx";
import Testimonial from "./components/Testimonials/Testimonials.jsx";
import Importance from "./components/Importance/Importance.jsx";
// import ContactUs from "./components/Contact/Contact.jsx";

const Home = () => {
  React.useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-in-out",
    });
  });
  return (
    <div className="overflow-x-hidden">
      <div className="h-[700px] relative">
        <video
          autoPlay
          loop
          muted
          className="fixed right-0 top-0 h-[700px] w-full object-cover z-[-1]"
        >
          <source src={BgVideo1} type="video/mp4" />
        </video>
        <Navbar />
        <Hero />
      </div>
      <HeroCard />
      <Rapidscat />
      <Satelite />
      <Features3/>
      <Importance/>
      <Testimonial/>
      {/* <ContactUs/> */}
      <Footer5 />
    </div>
  );
};

export default Home;