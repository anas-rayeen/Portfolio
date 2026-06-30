import React from 'react'
import Grocery from "../../assets/grocify.jpeg";
import Crispers from "../../assets/crispers.jpeg";
import Ecommerce from "../../assets/Ecommerce1.jpeg";
import GitHub from "../../assets/github.png"
import Amazon from "../../assets/amazon.jpeg";
import Foodie from "../../assets/Foodie.jpeg";
import Pokemon from "../../assets/pokemon.jpeg";
import Portfolio from "../../assets/portfolio.jpeg";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const ProjectsNav = () => {


    useGSAP(() => {

        // heading animation 
        gsap.from(".projectNav-heading", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
        });

        // heading line 
        gsap.from(".projectNav-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.out",
        });

        // project-cards 

        // gsap.utils.toArray(".projectNav-card").forEach((card, index) => {

        //     const isInView = index < 3; //  3 viewport mein hain

        //     if (isInView) {
        //         // page load pe animate
        //         gsap.fromTo(card,
        //             {
        //                 y: 50,
        //                 opacity: 0
        //             },
        //             {
        //                 y: 0,
        //                 opacity: 1,
        //                 duration: 0.7,
        //                 delay: index * 0.2,
        //                 ease: "back.out(1.7)",
        //             }
        //         );
        //     } else {
        //         // scroll pe animate — scrollTrigger ke saath
        //         gsap.fromTo(card,
        //             {
        //                 x: index % 2 === 0 ? -80 : 80,
        //                 opacity: 0
        //             },
        //             {
        //                 x: 0,
        //                 opacity: 1,
        //                 duration: 0.2,
        //                 ease: "power3.out",
        //                 scrollTrigger: {
        //                     trigger: card,
        //                     start: "top 80%",
        //                     toggleActions: "play none none reset",
        //                 },
        //             }
        //         );
        //     }
        // });

         gsap.utils.toArray(".projectNav-card").forEach((card, index) => {

        const isInView = index < 3;

        if (isInView) {
            gsap.fromTo(card,
                { 
                    y: 80, 
                    opacity: 0,
                    filter: "blur(8px)"   // 👈 blur add kiya
                },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.9,          // 👈 lamba duration
                    // delay: index * 0.25,
                    ease: "power2.out",
                }
            );
        } else {
            gsap.fromTo(card,
                { 
                    y: 80, 
                    opacity: 0,
                    filter: "blur(8px)"
                },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        toggleActions: "play none none reset",
                    },
                }
            );
        }
    });

});




    







    return (
        <section className="py-24 px-5 md:px-10">
            <div className="max-w-[1400px] mx-auto mt-20 border border-amber-500/30 rounded-3xl p-8 md:p-12 bg-[#111111]/40 backdrop-blur-md shadow-[0_0_50px_rgba(245,158,11,0.12)]">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">

                    <div className='projectNav-heading'>
                        <h2 className="text-4xl md:text-5xl font-bold mb-3">
                            My Projects
                        </h2>
                        <div className="projectNav-line w-24 h-1 bg-amber-500 rounded-full mb-12"></div>
                    </div>



                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {/* Card */}

                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className="projectNav-card bg-[#111111] border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.08)] active:scale-[0.98] hover:border-amber-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-500 hover:-translate-y-2"
                        >

                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-40 object-cover brightness-75 hover:scale-110 transition-all duration-500 "
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5">

                                <h3 className="text-2xl font-semibold mb-4">
                                    {project.title}
                                </h3>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-5">

                                    {project.tech.map((item) => (
                                        <span
                                            key={item}
                                            className="px-3 py-1 text-xs rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400"
                                        >
                                            {item}
                                        </span>
                                    ))}

                                </div>

                                {/* Buttons */}
                                <div className="flex gap-6">

                                    <a
                                        href={project.live}
                                        className="text-amber-500 hover:text-amber-400"
                                    >
                                        Live Demo
                                    </a>

                                    <div className='flex items-center gap-1'>
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white hover:text-amber-500"
                                        >
                                            GitHub
                                        </a>
                                        <img src={GitHub} alt="github" className='w-5 h-5' />
                                    </div>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    )
}

export default ProjectsNav;

const projects = [
    {
        title: "Grocery Website",
        image: Grocery,
        tech: ["React", "Tailwind Css", "Motion"],
        live: "#",
        github: "https://github.com/anas-rayeen/Grocery-",
    },

    {
        title: "Food delivery",
        image: Crispers,
        tech: ["HTML", "Css", "JavaScript"],
        live: "#",
        github: "https://github.com/anas-rayeen/food-delivery-app",
    },

    {
        title: "E-commerce",
        image: Ecommerce,
        tech: ["React", "Tailwind Css", "GSAP"],
        live: "#",
        github: "https://github.com/anas-rayeen/E-commerce",
    },
    {
        title: "Amazon clone",
        image: Amazon,
        tech: ["HTML", "CSS"],
        live: "#",
        github: "https://github.com/anas-rayeen",
    },
    {
        title: "Foodie Restaurent",
        image: Foodie,
        tech: ["HTML", "CSS"],
        live: "#",
        github: "https://github.com/anas-rayeen",
    },
    {
        title: "Pokemon Cards",
        image: Pokemon,
        tech: ["React", "CSS", "javascript"],
        live: "#",
        github: "https://github.com/anas-rayeen",
    },
    {
        title: "Portfolio",
        image: Portfolio,
        tech: ["React", "Tailwind", "GSAP"],
        live: "#",
        github: "https://github.com/anas-rayeen",
    },
];

