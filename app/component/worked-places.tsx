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
        role: 'Full Stack Developer (Intern)',
        description: 'I built the institution\'s public website end-to-end with Next.js, React and Tailwind CSS, and developed Node.js API endpoints with validation and rate limiting backed by PostgreSQL and Redis. I also learnt React Query and Next.js SEO practices while working on real-world projects.',
        logo: 'https://cmsback.e-aribt.com/uploads/aribt%20redesigned-ff9a-ef81.png',
        duration: 'March 2025 - February 2026'
    },
    {
        company: "BAALVION INDUSTRIES PRIVATE LIMITED",
        role: 'Full Stack Developer',
        description: 'I am currently working as a full stack developer at Baalvion, where I own the development of more than 5 web applications from database to UI. I design REST API endpoints with Node.js (NestJS/Express), model data in PostgreSQL with Prisma, add rate limiting, use Redis for caching and background job queues, and build responsive Next.js interfaces. I collaborate closely with the design team to ship features.',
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
