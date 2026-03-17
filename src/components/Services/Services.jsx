import React from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CalculateIcon from '@mui/icons-material/Calculate';
import CreateIcon from '@mui/icons-material/Create';
import SyncIcon from '@mui/icons-material/Sync';
import AirIcon from '@mui/icons-material/Air';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import BiotechIcon from '@mui/icons-material/Biotech';

const servicesData = [
    {
        id: 1,
        title: "Angal Healar",
        description: "Channeling divine energy for healing and protection.",
        icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />
    },
    {
        id: 2,
        title: "Numerologist",
        description: "Guiding life through the power of numbers.",
        icon: <CalculateIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 3,
        title: "Graphologist",
        description: "Understanding personality through handwriting energy.",
        icon: <CreateIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 4,
        title: "Karma Healar",
        description: "Releasing past karmic blockages.",
        icon: <SyncIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 5,
        title: "Swar vigyan practisaner",
        description: "Balancing life through breath energy.",
        icon: <AirIcon sx={{ fontSize: 40 }} />,
    },    
];

const servicesData2 = [
    {
        id: 1,
        title: "Sound Healar",
        description: "Healing with powerful sound vibrations.",
        icon: <GraphicEqIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 2,
        title: "Chakra cleaning and balancing",
        description: "Aligning chakras for energy flow.",
        icon: <Brightness7Icon sx={{ fontSize: 40 }} />,
    },
    {
        id: 3,
        title: "Emotional & Holistic well bing expert",
        description: "Supporting complete mind and emotional wellness.",
        icon: <FavoriteIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 4,
        title: "Inner child Healing expert",
        description: "Healing childhood emotional wounds.",
        icon: <ChildCareIcon sx={{ fontSize: 40 }} />,
    },
    {
        id: 5,
        title: "DNA Healing",
        description: "Activating higher cellular energy for transformation.",
        icon: <BiotechIcon sx={{ fontSize: 40 }} />,
    },
]

const Services = () => {
    return (
        <>
            <div className='mx-auto bg-[#fff5f5]'>
                <div className='md:py-28 py-22'>
                    <div className='text-4xl md:text-5xl 2xl:text-6xl font-serif text-[#7f1d1d] mb-4 text-center py-2'>
                        Our Services
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-4 2xl:gap-16 max-w-[1400px] 2xl:max-w-[1700px] mx-auto px-6">
                        <div className="flex flex-col md:items-end items-center">
                            {servicesData.map((service) => (
                                <div key={service.id} className='bg-white w-full xl:w-[500px] 2xl:w-[600px] my-3 p-6 2xl:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow  flex-row-reverse lg:flex-row flex md:items-end justify-end gap-4'>
                                    <div className='lg:text-end text-start my-auto'>
                                        <div className='font-semibold text-[#7f1d1d] text-xl 2xl:text-2xl mb-1'>
                                            {service.title}
                                        </div>
                                        <p className='text-sm text-[#5f2121] m-0'>
                                            {service.description}
                                        </p>
                                    </div>
                                    <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                                        {/* Icon */}
                                        {service.icon}
                                    </div>
                                </div>
                            ))}

                        </div>


                        <div className="flex flex-col md:items-start items-center">
                            {servicesData2.map((service) => (
                                <div key={service.id} className='bg-white  w-full xl:w-[500px] 2xl:w-[600px] my-3 p-6 2xl:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start gap-4'>
                                <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                                    {/* Icon */}
                                    {service.icon}
                                </div>
                                <div className='text-start my-auto'>
                                    <div className='font-semibold text-[#7f1d1d] mb-1 text-xl 2xl:text-2xl'>
                                        {service.title}
                                    </div>
                                    <p className='text-sm text-[#5f2121] m-0'>
                                        {service.description}
                                    </p>
                                </div>

                            </div>
                            ))}
                           
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Services

                            // {/* card 1 */}
                            // <div className='bg-white w-full max-w-100 my-2  p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex-row-reverse sm:flex-row flex items-end justify-end gap-4'>
                            //     <div className='md:text-end text-start my-auto'>
                            //         <div className='font-semibold text-[#7f1d1d] text-xl mb-1'>
                            //             Angal Healar
                            //         </div>
                            //         <p className='text-sm text-[#5f2121] m-0'>
                            //             Basics of vibration & frequency
                            //         </p>
                            //     </div>
                            //     <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                            //         {/* Icon */}
                            //         <AutoAwesomeIcon sx={{ fontSize: 40 }} />
                            //     </div>
                            // </div>

                            // {/* card 2 */}
                            // <div className='bg-white w-full max-w-100 my-2 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start justify-end gap-4'>
                            //     <div className='text-end my-auto'>
                            //         <div className='font-semibold text-[#7f1d1d] text-xl mb-1'>
                            //             Numerologist
                            //         </div>
                            //         <p className='text-sm text-[#5f2121] m-0'>
                            //             Basics of vibration & frequency
                            //         </p>
                            //     </div>
                            //     <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                            //         {/* Icon */}
                            //         <CalculateIcon sx={{ fontSize: 40 }} />
                            //     </div>
                            // </div>

                            // {/* card 3 */}
                            // <div className='bg-white w-full max-w-100 my-2 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start justify-end gap-4'>
                            //     <div className='text-end my-auto'>
                            //         <div className='font-semibold text-[#7f1d1d] mb-1 text-xl'>
                            //             Graphologist
                            //         </div>
                            //         <p className='text-sm text-[#5f2121] m-0'>
                            //             Basics of vibration & frequency
                            //         </p>
                            //     </div>
                            //     <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                            //         {/* Icon */}
                            //         <CreateIcon sx={{ fontSize: 40 }} />
                            //     </div>
                            // </div>

                            // {/* card 4 */}
                            // <div className='bg-white w-full max-w-100 my-2 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start justify-end gap-4'>
                            //     <div className='text-end my-auto'>
                            //         <div className='font-semibold text-[#7f1d1d] mb-1 text-xl'>
                            //             Karma Healar
                            //         </div>
                            //         <p className='text-sm text-[#5f2121] m-0'>
                            //             Basics of vibration & frequency
                            //         </p>
                            //     </div>
                            //     <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                            //         {/* Icon */}
                            //         <SyncIcon sx={{ fontSize: 40 }} />
                            //     </div>
                            // </div>

                            // {/* card 5 */}
                            // <div className='bg-white w-full max-w-100 my-2 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-start justify-end gap-4'>
                            //     <div className='text-end my-auto'>
                            //         <div className='font-semibold text-[#7f1d1d] mb-1 text-xl'>
                            //             Swar vigyan practisaner
                            //         </div>
                            //         <p className='text-sm text-[#5f2121] m-0'>
                            //             Basics of vibration & frequency
                            //         </p>
                            //     </div>
                            //     <div className='shrink-0 w-20 h-20 bg-[#b91c1c]/10 rounded-2xl flex items-center justify-center text-[#b91c1c]'>
                            //         {/* Icon */}
                            //         <AirIcon sx={{ fontSize: 40 }} />
                            //     </div>
                            // </div>