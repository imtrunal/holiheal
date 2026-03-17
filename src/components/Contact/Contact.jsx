import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { handleEnroll } from '../../utils/handleShare';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        message: ""
    });
    const text = `
    Hello, I would like to inquire.

    Name: ${formData.name || "N/A"}
    Phone: ${formData.phone || "N/A"}
    Message: ${formData.message || "N/A"}  `;


    return (
        <>
            <section className='bg-white pt-20 md:pt-24 2xl:pt-30 2xl:pb-24 px-6'>
                <div className='max-w-[1600px] 2xl:max-w-[1900px] mx-auto px-6'>
                    <div className='grid md:grid-cols-2 gap-12 2xl:gap-20'>

                        <div>
                            <div className='text-3xl md:text-4xl 2xl:text-5xl font-serif mb-6 text-[#7f1d1d]'>Get In Touch</div>
                            <p className='text-[#991b1b] text-lg 2xl:text-xl mb-8'>Ready to begin your sound healing journey? Reserve your space or ask us anything.</p>

                            <form action="" className='space-y-4'>

                                <div>
                                    <input type="text" placeholder='Your Name' value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}

                                        className='w-full px-6 py-3 2xl:py-4 2xl:text-lg rounded-full bg-white/5 border border-[#b91c1c] text-[#991b1b] placeholder:text-text-[#b91c1c] focus:outline-none focus:border-[#f87171] transition-colors' required />
                                </div>

                                <div>
                                    <input type="text" placeholder='Phone Number' value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className='w-full px-6 py-3 2xl:py-4 2xl:text-lg rounded-full bg-white/5 border border-[#b91c1c] text-[#991b1b] placeholder:text-text-[#b91c1c] focus:outline-none focus:border-[#f87171] transition-colors' required />
                                </div>

                                <div>
                                    <textarea rows="4" placeholder='Your Message (Optional)' value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className='w-full px-6 py-3 2xl:py-4 2xl:text-lg rounded-2xl bg-white/5 border border-[#b91c1c] text-[#991b1b] placeholder:text-[#b91c1c]/60 focus:outline-none focus:border-[#f87171] transition-colors resize-none' required>
                                    </textarea>
                                </div>

                                <div className='w-full bg-gradient-to-r from-[#b91c1c] to-[#7f1d1d] text-white py-4 2xl:py-5 rounded-full transition-all transform hover:scale-105 shadow-lg text-center font-medium 2xl:text-lg'>
                                    <button type="button"
                                        onClick={() => {handleEnroll(text)}}>Send Inquiry</button>
                                </div>
                            </form>
                        </div>

                        <div>
                            <img src="/assets/Holiheal Sound Healing Hub-cropped-nobg.svg" alt="logo" className='w-48 mb-6' />
                            {/* <img src="/assets/Holiheal-logo-img.svg" alt="logo" className='w-48 mb-6' /> */}

                            <p className='text-[#7f1d1d] text-lg 2xl:text-xl mb-8 leading-relaxed'>
                                House of Magical Energies is a sanctuary for healing through sound, frequency, and deep energetic restoration. Founded by Ankita Thummar , we offer authentic sound healing  programs that blend ancient wisdom with modern practice.
                            </p>

                            <div className="space-y-4 mb-8">

                                <div className='flex items-start gap-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        className='w-5 h-5 text-[#f87171] mt-1 shrink-0'>
                                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                    </svg>
                                    <div>
                                        <div className='text-sm text-[#7f1d1d] mb-1'>Email</div>
                                        <a href="#" className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                            thummarankitaa@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        className='w-5 h-5 text-[#f87171] mt-1 shrink-0'>
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                    <div>
                                        <div className='text-sm text-[#7f1d1d] mb-1'>Phone</div>
                                        <a href="#" className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                            +91 63591 53838
                                        </a>
                                    </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        className='w-5 h-5 text-[#f87171] mt-1 shrink-0'>
                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                    <div>
                                        <div className='text-sm text-[#7f1d1d] mb-1'>Location</div>
                                        <p className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                            Surat, India
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='border-t border-[#b91c1c]/30 py-8'>
                                <div className='text-sm text-[#7f1d1d] mb-4'>Follow Us</div>

                                <div className='flex gap-4'>
                                    <a href="https://www.instagram.com/holiheal_sound_healing_hub/" target='_blank' className='w-10 h-10 text-[#7f1d1d] hover:text-white bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b91c1c] transition-colors'>
                                        <FaInstagram className="text-2xl" />
                                    </a>
                                    {/* <a href="https://www.instagram.com/ankitaa.thummar/" target='_blank' className='w-10 h-10 text-[#7f1d1d] hover:text-white bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b91c1c] transition-colors'>
                                        <FaInstagram className="text-2xl" />
                                    </a> */}
                                    <a href="" className='w-10 h-10 text-[#7f1d1d] hover:text-white bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b91c1c] transition-colors'>
                                        <FaFacebookF className="text-2xl" />
                                    </a>
                                    <a href="" className='w-10 h-10 text-[#7f1d1d] hover:text-white bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b91c1c] transition-colors'>
                                        <FaYoutube className="text-2xl" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* 
                    <div className='border-t border-[#b91c1c]/30 pt-12 mb-12'>
                        <div className='text-center max-w-3xl mx-auto'>
                            <div className='text-2xl font-serif mb-4 text-[#7f1d1d]'>
                                About Your Facilitator
                            </div>

                            <p className='text-[#b91c1c] leading-relaxed mb-6'>
                                <strong className='text-[#7f1d1d]'>Priyanka Sehgal</strong> is the founder of House of Magical Energies (H.O.M.E) and a certified sound healing practitioner with over a decade of experience. Her approach combines ancient sound healing traditions with modern therapeutic practices, creating transformational experiences for her students and clients.
                            </p>

                            <p className='text-[#b91c1c]/70 text-sm'>
                                "Sound is the bridge between the physical and the spiritual. Through these certification programs, I invite you to discover the healer within."
                            </p>
                        </div>
                    </div> */}
                </div>
            </section>

        </>
    )
}

export default Contact