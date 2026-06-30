import React from 'react'
import { FaGithub, FaLinkedin, FaInstagram, } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiSend, FiArrowUp } from "react-icons/fi";
import Logo from "../../assets/AR.png"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from 'react-router-dom'; 

gsap.registerPlugin(ScrollTrigger);



const Footer = () => {

const location = useLocation();
  useGSAP(() => {

  gsap.utils.toArray(".footer-item").forEach((item,index) => {
  gsap.fromTo(item, 
    {x: 40, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.7,
      delay: index * 0.1,  // stagger effect
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play none none reset",
      },
    }
);
})

// bottom animation 
gsap.fromTo(".bottom-text",
  {y:50 , opacity: 0},
  
{
  y:0,
  opacity:1,
  duration:0.6,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".bottom-text",
    start: "top 90%",
    toggleActions: "play none none reset",
  }
}
);




  }, [location.pathname])


  

















return (
  <>
  <footer className="py-16 px-5 md:px-10">

    <div className="max-w-[1400px] mx-auto border border-amber-500/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.12)]">

      {/* Top */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 p-8 md:p-12 ">

        {/* Logo */}
        <div className='footer-item'>
          <img src={Logo} alt="" className='w-20 h-20' />

          <p className=" text-zinc-400 leading-7">
            Building modern, responsive and
            user-friendly web applications.
          </p>

          <div className="flex gap-4 mt-6">

            <a
              href="#"
              className="text-2xl hover:text-amber-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="text-2xl hover:text-amber-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="text-2xl hover:text-amber-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="text-2xl hover:text-amber-500 transition"
            >
              <MdEmail />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div className='footer-item'>
          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-zinc-400 ">

            <li><a href="#home" className=' hover:text-amber-500 transition' >Home</a></li>
            <li><a href="#about" className=' hover:text-amber-500 transition'>About</a></li>
            <li><a href="#skills" className=' hover:text-amber-500 transition'>Skills</a></li>
            <li><a href="#projects" className=' hover:text-amber-500 transition'>Projects</a></li>
            <li><a href="#contact" className=' hover:text-amber-500 transition'>Contact</a></li>

          </ul>
        </div>

        {/* Services */}
        <div className='footer-item'>
          <h3 className="text-xl font-semibold mb-5">
            Services
          </h3>

          <ul className="space-y-3 text-zinc-400">

            <li className=' hover:text-amber-500 transition'>Web Development</li>
            <li className=' hover:text-amber-500 transition'>Frontend Development</li>
            <li className=' hover:text-amber-500 transition'>Responsive Design</li>
            <li className=' hover:text-amber-500 transition'>UI Development</li>

          </ul>
        </div>

        {/* Newsletter */}
        <div className='footer-item'>

          <h3 className="text-xl font-semibold mb-5">
            Newsletter
          </h3>

          <p className="text-zinc-400 mb-5">
            Subscribe to get updates about my work.
          </p>

          <div className="flex overflow-hidden rounded-xl border border-zinc-800 focus:border-amber-500
    focus:shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:border-amber-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-500 ">

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent px-4 py-3 outline-none"
            />

            <button className="bg-amber-500 text-black px-4">
              <FiSend />
            </button>

          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className=" bottom-text border-t border-zinc-800 px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-zinc-500 md:text-center">
          © 2026 Anas Rayeen. All Rights Reserved.
        </p>

        <button
          onClick={() => window.scrollTo({
            top: 0,
            behavior: "smooth"
          })}
          className="w-12 h-12 rounded-xl border border-zinc-700 flex items-center justify-center hover:border-amber-500 hover:text-amber-500 transition"
        >
          <FiArrowUp />
        </button>

      </div>

    </div>

  </footer>
  </>
);
};



export default Footer
