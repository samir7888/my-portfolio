import React from 'react'
import Image from 'next/image'

interface Experience {
    company: string,
    role: string,
    description: string,
    logo: string,
    duration: string
}

const Experiences = [
    {
        company: 'Abhyam Robotics institution of business and technology',
        role: 'Frontend Developer',
        description: 'I learnt about react query and Nextjs with SEO stuffs and worked on real world projects.',
        logo: 'https://cmsback.e-aribt.com/uploads/aribt%20redesigned-ff9a-ef81.png',
        duration: 'March 2025 - February 2026'
    },
    {
        company: "BAALVION INDUSTRIES PRIVATE LIMITED",
        role: 'Co-Founder - Frontend Developer',
        description: 'I am currently working as a frontend developer at Baalvion, where I am responsible for developing and maintaining the user interface of more than 5 web applications. I collaborate with the design and backend teams to create seamless and responsive user experiences.',
        logo: '/baalvion.jpg',
        duration: 'March 2026 - present'
    }
]
const WorkedPlaces = () => {
    return (
        <section className='flex  flex-col items-start mt-8'>
            <h2 className="text-2xl font-bold mb-4">Places i worked at</h2>
            <div className='flex flex-col gap-4 items-start justify-between '>
                {
                    Experiences.map((experience, index) => (
                        <SignalWorkedPlaceCard {...experience} key={index} />
                    ))
                }
            </div>
        </section>
    )
}

export default WorkedPlaces



function SignalWorkedPlaceCard({ company, description, duration, logo, role }: Experience) {
    return (
        <div className='flex w-full justify-between'>
            <div className='flex items-start'>

                <Image className='p-2 bg-white rounded-full object-cover size-12 md:size-16' width={50} height={50} alt='aribt' src={logo} />
                <div className='flex justify-between gap-2 px-3 items-start'>
                    <div className='flex flex-col group'>
                        <h3 className=' w-full font-bold tracking-wide flex items-center'>
                            {company}

                        </h3>
                        <div className='text-xs md:text-base text-foreground/80 dark:text-neutral-100 h-auto'>
                            {role}

                            <p className='h-fit text-foreground/70 max-w-md opacity-0 group-hover:opacity-80 duration-500 transition-all  group-hover:h-fit'>
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <p className='text-sm font-semibold pt-2  text-neutral-400'>{duration}</p>

        </div>
    )
}