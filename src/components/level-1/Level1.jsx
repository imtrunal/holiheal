import React from 'react'
import { Link } from 'react-router-dom'

const Level1 = () => {
    return (
        <>
            <section className='pt-20 md:pb-20 px-6 '>
                <div className='max-w-6xl mx-auto'>
                    <div className='text-center mb-16'>
                        <div className='inline-block bg-[#b91c1c]/10 text-[#b91c1c] px-4 py-2 rounded-full mb-4 text-sm tracking-wide'>
                             🔴 LEVEL 1 – BEGINNER
                        </div>

                        <div className='text-4xl md:text-5xl font-serif text-[#7f1d1d] mb-4'>
                            Sound Healing & Sound Bath
                        </div>

                        <p className='text-xl text-[#5f2121]'>
                            Foundations Certification
                        </p>
                    </div>

                    <div className='grid md:grid-cols-2 gap-12 mb-16'>
                        <div>
                            <img src="/assets/level1-img.jpg" alt="level-1" className='w-full h-[400px] object-cover rounded-2xl shadow-2xl mb-6' />

                            <div className='bg-white p-8 rounded-2xl shadow-lg'>
                                <p className='text-2xl font-serif text-[#7f1d1d] mb-4'>
                                    About This Level
                                </p>

                                <p className='text-[#5f2121] leading-relaxed mb-4'>
                                    Step into the world of vibration, frequency, and deep energetic restoration. This immersive Level 1 training is designed for beginners and aspiring healers who wish to understand the fundamentals of sound healing.
                                </p>

                                <p className='text-[#5f2121] leading-relaxed'>
                                    Over <strong className='text-[#b91c1c]'>2.5 transformational days</strong>, you will learn the science, spirituality, and practical application of sound as medicine.
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className='text-2xl font-serif text-[#7f1d1d] mb-8'>
                                What You Will Learn
                            </p>

                            <div className='grid gap-4'>

                                {/* Card 1 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-music w-6 h-6' >
                                            <path d="M9 18V5l12-2v13"></path>
                                            <circle cx="6" cy="18" r="3" ></circle>
                                            <circle cx="18" cy="16" r="3" ></circle>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Sound Healing Science
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Basics of vibration & frequency
                                        </p>
                                    </div>
                                </div>

                                {/* card 2 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-music w-6 h-6' >
                                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Chakra Understanding
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Energy body & frequencies
                                        </p>
                                    </div>
                                </div>

                                {/* card 3 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-music w-6 h-6' >
                                            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                                            <path d="M20 3v4"></path>
                                            <path d="M22 5h-4"></path>
                                            <path d="M4 17v2"></path>
                                            <path d="M5 18H3"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Singing Bowls
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Introduction to healing instruments
                                        </p>
                                    </div>
                                </div>

                                {/* card 4 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-shield w-6 h-6' >
                                            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Safe Sound Bath
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            How to conduct safely
                                        </p>
                                    </div>
                                </div>

                                {/* card 5 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-music w-6 h-6' >
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="9" cy="7" r="4" ></circle>
                                            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Sacred Space
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Creating healing environment
                                        </p>
                                    </div>
                                </div>

                                {/* card 6 */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-music w-6 h-6' >
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="9" cy="7" r="4" ></circle>
                                            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Intuitive Skills
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Developing facilitation abilities
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className='mt-8 bg-gradient-to-br from-[#fde8e8] to-[#fbd5d5] p-6 rounded-xl border border-[#b91c1c]/20'>
                                <div className='font-serif text-xl text-[#7f1d1d] mb-4'>
                                    By The End Of This Course
                                </div>

                                <ul className='space-y-3'>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Conduct your own sound bath confidently</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Use singing bowls correctly</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Understand energy flow in the body</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>✓</span>
                                        <span>Start your healing journey or practice</span>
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

{/* <div className='bg-gradient-to-r from-[#5a4a3a] to-[#6a5a4a] text-white p-12 rounded-3xl shadow-2xl'>
                        <div className='grid md:grid-cols-3 gap-8 mb-8' >
                            <div className="text-center">
                                <div className='text-[#c9a959] text-4xl mb-2' >⏱</div>
                                <div className='text-sm opacity-80 mb-1'>Duration</div>
                                <div className='text-2xl font-serif'>2.5 Days</div>
                            </div>
                            <div className="text-center">
                                <div className='text-[#c9a959] text-4xl mb-2' >💰</div>
                                <div className='text-sm opacity-80 mb-1'>Energy Exchange</div>
                                <div className='text-2xl font-serif'>₹11,111</div>
                            </div>
                            <div className="text-center">
                                <div className='text-[#c9a959] text-4xl mb-2' >🎓</div>
                                <div className='text-sm opacity-80 mb-1'>Perfect For</div>
                                <div className='text-2xl font-serif'>Beginners</div>
                            </div>
                        </div>
                        <div className='text-center border-t border-white/20 pt-8'>
                            <p className='text-lg mb-6 opacity-90'>✨ Perfect for beginners, yoga teachers, therapists & spiritual seekers</p>
                            <p className='text-sm pb-6 opacity-70'>Facilitator: Priyanka Sehgal</p>
                            <div className='bg-[#c9a959] text-white px-5 py-4 rounded-full hover:bg-[#b89849] transition-all transform hover:scale-105 shadow-lg text-lg text-decoration-none sm:w-65.25 w-xs-44 mx-auto'>
                                <Link to="" >Reserve Your Space</Link>
                            </div>
                            <p className='text-sm pt-5 opacity-70'>⚡ Limited seats only</p>
                        </div>
                    </div> */}

export default Level1