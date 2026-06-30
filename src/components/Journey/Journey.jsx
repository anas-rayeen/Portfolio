import React from 'react'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const Journey = () => {

  useGSAP(() => {

        // heading animation 
        gsap.from(".journey-heading", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".journey-heading",
                start: "top 80%",
                toggleActions: "play none none reset"
            },
        });

         // heading line 
        gsap.from(".journey-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".journey-line",
                start: "top 80%",
                toggleActions: "play none none reset"
            }
        });

        // mobile version animation
       gsap.utils.toArray(".journey-mobile-item").forEach((item, index) => {
            gsap.fromTo(item,
                {
                    x: index % 2 === 0 ? -60 : 60,
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        toggleActions: "play none none reset",
                    },
                }
            );
        });

        // mobile dot 
        gsap.utils.toArray(".journey-mobile-dot").forEach((dot) => {
            gsap.fromTo(dot,
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    ease: "back.out(2)",
                    scrollTrigger: {
                        trigger: dot,
                        start: "top 85%",
                        toggleActions: "play none none reset",
                    },
                }
            );
        });

        // desktop version 
        gsap.utils.toArray(".journey-desktop-item").forEach((item, index) => {
            gsap.fromTo(item,
                { y: -60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    delay: index * 0.15,  // stagger manually
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: ".journey-desktop-grid",
                        start: "top 85%",
                        toggleActions: "play none none reset",
                    },
                }
            );
        });

          });










  return (
    <section className="py-24 px-5 md:px-10">
  <div className="max-w-[1400px] mx-auto  border border-amber-500/30 rounded-3xl p-8 md:p-12 bg-[#111111]/40 backdrop-blur-md shadow-[0_0_50px_rgba(245,158,11,0.12)]">

<div className='journey-heading'>
    <p className="text-amber-500 font-bold text-2xl mb-2">
      My Journey
    </p>

    <h2 className="text-4xl md:text-5xl font-bold mb-2">
      Education
    </h2>
    </div>
    <div className="journey-line w-24 h-1 bg-amber-500 rounded-full mb-18"></div>

    {/* Mobile Version  */}
    
    <div className="md:hidden relative mt-12">

  {/* Line */}
  <div className="absolute left-1/2 top-0 h-full w-[2px] bg-amber-500 -translate-x-1/2"></div>

  {journey.map((item, index) => (
    <div
      key={item.year}
      className={` journey-mobile-item relative flex items-center mb-14 ${
        index % 2 === 0 ? "justify-start" : "justify-end"
      }`}
    >
      {/* Dot */}
      <div className="journey-mobile-dot absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-black border-4 border-amber-500 rounded-full z-10"></div>

      {/* Content */}
      <div
        className={`w-[42%] ${
          index % 2 === 0 ? "text-right pr-5" : "text-left pl-5"
        }`}
      >
        <h3 className="text-amber-500 font-bold text-xl">
          {item.year}
        </h3>

        <h4 className="font-semibold text-white">
          {item.title}
        </h4>

        <p className="text-zinc-400 text-sm">
          {item.description}
        </p>
      </div>
    </div>
  ))}
</div>

    {/* Desktop Version  */}

    {/* Timeline */}
    <div className="hidden lg:block relative ">

      {/* Line */}
      <div className="absolute top-3 left-0 w-full h-[2px] bg-amber-500"></div>

      <div className="journey-desktop-grid grid grid-cols-5 relative z-10">

        {journey.map((item) => (
          <div
            key={item.year}
            className="journey-desktop-item flex flex-col items-center text-center"
          >

            {/* Circle */}
            <div className="w-7 h-7 rounded-full border-4 border-amber-500 bg-black mb-6"></div>

            <h3 className="text-amber-500 text-2xl font-bold">
              {item.year}
            </h3>

            <h4 className="font-semibold text-xl mt-2">
              {item.title}
            </h4>

            <p className="text-zinc-400 mt-2 max-w-[180px]">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </div>

  </div>
</section>
  )
}

export default Journey

const journey = [
  {
    year: "2021",
    title: "Completed 12th",
    description: "Successfully completed Higher Secondary Education."
  },
  {
    year: "2022",
    title: "Started BCA",
    description: "Began Bachelor of Computer Applications journey."
  },
  {
    year: "2024",
    title: "Started Web Development",
    description: "Learned HTML, CSS, JavaScript and modern web fundamentals."
  },
  {
    year: "2025",
    title: "React & Tailwind CSS",
    description: "Built responsive and modern frontend projects using React and Tailwind."
  },
  {
    year: "2026",
    title: "Backend & MERN Development",
    description: "Learning Node.js, Express.js, MongoDB and building full-stack projects."
  }
];
