import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { handleEnroll } from "../../utils/handleShare";

const images = [
    { id: 1, url: "/assets/home-img1.jpg" },
    { id: 2, url: "/assets/home-img2.jpg" },
];

const Home = () => {
    const message = "Hello, I’m interested in booking a consultation for Sound Healing. Please share the available slots.";
    const text = "Hello, I visited your website and would like more information about your Sound Healing services.";

    const [current, setCurrent] = useState(0);

    // Auto Slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) =>
                prev === images.length - 1 ? 0 : prev + 1
            );
        }, 4000);

        return () => clearInterval(interval);
    }, []);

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
        <section className="home-page pt-30 md:pb-20 pb-10 px-6 bg-[#fff5f5]">
                {/* Slider Container */}
                <div className="relative home-img xl:w-[80%] xl:h-[60%] mx-auto overflow-hidden rounded-2xl shadow-xl mb-4">
                    {/* Slides Wrapper */}
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{
                            width: `${images.length * 100}%`,
                            transform: `translateX(-${current * (100 / images.length)}%)`,
                        }}
                    >
                        {images.map((img) => (
                            <div
                                key={img.id}
                                className="w-full "
                                style={{ width: `${100 / images.length}%` }}
                            >
                                <img
                                    src={img.url}
                                    alt="slider"
                                    className="w-full h-[500px] md:h-[500px] xl:h-[500px] 2xl:h-[700px] object-cover object-center overflow-hidden"
                                />
                            </div>
                        ))}
                    </div>
                        {/* xl:h-[450px] */}
                    {/* Dots */}
                    {/* <div className="absolute bottom-4 w-full flex justify-center gap-2">
            {images.map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  current === index
                    ? "bg-white scale-125"
                    : "bg-white/50"
                }`}
              ></div>
            ))}
          </div> */}
                </div>
            <div className="max-w-[1600px] 2xl:max-w-[1900px] mx-auto text-center">

                {/* Heading */}
                <p className="text-5xl font-medium md:text-6xl 2xl:text-7xl font-serif text-[#7f1d1d] leading-tight">
                    HoliHeal
                </p>

                <p className="text-[#7f1d1d] mb-6 text-xl">
                    Sound Healing Hub
                </p>

                {/* Paragraph */}
                <p className="text-xl 2xl:text-2xl text-[#5f2121] max-w-2xl mx-auto pb-12 font-sans">
                    Transform your practice with the ancient wisdom of sound and vibration.
                    Join Priyanka Sehgal in a journey through three powerful levels of sound healing mastery.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">

                    <Link
                        onClick={() => scrollToSection("service")}
                        className="bg-gradient-to-r from-[#b91c1c] to-[#7f1d1d] font-sans font-semibold text-white px-8 py-4 2xl:px-10 2xl:py-5 2xl:text-lg rounded-full hover:from-[#991b1b] hover:to-[#5f1616] transition-all duration-300 transform hover:scale-105 shadow-xl"
                    >
                        Explore Programs
                    </Link>

                    <Link
                        onClick={() => {handleEnroll(message)}} target="_blank" rel="noopener noreferrer"
                        className="border-2 font-sans font-semibold border-[#b91c1c] text-[#991b1b] px-8 py-4 2xl:px-10 2xl:py-5 2xl:text-lg rounded-full hover:bg-[#b91c1c]/10 transition-all duration-300"
                    >
                        Book Consultation
                    </Link>

                </div>

            </div>

            <div className="fixed bottom-14 right-6 text-green-500 text-6xl z-50">
                <Link onClick={() => {handleEnroll(text)}} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp className=" bg-white rounded-full p-3 shadow-xl" />
                </Link>
            </div>
        </section>
    );
};

export default Home;