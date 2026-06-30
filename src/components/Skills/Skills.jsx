import React, { useRef } from 'react'
import HtmlLogo from "../../assets/htmlcsss.jpg";
import MotionLogo from "../../assets/motion.png";
import JsLogo from "../../assets/javascript.png";
import ReactLogo from "../../assets/react.jpg";
import TailwindLogo from "../../assets/tailwind.png";
import GitHubLogo from "../../assets/github.png";
import GsapLogo from "../../assets/gsap.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
const sectionRef = useRef(null);

useGSAP(() => {
     
    // heading animation 
 gsap.from(".skills-heading", {
       scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".skills-heading",
                start: "top 85%",
                toggleActions: "play none none reset"
        },
    });

// heading line 
gsap.from(".skills-line", {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".skills-line",
        start: "top 85%",
        toggleActions: "play none none reset"
    }
});

// skill card animation 



gsap.utils.toArray(".skill-card").forEach((card) => {
    gsap.fromTo(card,
        { x: 80, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: card,    
                start: "top 80%",
                toggleActions: "play none none reset",
            },
        }
    );
});

// desktop version animation

gsap.utils.toArray(".skill-icon-item").forEach((item) => {
    gsap.fromTo(item,
        { y: 80, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(3)",
            scrollTrigger: {
                trigger: item,
                start: "top 75%",
                toggleActions: "play none none reset",
            },
        }
    );
});
});








    return (
        <section ref={sectionRef} className="py-24 px-5 md:px-10 bordder-t">
            <div className="max-w-[1400px] mx-auto  border border-amber-500/30 rounded-3xl p-8 md:p-12 bg-[#111111]/40 backdrop-blur-md shadow-[0_0_50px_rgba(245,158,11,0.12)]">

                {/* Glow Effect  */}
                {/* <div className="absolute inset-0 bg-amber-500/10 blur-[120px] rounded-full"></div> */}
                {/* <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 bg-amber-500/10 blur-[120px] rounded-full"></div> */}

                <div className='skills-heading'>
                    <p className="text-amber-500 font-bold text-2xl mb-1">
                        Skills
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-2 md:mb-5">
                        My Technical Skills
                    </h2>
                </div>

                <div className="skills-line w-24 h-1 bg-amber-500 rounded-full mb-12"></div>

                {/* Mobile Version  */}
                <div className=" grid md:grid-cols-2 gap-6 lg:hidden">

                    {skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="skill-card bg-[#111111] border border-zinc-800 rounded-2xl p-6 hover:border-amber-500 transition-all duration-300">
                            <img
                                src={skill.image}
                                alt={skill.name}
                                className="h-12 w-12 object-contain mb-2"
                            />

                            <div className="flex justify-between mb-3">
                                <h3 className="font-semibold">{skill.name}</h3>
                                <span className="text-amber-500">
                                    {skill.percentage}%
                                </span>
                            </div>

                            <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-amber-500 rounded-full"
                                    style={{ width: `${skill.percentage}%` }}
                                />
                            </div>

                        </div>
                    ))}

                </div>

                {/* Desktop Version  */}

                <div className="hidden lg:grid lg:grid-cols-5 xl:grid-cols-7 gap-8 w-fit mx-auto">
                    {skills.map((skill) => (
                        <div
                            key={skill.name}
                            className=" skill-icon-item flex flex-col items-center"
                        >
                            <img
                                src={skill.image}
                                alt={skill.name}
                                className="h-14 w-14 object-contain mb-4"
                            />

                            <h3 className="text-center text-sm mb-4">
                                {skill.name}
                            </h3>

                            <div className="w-full h-1 bg-zinc-800 rounded-full">
                                <div
                                    className="h-full bg-amber-500"
                                    style={{ width: `${skill.percentage}%` }}
                                />
                            </div>

                            <span className="text-amber-500 text-sm mt-2">
                                {skill.percentage}%
                            </span>
                        </div>
                    ))}
                </div>


            </div>
        </section>

    )
}

export default Skills

const skills = [
    {
        name: "HTML & CSS",
        percentage: 90,
        image: HtmlLogo
    },
    {
        name: "JavaScript",
        percentage: 85,
        image: JsLogo
    },
    {
        name: "React JS",
        percentage: 85,
        image: ReactLogo
    },
    {
        name: "Tailwind CSS",
        percentage: 90,
        image: TailwindLogo

    },
    {
        name: "Framer Motion",
        percentage: 70,
        image: MotionLogo

    },
    {
        name: "GSAP",
        percentage: 65,
        image: GsapLogo

    },
    {
        name: "GitHub",
        percentage: 80,
        image: GitHubLogo
    }

];
