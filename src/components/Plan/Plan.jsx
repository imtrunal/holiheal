import React from 'react'
import { Link } from 'react-router-dom'

import { useState } from 'react'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { handleEnroll } from '../../utils/handleShare';

const Plan = () => {
    const [active, setActive] = useState(false);
    const message = "Hello, I'm interested in enrolling today in the Sound Healing program. Please share the details.";
    
    return (
        <>
            {/* <div className="px-6 py-20 bg-[#fff5f5]">
                <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-10 md:p-14 relative overflow-hidden group">

                    <div className="absolute inset-0 bg-gradient-to-r from-[#b91c1c]/5 via-transparent to-[#b91c1c]/5 opacity-0 group-hover:opacity-100 transition duration-700"></div>

                    <div className="mb-8">
                        <h2 className="text-3xl md:text-4xl font-serif text-[#7f1d1d] mb-2">
                            Begin Your Healing Journey
                        </h2>

                        <p className="text-[#5f2121]">
                            Experience powerful energy healing practices that restore balance,
                            clarity, and spiritual growth.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-10">

                        <div className="flex items-start gap-3">
                            <span className="text-[#b91c1c] text-lg">✓</span>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Energy Healing</div>
                                <p className="text-sm text-[#5f2121]">
                                    Balance your energy and inner harmony.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="text-[#b91c1c] text-lg">✓</span>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Spiritual Guidance</div>
                                <p className="text-sm text-[#5f2121]">
                                    Personalized insights for your life journey.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="text-[#b91c1c] text-lg">✓</span>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Holistic Growth</div>
                                <p className="text-sm text-[#5f2121]">
                                    Transform mind, body, and spirit.
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-4">

                        <Link
                            to="/contact"
                            className="relative overflow-hidden bg-[#b91c1c] text-white px-8 py-3 rounded-full font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl group"
                        >
                            <span className="relative z-10">Enroll Today</span>

                            <span className="absolute top-0 left-[-100%] w-full h-full bg-white/30 transform skew-x-12 group-hover:left-[120%] transition-all duration-700"></span>
                        </Link>

                        <p className="text-sm text-[#5f2121]">
                            Start your transformation journey with expert guidance.
                        </p>

                    </div>

                </div>
            </div> */}

            <div className="py-20 px-6 bg-[#fff5f5] flex justify-center">

                <div
                    onMouseEnter={() => setActive(true)}
                    onMouseLeave={() => setActive(false)}
                    className={`w-6xl 2xl:w-7xl w-full bg-white rounded-2xl shadow-xl p-10 transition-all duration-500 
        ${active ? "scale-[1.02] shadow-2xl" : ""}`}
                >

                    <h2 className="text-3xl font-serif text-[#7f1d1d] mb-6">
                        Begin Your Healing Journey
                    </h2>

                    <div
                        className={`grid md:grid-cols-3 gap-6 p-5 overflow-hidden transition-all duration-600 
          ${active ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"}`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-[#f3dcdc] rounded-2xl flex items-center justify-center text-[#b91c1c]">
                                <AutoAwesomeIcon sx={{ fontSize: 26 }} />
                            </div>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Energy Healing</div>
                                <p className="text-sm text-[#5f2121]">
                                    Balance your energy and inner harmony.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-[#f3dcdc] rounded-2xl flex items-center justify-center text-[#b91c1c]">
                                <Brightness7Icon sx={{ fontSize: 26 }} />
                            </div>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Spiritual Guidance</div>
                                <p className="text-sm text-[#5f2121]">
                                    Personalized insights for your life journey.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-[#f3dcdc] rounded-2xl flex items-center justify-center text-[#b91c1c]">
                                <FavoriteIcon sx={{ fontSize: 26 }} />
                            </div>
                            <div>
                                <div className="font-semibold text-[#7f1d1d]">Holistic Growth</div>
                                <p className="text-sm text-[#5f2121]">
                                    Transform mind, body, and spirit.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Button */}
                    <div className="mt-8">
                        <button
                            className="relative overflow-hidden bg-[#b91c1c] text-white px-8 py-3 rounded-full font-medium shadow-lg
            transition-all duration-300 hover:scale-105 group"
                        >
                            {/* <span className="relative z-10">Enroll Today</span> */}
                            <Link
                                onClick={() => {handleEnroll(message)}} target="_blank" rel="noopener noreferrer"
                            >
                                Enroll Today
                            </Link>

                            {/* shine animation */}
                            <span className="absolute top-0 left-[-100%] w-full h-full bg-white/30 skew-x-12
            group-hover:left-[120%] transition-all duration-700"></span>
                        </button>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Plan