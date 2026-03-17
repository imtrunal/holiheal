import React from 'react'

const EnergyPage = () => {
    return (
        <>
            <section className='max-w-[1600px] 2xl:max-w-[1900px] about-page mx-auto  md:py-20 py-10 px-6 pt-28'>
                <div className='w-full mx-auto text-center'>

                    <div className='grid grid-cols-1 lg:grid-cols-2 2xl:gap-16 gap-5 items-center mx-auto'>
                        <div className=' lg:pb-0 pb-3 '>
                            <img src="/assets/about.jpg" alt="About H.O.M.E" className='w-full max-w-[450px] lg:max-w-[550px] lg:h-[450px] 2xl:max-w-[950px] 2xl:h-[600px] rounded-3xl object-cover shadow-xl mx-auto' />
                        </div>

                        <div>
                            <div className='text-3xl md:text-4xl lg:text-2xl 2xl:text-5xl font-serif text-[#7f1d1d] mb-6'>
                                House of Magical Energies
                            </div>

                            <p className='about text-lg md:text-xl lg:text-[16px] 2xl:text-2xl text-[#5f2121] leading-relaxed mb-8 font-sans lg:m-2'>
                                Ankitaa Thummar is a dedicated holistic healer known for her deep understanding of mind, body, and spiritual well-being. With mastery in 51 different healing modalities, she integrates ancient wisdom and modern energy healing techniques to help individuals achieve balance, clarity, and inner transformation.                                
                            </p>
                            <p className='about text-lg md:text-xl lg:text-[16px] 2xl:text-2xl text-[#5f2121] leading-relaxed mb-8 font-sans'>Her work focuses on addressing the root causes of emotional, physical, and energetic imbalances, rather than just treating surface symptoms. Holistic healing approaches generally aim to restore harmony between the mind, body, and spirit to support overall wellness.</p>

                            <div className='grid grid-cols-1 md:grid-cols-3 2xl:gap-12 gap-8 mt-12'>

                                <div className="p-6  rounded-2xl hover:bg-[#fde2e2] transition duration-1000 shadow-lg">
                                    <div className='text-4xl mb-4 text-[#b91c1c]'>🎓</div>
                                    {/* <div className='text-4xl mb-4 text-[#b91c1c]'>🎵</div> */}
                                    <h3 className='text-xl font-serif text-[#7f1d1d] mb-2'>
                                        Experience
                                    </h3>
                                    <p className='text-[#5f2121] font-sans'>
                                        6+
                                    </p>
                                </div>

                                <div className="p-6 rounded-2xl hover:bg-[#fde2e2] transition duration-1000 shadow-lg">
                                    <div className='text-4xl mb-4 text-[#b91c1c]'>🤝</div>
                                    {/* <div className='text-4xl mb-4 text-[#b91c1c]'>✨</div> */}
                                    <h3 className='text-xl font-serif text-[#7f1d1d] mb-2'>
                                        Client
                                    </h3>
                                    <p className='text-[#5f2121] font-sans'>
                                        3500+
                                    </p>
                                </div>

                                <div className="p-6 rounded-2xl hover:bg-[#fde2e2] transition duration-1000 shadow-lg">
                                    <div className='text-4xl mb-4 text-[#b91c1c]'>❤️</div>
                                    {/* <div className='text-4xl mb-4 text-[#b91c1c]'>🌟</div> */}
                                    <h3 className='text-xl font-serif text-[#7f1d1d] mb-2'>
                                        Suicide Solved
                                    </h3>
                                    <p className='text-[#5f2121] font-sans'>
                                        700+
                                    </p>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default EnergyPage