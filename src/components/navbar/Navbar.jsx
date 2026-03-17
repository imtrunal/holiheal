import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import '../../../src/App.css'
import { handleEnroll } from "../../utils/handleShare";

const Navbar = () => {
    const message = "Hello, I want to enroll in your sound healing program.";

    const [open, setOpen] = useState(false);

    const navigate = useNavigate();

    const scrollToSection = (id) => {
        navigate("/"); // go to home route first

        setTimeout(() => {
            const section = document.getElementById(id);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };
    return (
        <>
            <div className="max-w-7xl mx-auto px-3 p-0">
                {/* <div className='min-h-screen bg-gradient-to-b from-[#f5f3f0] to-white'> */}
                <nav className="nav fixed font-sans top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-[#e5ddd0]">
                    <div className="max-w-6xl 2xl:max-w-[2050px]  mx-auto px-4">
                        <div className="navbar max-w-6xl 2xl:max-w-[2050px] mx-auto p-0 flex items-center justify-between">
                            {/* Logo */}
                            <div className="col-md-7 flex items-center gap-2 nav-logo-container">
                                <img
                                    src="/assets/Holiheal Sound Healing Hub-cropped-nobg.svg"
                                    className="w-40 py-3 "
                                    alt="logo"
                                />
                            </div>

                            {/* Mobile Button */}
                            <button className="md:hidden pr-5" onClick={() => setOpen(!open)}>
                                ☰
                            </button>

                            {/* Desktop Menu */}
                            <div className="col-lg-5 col-md-4 relative hidden md:flex items-center justify-around menu">
                                <div className="hidden md:flex gap-4 items-center">
                                    <li className="list-none">
                                        <Link
                                            onClick={() => scrollToSection("home")}
                                            className="menu-link px-3 py-2 2xl:text-xl"
                                        >
                                            Home
                                        </Link>
                                    </li>
                                    <li className="list-none">
                                        <Link
                                            onClick={() => scrollToSection("about")}
                                            className="menu-link px-3 py-2 2xl:text-xl"
                                        >
                                            About
                                        </Link>
                                    </li>
                                    <li className="list-none">
                                        <Link
                                            onClick={() => scrollToSection("service")}
                                            className="menu-link px-3 py-2 2xl:text-xl"
                                        >
                                            Services
                                        </Link>
                                    </li>
                                    <li className="list-none">
                                        <Link
                                            onClick={() => scrollToSection("contact")}
                                            className="menu-link px-3 py-2 2xl:text-xl"
                                        >
                                            Contact Us
                                        </Link>
                                    </li>
                                    <Link
                                        className="enroll-btn 2xl:text-xl font-semibold text-[16px] text-white px-6 py-2 rounded-full text-decoration-none"
                                        onClick={() => {handleEnroll(message)}} target="_blank" rel="noopener noreferrer"
                                    >
                                        Enroll Now
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* ✅ MOBILE MENU (FIXED) */}
                        {open && (
                            <div className="md:hidden flex flex-col gap-3 mt-4 text-dark">
                                <Link className="text-decoration-none text-[#B91C1C] font-medium pl-3" onClick={() => scrollToSection("home")}>Home</Link>
                                <Link className="text-decoration-none text-[#B91C1C] font-medium pl-3" onClick={() => scrollToSection("about")}>About</Link>
                                <Link className="text-decoration-none text-[#B91C1C] font-medium pl-3" onClick={() => scrollToSection("service")}>Services</Link>
                                <Link className="text-decoration-none text-[#B91C1C] font-medium pl-3" onClick={() => scrollToSection("contact")}>Contact Us</Link>
                                <Link className=" bg-[#B91C1C] w-36 font-semibold text-[16px]  text-white px-6 py-2 my-3 mx-3 rounded-full hover:bg-[#9b1c1c] transition-colors text-decoration-none" onClick={() => {handleEnroll(message)}} target="_blank" rel="noopener noreferrer">Enroll Now</Link>
                            </div>
                        )}
                    </div>
                </nav>
            </div>
            {/* </div> */}
        </>
    );
};

export default Navbar;
