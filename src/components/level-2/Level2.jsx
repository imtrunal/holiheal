import React from 'react'
import { Link } from 'react-router-dom'

const Level2 = () => {
    return (
        <>
            {/* bg-gradient-to-br from-[#2b0f0f] via-[#3a1414] to-[#1a0808] */}

            <section className='pt-20 md:pb-20 pb-8 px-6 bg-[#fff5f5]'>
                <div className='max-w-6xl mx-auto'>
                    <div className='text-center mb-16'>

                        <div className='inline-block bg-[#fde2e2] text-[#991b1b] px-4 py-2 rounded-full mb-4 text-sm tracking-wide'>
                            🔴 LEVEL 2 – ADVANCED
                        </div>

                        <div className='text-4xl md:text-5xl font-serif text-[#7f1d1d] mb-4'>
                            Group Facilitation & Emotional Release
                        </div>

                        <p className='text-xl text-[#5f2121]'>
                            Advanced Training
                        </p>
                    </div>

                    <div className='grid md:grid-cols-2 gap-12 mb-16'>

                        <div>
                            <div className='bg-white backdrop-blur-sm p-8 border rounded-2xl border-white/10 mb-6'>

                                <p className='text-2xl font-serif text-[#5f2121] mb-4'>
                                    Take Your Practice Deeper
                                </p>

                                <p className='text-[#5f2121] leading-relaxed mb-4'>
                                    Level 2 is designed for practitioners who want to confidently hold powerful group sound baths and understand the emotional body of their participants.
                                </p>

                                <p className='text-[#5f2121] leading-relaxed'>
                                    Learn how sound works not just on the physical level — but on emotional and subconscious layers. This training refines your intuition, presence, and facilitation skills.
                                </p>
                            </div>

                            <img
                                src="/assets/level2-img.jpg"
                                alt="level-1"
                                className='w-full h-[400px] object-cover rounded-2xl shadow-2xl mb-6'
                            />
                        </div>

                        <div>
                            <p className='text-2xl font-serif text-[#5f2121] mb-8'>
                                What You Will Master
                            </p>

                            <div className='grid gap-4'>

                                {/* Card */}
                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-users-round w-6 h-6' >
                                            <path d="M18 21a8 8 0 0 0-16 0"></path>
                                            <circle cx="10" cy="8" r="5" ></circle>
                                            <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Professional Group Facilitation
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Lead powerful sound baths
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] text-[#b91c1c] rounded-full flex items-center justify-center '>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-waves w-6 h-6' >
                                            <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                            <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                            <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Session Flow Structure
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Complete session planning
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] text-[#b91c1c] rounded-full flex items-center justify-center'>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-heart-pulse w-6 h-6' >
                                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                                            <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Emotional Body Work
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Understanding stored emotions
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] text-[#b91c1c] rounded-full flex items-center justify-center '>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-shield w-6 h-6' >
                                            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Trauma-Sensitive Holding
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Safe emotional release techniques
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] text-[#b91c1c] rounded-full flex items-center justify-center '>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-brain w-6 h-6' >
                                            <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path>
                                            <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path>
                                            <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path>
                                            <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"></path>
                                            <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path>
                                            <path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path>
                                            <path d="M19.938 10.5a4 4 0 0 1 .585.396"></path>
                                            <path d="M6 18a4 4 0 0 1-1.967-.516"></path>
                                            <path d="M19.967 17.484A4 4 0 0 1 18 18"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Intuitive Expansion
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Deepening healing awareness
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white backdrop-blur-sm p-6 border rounded-xl border-white/10 hover:shadow-lg transition-all flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#fff5f5] text-[#b91c1c] rounded-full flex items-center justify-center'>
                                        {/* icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-lightbulb w-6 h-6' >
                                            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
                                            <path d="M9 18h6"></path>
                                            <path d="M10 22h4"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#5f2121] mb-1'>
                                            Voice & Layering
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Advanced instrument techniques
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className='mt-8 bg-gradient-to-br from-[#7f1d1d]/30 to-[#b91c1c]/20 p-6 border rounded-xl border-[#b91c1c]/30'>
                                <div className='font-serif text-xl text-[#7f1d1d] mb-4'>
                                    Outcomes
                                </div>

                                <ul className="space-y-3">
                                    <li className='flex items-start gap-3 text-[#b91c1c]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Lead powerful group sessions with confidence</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#b91c1c]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Hold emotional releases safely</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#b91c1c]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Enhance your intuitive healing skills</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#b91c1c]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Start conducting workshops & events</span>
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Level2