import React from 'react'
import AboutImage from '../../assets/3d.png'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const About = () => {

    useGSAP(() => {


        gsap.from(".about-heading", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".about-heading",
                start: "top 75%",
                toggleActions: "play none none reset",
            },
        });

        // heading line 
        gsap.from(".about-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".about-line",
                start: "top 85%",
                toggleActions: "play none none reset"
            }
        });

        gsap.from(".about-image", {
            scale: 0,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".about-section",
                start: "top 75%",
                toggleActions: "play none none reset",
            },
        });

        gsap.from(".about-content", {
            x: 100,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".about-content",
                start: "top 80%",
                toggleActions: "play none none reset",
            },
        });

        gsap.from(".about-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.3,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".about-cards",
                start: "top 85%",
                toggleActions: "play none none reset",
            },
        });

    });




    return (
        <section className="about-section py-15 px-5 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <div className='about-heading'>
                    <p className="text-amber-500 text-2xl font-bold mb-1">
                        About Me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-2">
                        Who I Am
                    </h2>
                </div>
                <div className="about-line w-24 h-1 bg-amber-500 rounded-full mb-12"></div>

                <div className="grid md:grid-cols-2 gap-10 items-center">

                    {/* Image */}
                    <div className="about-image relative">

                        <div className="absolute inset-0 bg-amber-500/20 blur-[100px] rounded-full"></div>

                        <img
                            src={AboutImage}
                            alt="aboutImage"
                            className="relative rounded-3xl w-full max-w-md mx-auto"
                        />

                    </div>

                    {/* Content */}
                    <div className='about-content'>

                        <p className="text-zinc-400 leading-8">
                            I'm Anas Rayeen, a passionate ReactJs Developer
                            focused on building modern, responsive and
                            user-friendly web applications using React,
                            Tailwind CSS, Framer Motion ,GSAP.
                        </p>

                        <button className="mt-8 bg-amber-500 text-black px-6 py-3 rounded-xl font-semibold">
                            Download Resume
                        </button>

                        {/* Cards */}
                        <div className="about-cards grid grid-cols-2 gap-4 mt-10">

                            <div className="about-card bg-[#111111] border border-zinc-800 rounded-2xl p-6 text-center">
                                <h6 className='text-xl tracking-wider mb-2'>Experience</h6>
                                <h3 className="text-amber-500 text-3xl font-bold">
                                    1+
                                </h3>
                                <p className="text-zinc-400">
                                    Years Learning
                                </p>
                            </div>

                            <div className="about-card bg-[#111111] border border-zinc-800 rounded-2xl p-6 text-center">
                                <h6 className='text-xl tracking-wider mb-2'>Projects</h6>
                                <h3 className="text-amber-500 text-3xl font-bold">
                                    10+
                                </h3>
                                <p className="text-zinc-400">
                                    Completed
                                </p>
                            </div>

                            <div className="about-card bg-[#111111] border border-zinc-800 rounded-2xl p-6 text-center">
                                <h6 className='text-xl tracking-wider mb-2'>Experience</h6>
                                <h3 className="text-amber-500 text-3xl font-bold">
                                    React
                                </h3>
                                <p className="text-zinc-400">
                                    Developer
                                </p>
                            </div>

                            <div className="about-card bg-[#111111] border border-zinc-800 rounded-2xl p-6 text-center">
                                <h6 className='text-xl tracking-wider mb-2'>Education</h6>
                                <h3 className="text-amber-500 text-3xl font-bold">
                                    BCA
                                </h3>
                                <p className="text-zinc-400">
                                    (Student)
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default About
