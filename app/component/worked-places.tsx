import React from 'react'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

const WorkedPlaces = () => {
    return (
        <div className='flex  flex-col items-start mt-8'>
            <h2 className="text-2xl font-bold mb-4">Places i worked at</h2>
            <div className='flex w-full items-start  justify-between '>
                <Image className='p-2 bg-white rounded-full object-cover size-18' width={100} height={100} alt='aribt' src={'https://cmsback.e-aribt.com/uploads/aribt%20redesigned-ff9a-ef81.png'} />
                <div className='flex flex-col md:flex-row gap-4 px-6'>
                    <div className='flex flex-col group'>
                        <h3 className='font-bold tracking-wide flex items-center'>
                            Abhyam Robotics institution of business and technology

                            <span className='text-white opacity-0 group-hover:opacity-65 group-hover:translate-x-1 duration-600 transition-all'><ChevronRight className='size-6' /></span>
                        </h3>
                        <div className='text-neutral-800 dark:text-neutral-100 h-auto'>
                            Frontend Developer | Intern

                            <p className='h-12 max-w-md opacity-0 group-hover:opacity-80 duration-500 transition-all  group-hover:h-fit'>
                                I learnt about react query and Nextjs with SEO stuffs and worked on real world projects.
                            </p>
 
                        </div>
                    </div>
                <div>
                    <p className='text-neutral-400 text-sm'>March 2025 - present</p>
                </div>
                </div>
            </div>
        </div>
    )
}

export default WorkedPlaces