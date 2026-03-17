import React from 'react'
import { Link } from 'react-router-dom'

const Level3 = () => {
    return (
        <>

            <section className='pt-20 md:pb-20 px-6 overflow-hidden'>

                <div className='max-w-6xl mx-auto'>

                    <div className='text-center mb-16'>

                        <div className='inline-block bg-[#b91c1c]/10 text-[#b91c1c] px-4 py-2 rounded-full mb-4 text-sm tracking-wide'>
                            🔴 LEVEL 3 – MASTERY
                        </div>

                        <div className='text-4xl md:text-6xl font-serif text-[#7f1d1d] mb-4'>
                            Gong & Advanced Instruments
                        </div>

                        <p className='text-xl text-[#5f2121]'>
                            Mastery Training
                        </p>
                    </div>

                    <div className='grid md:grid-cols-2 gap-12 mb-16'>

                        <div>
                            <img
                                src="/assets/level3-img.jpg"
                                alt="level-3"
                                className='w-full h-[450px] object-cover rounded-2xl shadow-2xl mb-6 border-2 border-[#b91c1c]/30'
                            />

                            <div className='bg-white p-8 rounded-2xl'>

                                <div className='text-2xl font-serif text-[#7f1d1d] mb-4'>
                                    Enter The Most Powerful Dimension
                                </div>

                                <p className='text-[#5f2121] leading-relaxed mb-4'>
                                    The Gong is known as the
                                    <strong className='text-[#7f1d1d]'> instrument of transformation</strong>
                                    — capable of clearing deep energetic imprints and creating profound states of meditation.
                                </p>

                                <p className='text-[#5f2121] leading-relaxed'>
                                    Level 3 trains you in advanced sound techniques, teaching you how to work with the Gong and other instruments to create immersive sonic journeys.
                                </p>
                            </div>
                        </div>

                        <div>

                            <div className='text-2xl font-serif text-[#7f1d1d] mb-8'>
                                Master These Advanced Techniques
                            </div>

                            <div className='grid gap-4'>

                                {/* Cards */}
                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-disc3 lucide-disc-3 w-6 h-6' >
                                            <circle cx="12" cy="12" r="10" ></circle>
                                            <path d="M6 12c0-1.7.7-3.2 1.8-4.2"></path>
                                            <circle cx="12" cy="12" r="2" ></circle>
                                            <path d="M18 12c0 1.7-.7 3.2-1.8 4.2"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Gong Science & Resonance
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Deep understanding of transformational sound
                                        </p>
                                    </div>
                                </div>

                                {/* Repeat same styling for remaining cards */}

                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-waves w-6 h-6' >
                                            <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                            <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                            <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Professional Gong Playing
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Master the instrument
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-sparkles w-6 h-6' >
                                            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                                            <path d="M20 3v4"></path>
                                            <path d="M22 5h-4"></path>
                                            <path d="M4 17v2"></path>
                                            <path d="M5 18H3"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Gong Bath Facilitation
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Complete immersive journeys
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-zap w-6 h-6' >
                                            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Rhythm & Layering
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Advanced sonic techniques
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-crown w-6 h-6' >
                                            <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"></path>
                                            <path className='M5 21h14'></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Deep Energy Cleansing
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Clearing energetic imprints
                                        </p>
                                    </div>
                                </div>

                                <div className='bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4 group'>
                                    <div className='shrink-0 w-12 h-12 bg-[#b91c1c]/10 rounded-full flex items-center justify-center text-[#b91c1c]'>
                                        {/* ICON SAME */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='lucide lucide-star w-6 h-6' >
                                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <div className='font-semibold text-[#7f1d1d] mb-1'>
                                            Practitioner Mastery
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            Embodying healing presence
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className='mt-8 bg-gradient-to-br from-[#fde8e8] to-[#fbd5d5] p-6 rounded-xl border border-[#b91c1c]/20'>

                                <div className='font-serif text-xl text-[#7f1d1d] mb-4'>
                                    Transform Into A Master
                                </div>

                                <ul className="space-y-3">
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>★</span>
                                        <span>Lead Gong baths confidently</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>★</span>
                                        <span>Create deep transformational experiences</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>★</span>
                                        <span>Expand your healing offerings professionally</span>
                                    </li>
                                    <li className='flex items-start gap-3 text-[#5f2121]'>
                                        <span className='text-[#b91c1c] mt-1'>★</span>
                                        <span>Work at retreats, studios & events</span>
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


export default Level3