import React, { useState } from 'react'
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";
import Logo from "../../assets/AR.png"
import { toast } from 'sonner';
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const ContactNav = () => {


useGSAP(() => {

// heading animation 
gsap.from(".contactNav-heading", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
        });

        // heading line 
        gsap.from(".contactNav-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.out",
        });

        // left side animation 
        gsap.from(".contactNav-info-item", {
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15, 
        ease: "power3.out",
    });

    // right side animtion
     gsap.fromTo(".contact-form",
        { y: 60, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
        }
    );

})



    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicId = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        user_subject: '',
        message: '',
    })

    const [errors, setErrors] = useState({})

    // HandleInputChange 
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }))

    }

    // HandleFormSubmit 

    const handleFormSubmit = (e) => {
        e.preventDefault()

        const newErrors = {}
        if (!formData.user_name) newErrors.user_name = "Name is required"
        if (!formData.user_email) newErrors.user_email = "email is required"
        if (!formData.user_subject) newErrors.user_subject = "subject is required"
        if (!formData.message) newErrors.message = "Message is required"
        if (Object.keys(newErrors).length !== 0) {
            setErrors(newErrors)
            toast.error("Please fill all required fields");
        } else {
            emailjs.send(serviceId, templateId, { name: formData.user_name, email: formData.user_email, subject: formData.user_subject, message: formData.message, }, publicId
            )
                .then(() => {
                    toast.success("Message Sent Successfully!");

                    setErrors({});
                    console.log("Form submitted", formData);
                    setFormData({
                        user_name: "",
                        user_email: "",
                        user_subject: "",
                        message: "",
                    });
                })
                .catch((error) => {
                    toast.error("Failed to send message");
                    console.log(error);
                });

        }
    }









    return (

        <section className="py-24 px-5 md:px-10">
            <div className="max-w-[1400px] mx-auto mt-20 border border-amber-500/20 rounded-3xl p-6 md:p-10 bg-[#111111]/40 backdrop-blur-sm shadow-[0_0_50px_rgba(245,158,11,0.12)]">
                {/* Relative yaha lagao */}



                <div className=" relative z-10 grid lg:grid-cols-2 gap-10">

                    {/* Left Side */}
                    <div>
                        <div className='contactNav-heading'>
                        <p className="text-amber-500 font-bold mb-1">
                            Get In Touch
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-2">
                            Let's Talk
                        </h2>
                        </div>
                        <div className=" contactNav-line w-24 h-1 bg-amber-500 rounded-full mb-6"></div>

                        <p className="contactNav-info-item text-zinc-400 leading-8 mb-8">
                            Have a project in mind or want to work together?
                            Feel free to reach out.
                        </p>
                        <div className='contactNav-info-item'>
                            <img src={Logo} alt="" className='w-20 h-20 w-fit object-contain ' />
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-5">

                            <div className="contactNav-info-item flex items-center gap-4">
                                <FiMail className="text-amber-500 text-xl" />
                                <span>anasrayeen291102@gmail.com</span>
                            </div>

                            <div className="contactNav-info-item flex items-center gap-4">
                                <FiPhone className="text-amber-500 text-xl" />
                                <span>+91 836882XXXX</span>
                            </div>

                            <div className="contactNav-info-item flex items-center gap-4">
                                <FiLinkedin className="text-amber-500 text-xl" />
                                <span>LinkedIn</span>
                            </div>

                            <div className="contactNav-info-item flex items-center gap-4">
                                <FiGithub className="text-amber-500 text-xl" />
                                <a href="https://github.com/anas-rayeen" target="_blank" rel="noopener noreferrer">GitHub</a>
                            </div>


                        </div>

                    </div>

                    {/* Right Side */}
                    <form onSubmit={handleFormSubmit} className="contact-form space-y-5">
                        <div className="grid md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                placeholder="Your Name"
                                name="user_name"
                                id="user_name"
                                className="bg-black border border-zinc-800 rounded-xl p-4 outline-none focus:border-amber-500"
                                value={formData.user_name}
                                onChange={handleInputChange} />
                            {errors.user_name && <p style={{ color: "red" }}>{errors.user_name}</p>}


                            <input
                                type="email"
                                placeholder="Your Email"
                                name="user_email"
                                id="user_email"
                                className="bg-black border border-zinc-800 rounded-xl p-4 outline-none focus:border-amber-500"
                                value={formData.user_email}
                                onChange={handleInputChange}
                            />
                            {errors.user_email && <p style={{ color: "red" }}>{errors.user_email}</p>}

                        </div>

                        <input
                            type="text"
                            placeholder="Subject"
                            name="user_subject"
                            id="user_subject"
                            className="w-full bg-black border border-zinc-800 rounded-xl p-4 outline-none focus:border-amber-500"
                            value={formData.user_subject}
                            onChange={handleInputChange}
                        />
                        {errors.user_subject && <p style={{ color: "red" }}>{errors.user_subject}</p>}

                        <textarea
                            rows="6"
                            placeholder="Your Message"
                            name="message"
                            id="message"
                            className="w-full bg-black border border-zinc-800 rounded-xl p-4 outline-none resize-none focus:border-amber-500"
                            value={formData.message}
                            onChange={handleInputChange}
                        />
                        {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
                        <button type='submit' className="w-full bg-amber-500 text-black py-4 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300">
                            Send Message
                        </button>

                    </form>


                </div>


            </div>
        </section>


    )
}



export default ContactNav;
