import React from 'react'
import Grocery from "../../assets/grocify.jpeg";
import Crispers from "../../assets/crispers.jpeg";
import Ecommerce from "../../assets/Ecommerce1.jpeg";
import GitHub from "../../assets/github.png"
import { Link } from 'react-router-dom';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const Projects = () => {

    useGSAP(() => {

        // heading animation 
        gsap.from(".project-heading", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".project-heading",
                start: "top 80%",
                toggleActions: "play none none reset"
            },
        });

        // heading line 
        gsap.from(".project-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".project-line",
                start: "top 80%",
                toggleActions: "play none none reset"
            }
        });

        // view project animation 
        gsap.from(".project-view", {
            scale: 0.4,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".project-view",
                start: "top 80%",
                toggleActions: "play none none reset"
            },
        });

        // project-cards 

        gsap.utils.toArray(".project-card").forEach((card, index) => {
            gsap.fromTo(card,
                {
                    x: index % 2 === 0 ? -80 : 80,  // 👈 even left se, odd right se
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.3,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        toggleActions: "play none none reset",
                    },
                }
            );
        });




    });







    return (
        <section className="py-24 px-5 md:px-10">
            <div className="max-w-[1400px] mx-auto  border border-amber-500/30 rounded-3xl p-8 md:p-12 bg-[#111111]/40 backdrop-blur-md shadow-[0_0_50px_rgba(245,158,11,0.12)]">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">

                    <div>
                        <div className='project-heading'>
                            <p className="text-amber-500 text-2xl font-bold">
                                My Work
                            </p>

                            <h2 className="text-4xl md:text-5xl font-bold">
                                Featured Projects
                            </h2>
                        </div>
                        <div className=" project-line mt-3 w-24 h-1 bg-amber-500 rounded-full mb-12"></div>
                    </div>


                    <Link to="/projects" className="project-view hidden md:block border border-amber-500 text-amber-500 px-6 py-3 rounded-xl hover:bg-amber-500 hover:text-black transition-all">
                        View All Projects
                    </Link>

                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {/* Card */}

                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className="project-card bg-[#111111] border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.08)] active:scale-[0.98] hover:border-amber-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-500 hover:-translate-y-2"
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

export default Projects;

const projects = [
    {
        title: "Grocery Website",
        image: Grocery,
        tech: ["React", "Tailwind Css", "Motion"],
        live: "#",
        github: "#",
    },

    {
        title: "Food delivery",
        image: Crispers,
        tech: ["HTML", "Css", "JavaScript"],
        live: "#",
        github: "#",
    },

    {
        title: "E-commerce",
        image: Ecommerce,
        tech: ["React", "Tailwind Css", "GSAP"],
        live: "#",
        github: "#",
    },
];

