import React from 'react'

const Footer = () => {
    return (
        <>
            {/* <footer className='bg-[#3a2a1a] text-white'>
            <div className='border-t border-white/20'>
                <div className='max-w-6xl mx-auto px-6 py-6'>
                    <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60'>
                        <div>© 2026 House of Magical Energies. All rights reserved.</div>

                        <div className="flex gap-6">
                            <a href="" className='hover:text-[#c9a959] transition-colors'>Privacy Policy</a>
                            <a href="" className='hover:text-[#c9a959] transition-colors'>Terms & Conditions</a>
                            <a href="" className='hover:text-[#c9a959] transition-colors'>Refund Policy</a>
                        </div>
                    </div>
            </div>
        </div>
    </footer> */}
            <footer className=''>
                <div className='border-t border-[#b91c1c]/30'>
                    <div className='max-w-[1600px] 2xl:max-w-[1900px] mx-auto px-6 py-6'>
                        <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm 2xl:text-xl text-[#fecaca]/70'>

                            <div className='text-[#b91c1c]'>
                                © 2026 House of Magical Energies. All rights reserved.
                            </div>

                            <div className="flex gap-6">
                                <a href="" className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                    Privacy Policy
                                </a>
                                <a href="" className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                    Terms & Conditions
                                </a>
                                <a href="" className='text-[#b91c1c] hover:text-[#f87171] transition-colors'>
                                    Refund Policy
                                </a>
                            </div>

                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}

export default Footer