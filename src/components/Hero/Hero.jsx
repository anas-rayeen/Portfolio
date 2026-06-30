import React from 'react';
import MeImage from '../../assets/me.jpeg'
import { MdOutlineArrowOutward } from "react-icons/md";
import { Link } from 'react-router-dom';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";








const Hero = () => {

  

  useGSAP(() => {
  gsap.from(".hero-text", {
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.7)",
    stagger: 0.2,
  });

  gsap.from(".hero-image", {
    scale:0.3,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
});

  gsap.from(".hero-btn", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.4,
    stagger: 0.2,
  });
});

  
  return (
    <section className=" hero-section min-h-screen flex items-center justify-center mt-15 md:mt-20">

      <div className="max-w-[1400px] mx-auto px-10 grid md:grid-cols-2 gap-20">

        <div className='hero-text'>
            <h2 className="text-3xl mb-3">
            Hey! I'm 😎
          </h2>

          <h1 className="hero-text text-5xl md:text-7xl font-bold">

            <span className="block md:inline text-white mb-2">
              ANAS
            </span>

            <span className="block md:inline text-amber-500 md:ml-4 ">
              RAYEEN
            </span>

          </h1>

          <p className="hero-text text-zinc-400 mt-5 text-lg">
            I build modern,responsive and
            high-performance <br /><span className='text-amber-500'>web Applications</span>
          </p>


           <div className='flex gap-10'>
          <Link to="/contact" className=" hero-btn mt-8 bg-amber-500 text-black px-8 py-3 rounded-xl font-semibold">
            Hire Me
          </Link>
          <Link to="/projects" className=' hero-btn flex justify-center items-center mt-8 bg-zinc-900 border-2 border-amber-500 text-white px-5 py-3 rounded-xl font-semibold'>
            View Projects <span className='text-amber-500 text-xl ml-2'><MdOutlineArrowOutward /></span>
          </Link>
          </div>

        </div>

        <div className="flex justify-center">

          <div className="relative hero-image">

        <div className="absolute inset-0 bg-amber-500/30 blur-3xl rounded-full"></div>
<div className="absolute -inset-8 bg-amber-400/20 blur-[120px] rounded-full"></div>

            <img
              src={MeImage}
              alt="MeImage"
              className="relative w-[305px] h-[350px] rounded-full object-cover"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;