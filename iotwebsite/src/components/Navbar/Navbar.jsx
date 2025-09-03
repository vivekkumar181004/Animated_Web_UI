import React from "react";
import Step_Logo from "../../assets/step_logo.png";
import { FaCaretDown } from "react-icons/fa";
import { Link } from "react-router-dom";

const DropdownLinks = [
  {
    name: "Technology",
    link: "/#",
  },
  {
    name: "About",
    link: "/#",
  },
  {
    name: "Features",
    link: "/#",
  },
];

const Navbar = () => {


  return (
    <>
      <nav
        data-aos="fade-down"
        className="fixed top-0 right-0 w-full z-50 bg-black/10 backdrop-blur-sm py-4 sm:py-0"
      >
        <div className="container">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4 text-blue-400 font-bold text-2xl">
              <img src={Step_Logo} alt="" className="w-10" />
              <span>STEP <span className=" font-serif">X</span> SENSE</span>
            </div>
            <div className="text-white hidden sm:block">
              <ul className="flex items-center gap-6 text-xl py-4 ">
                <li className=" hover:text-blue-400">
                  <Link to="/">Home</Link>
                </li>
                {/* Simple Dropdown and Links */}
                <li className="group relative cursor-pointer  hover:text-blue-400">
                  <a
                    href="#"
                    className="flex items-center gap-[2px]"
                  >
                    Quick Links{" "}
                    <span>
                      <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
                    </span>
                  </a>
                  <div className="absolute -left-4 z-[9999] hidden w-[150px] rounded-md bg-white p-2 text-black group-hover:block  ">
                    <ul className="space-y-2">
                      {DropdownLinks.map((data) => (
                        <li key={data.name}>
                          <a
                            className="inline-block w-full rounded-md p-2  hover:text-blue-700 hover:bg-primary/20"
                            href={data.link}
                          >
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="li-contact hover:text-blue-400">
                  <Link to="/ContactUs">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <button className=" text-white border-2 border-white px-3 py-1 bg-blue-950 rounded-md">
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
