import React from "react";
import wave from "../../assets/wave Gif.gif";
import tech1 from "../../assets/ESP32.webp";
import tech2 from "../../assets/mpu9250.webp";
import tech3 from "../../assets/NEO-6M-GPS.webp";
import tech4 from "../../assets/LP103650.png";
import tech5 from "../../assets/TP4056.png";
import tech6 from "../../assets/MT3608.png";
import { FaReact } from "react-icons/fa";
import { FaShuttleSpace, FaSpaceAwesome } from "react-icons/fa6";

const ServiceData1 = [
  {
    title: "MPU9250",
    content: "300-1500km",
    description:
      "Additional orientation and direction data, which can be helpful for understanding the user's position relative to the Earth's magntic field.",
    // icon: <FaReact className="text-7xl" />,
    icon: tech2,
  },
  {
    title: "NEO-6M GPS",
    content: "500-1500km",
    description:
      "Real-time location data encapsulation latitude, longitude, altitude, and speed by satellitel communication for route mapping and navigation.",
      icon: tech3,
  },
  {
    title: "ESP32",
    content: "300-1500km",
    description:
      "High performance and low power consumption brain module capable of running intensive programs and control peripherials.",
      icon: tech1,
  },
];

const ServiceData2=[
  {
    title: "LP103650",
    content: "300-1500km",
    description:
      "Portable power source for electric devices. Mobile and remote operation with prolonged capacity.",
      icon: tech4,
  },
  {
    title: "TP4056",
    content: "300-1500km",
    description:
      "Protection against overcharging, over-discharging, and short-circuit by controlling Li-Po battery life span.",
      icon: tech5,
  },
  {
    title: "MT3608",
    content: "300-1500km",
    description:
      "A DC-DC convertor for Li-Po battery to maintain energy efficiency at high voltages.",
      icon: tech6,
  },
];

const HeroCard = () => {
  return (
    <>
      <section className="bg-primary">
        <div className="container">
          <div className="min-h-[400px]">
            <div>
              {/* <div className=" grid grid-cols-1 sm:grid-cols-3 my-[100] gap-6 relative ">
                <h1 className="text-white">Transform Elderly Care with Smart Fall Prevention Technology</h1>
              </div> */}
              <div className=" grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10 ">
                {ServiceData1.map((data, index) => {
                  return (
                    <div
                      data-aos="fade-up"
                      data-aos-delay={data.aosDelay}
                      className="min-h-[180px] flex flex-col justify-center items-center rounded-xl gap-2 bg-sky-900/60 backdrop-blur-sm  text-white text-center text-2xl py-8 px-3 w-full lg:w-[300px] mx-auto"
                    >
                      <img src={data.icon} alt="technology images" className="h-[150px] w-[200px]" />
                      <h1>{data.title}</h1>
                      {/* <p>{data.content}</p> */}
                      <p className="text-sm">{data.description}</p>
                    </div>
                  );
                })}
                {ServiceData2.map((data, index) => {
                  return (
                    <div
                      data-aos="fade-up"
                      data-aos-delay={data.aosDelay}
                      className="min-h-[180px] flex flex-col justify-center items-center rounded-xl gap-2 bg-sky-900/60 backdrop-blur-sm  text-white text-center text-2xl py-8 px-3 w-full lg:w-[300px] mx-auto"
                    >
                      <img src={data.icon} alt="technology images" className="h-[150px] w-[200px]" />
                      <h1>{data.title}</h1>
                      {/* <p>{data.content}</p> */}
                      <p className="text-sm">{data.description}</p>
                    </div>
                  );
                })}
              </div>
              <img
                src={wave}
                alt=""
                className="h-[200px] w-full  object-cover mix-blend-screen -translate-y-24 relative z-[0]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroCard;
