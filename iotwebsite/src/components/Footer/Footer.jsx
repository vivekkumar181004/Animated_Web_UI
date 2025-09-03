import React, { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";
import { MdCall, MdMessage } from "react-icons/md";
import footerLogo from "../../assets/step_logo.png";

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Features",
    link: "/#blog",
  },
  {
    title: "Technology",
    link: "/#blog",
  },
];
const Footer = () => {
  return (
    <div className="bg-sky-300 bg-opacity-50 ">
      <section className="container">
        <div className=" grid md:grid-cols-3 py-5">
          {/* company Details */}
          <div className=" py-8 px-4 ">
            <h1 className="sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-3">
              <img src={footerLogo} alt="Logo" className="max-w-[50px]" />
              STEP X SENSE
            </h1>
            <p className="">
              Experience AI-driven fall prevention that enhances safety and well-being for the elderly people.{" "}
            </p>
            <br />
            <div className="flex items-center gap-3">
              <FaLocationArrow />
              <p>malout, Punjab</p>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <FaMobileAlt />
              <p>+91 123456789</p>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <MdMessage />
              <p>quanthinkers@gmail.com</p>
            </div>
            {/* <div className="flex items-center gap-3 mt-3">
              <MdCall />
              <p>+91 123456789</p>
            </div> */}

            {/* Social Handle */}
            <div className="flex items-center gap-3 mt-6">
              <a href="#">
                <FaInstagram className="text-3xl" />
              </a>
              <a href="#">
                <FaFacebook className="text-3xl" />
              </a>
              <a href="#">
                <FaLinkedin className="text-3xl" />
              </a>
            </div>
          </div>
          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10 ">
            <div className="">
              <div className="py-8 px-4 ">
                <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
                  Important Links
                </h1>
                <ul className={`flex flex-col gap-3`}>
                  {FooterLinks.map((link) => (
                    <li className="cursor-pointer hover:translate-x-1 duration-300 hover:text-gray-300 space-x-1 text-primary">
                      <span>&#11162;</span>
                      <span>{link.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="">
              <div className="py-8 px-4 ">
                <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
                  Quick Links
                </h1>
                <ul className="flex flex-col gap-3">
                  <li className="cursor-pointer hover:translate-x-1 duration-300 hover:text-gray-300 space-x-1 text-primary">
                    <span>&#11162;</span>
                    <span>About</span>
                  </li>
                  <li className="cursor-pointer hover:translate-x-1 duration-300 hover:text-gray-300 space-x-1 text-primary">
                    <span>&#11162;</span>
                    <span>Technology</span>
                  </li>
                  <li className="cursor-pointer hover:translate-x-1 duration-300 hover:text-gray-300 space-x-1 text-primary">
                    <span>&#11162;</span>
                    <span>Services</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="">
              <div className="py-8 px-4 ">
                <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
                 Contact Location
                </h1>
                <div>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.2600836029433!2d74.49545607501655!3d30.201123511131236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3917112d96df784d%3A0xddb995e1250d51d0!2sMalout%20Institute%20of%20Management%20and%20Information%20Technology!5e0!3m2!1sen!2sin!4v1727955863398!5m2!1sen!2sin"
                    width={200}
                    height={200}
                    // style={{ border: 0 }}
                    className="border-2 border-slate-700"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-center py-10 border-t-2 border-gray-400/50">
            @copyright 2024 All rights reserved || stepXsense
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
