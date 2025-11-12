import React from 'react'
import Image from 'next/image'

const WorkedPlaces = () => {
    return (
        <div className='flex  flex-col items-start mt-8'>
            <h2 className="text-2xl font-bold mb-4">Places i worked at</h2>
            <div className='flex w-full items-start justify-between '>
                <div className='flex'>
                    <Image className='p-2 bg-white rounded-full object-cover size-12 md:size-16' width={50} height={50} alt='aribt' src={'https://cmsback.e-aribt.com/uploads/aribt%20redesigned-ff9a-ef81.png'} />
                    <div className='flex justify-between gap-2 px-3 items-start'>
                        <div className='flex flex-col group'>
                            <h3 className=' w-full font-bold tracking-wide flex items-center'>
                                Abhyam Robotics institution of business and technology

                            </h3>
                            <div className='text-xs md:text-base text-neutral-300 dark:text-neutral-100 h-auto'>
                                Frontend Developer

                                <p className='h-fit text-neutral-500 max-w-md opacity-0 group-hover:opacity-80 duration-500 transition-all  group-hover:h-fit'>
                                    I learnt about react query and Nextjs with SEO stuffs and worked on real world projects.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
                <p className='text-sm font-semibold pt-2  text-neutral-400'>March 2025 - present</p>
            </div>
        </div>
    )
}

export default WorkedPlaces