import React, { useRef, useState } from 'react'
import Logo from '../../assets/AR.png'
import { TbMenu2 } from "react-icons/tb";
import { TbMenu3 } from "react-icons/tb";
import { IoClose } from "react-icons/io5";
import { NavLink, useLocation } from 'react-router-dom';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect } from "react";



const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const location = useLocation();        // 👈 current route track karega
    const menuRef = useRef(null);           // 👈 mobile menu ka ref
    const buttonRef = useRef(null);


    useGSAP(() => {

  gsap.from(".navbar", {
    y: -50,
    opacity: 0,
    duration: 0.5,
    ease: "power3.out",
  });

  gsap.from(".nav-logo", {
  scale: 0,
  opacity: 0,
  duration: 1,
  delay: 0.1,
  ease: "back.out(1.7)",
});

gsap.from(".nav-link", {
  y: -30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  delay: 0.5,
  ease: "power3.out",
});
});

useEffect(() => {
  if (showMenu) {
    gsap.from(".mobile-link", {
      x: -30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });
  }
}, [showMenu]);


// page switch hamburger close 

useEffect(() => {
        setShowMenu(false);
    }, [location.pathname]);

// outside hamburger touch close menu 
     useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(e.target)
            ) {
                setShowMenu(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside); // mobile ke liye

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("touchstart", handleClickOutside);
        };
    }, []);




    
    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };


    return (
        <>
            <nav className="navbar fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
                <div className="max-w-[1400px] mx-auto px-5 md:px-10 md:h-[14vh] h-[12vh] flex justify-between items-center">

                    {/* logo */}
                    <div className="nav-logo flex items-center gap-1">
                        <img src={Logo} alt="logo" className="h-15 w-15" />
                        <h1 className="text-2xl font-bold flex gap-1">
                            ANAS
                            <span className="text-amber-500">
                                RAYEEN
                            </span>
                        </h1>
                    </div>

                    {/* navlinks  */}

                    <ul className="hidden md:flex gap-8">
                        <li className='nav-link'><NavLink to="/"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >Home
                        </NavLink></li>
                        <li className='nav-link'><NavLink to="/about"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >About
                        </NavLink></li>
                        <li className='nav-link'><NavLink to="/projects"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >Projects
                        </NavLink></li>
                        <li className='nav-link'><NavLink to="/contact"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >Contact
                        </NavLink></li>
                    </ul>

                    {/* Hamburger  */}
                    <button href="#" className='text-4xl text-white md:hidden'
                     ref={buttonRef}
                     onClick={toggleMenu}>
                        {showMenu ? <IoClose /> : <TbMenu2 />}
                    </button>

                    {/* mobile Menu  */}
                    <ul
                        ref={menuRef}
                        className={`backdrop-blur-xl border-1 border-amber-500 bg-[#111111]/90 shadow-xl rounded-xl flex flex-col gap-y-12 gap-x-4 items-center md:hidden absolute top-30 -left-full transform -translate-x-1/2 px-30 py-12 transition-all duration-500 ${showMenu
                            ? "left-1/2" : ""

                            }`}
                    >
                        <li className='mobile-link'><NavLink to="/"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >Home
                        </NavLink></li>
                        <li className='mobile-link'><NavLink to="/about"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >About
                        </NavLink></li>
                        <li className='mobile-link'><NavLink to="/projects"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >Projects
                        </NavLink></li>
                        <li className='mobile-link'><NavLink to="/contact"
                            className={({ isActive }) =>
                                `relative font-semibold tracking-wider transition-all duration-300
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-amber-500 after:transition-all after:duration-300
     ${isActive
                                    ? "text-amber-500 after:w-full"
                                    : "text-white hover:text-amber-500 after:w-0 hover:after:w-full"
                                }`
                            }
                        >
                            Contact
                        </NavLink></li>
                    </ul>



                </div>
            </nav >
        </>

    )
}

export default Navbar

