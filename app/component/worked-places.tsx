import React from 'react'
import Image from 'next/image'

interface Experience {
    company: string,
    role: string,
    points: string[],
    logo: string,
    duration: string
}

const Experiences: Experience[] = [
    {
        company: 'BAALVION INDUSTRIES PRIVATE LIMITED',
        role: 'Full Stack Developer',
        duration: 'March 2026 - Present',
        logo: '/baalvion.jpg',
        points: [
            'Own the development of 5+ web applications from database schema and API design to UI, deployment and monitoring.',
            'Design REST API endpoints with Node.js (NestJS/Express) using validated DTOs, JWT authentication and role-based access control.',
            'Model data in PostgreSQL with Prisma: schemas, migrations, indexes and optimised queries.',
            'Implement rate limiting and request throttling to protect public and authenticated endpoints.',
            'Use Redis for caching and BullMQ job queues (e-mails, scheduled tasks) to cut response times and database load.',
            'Build responsive Next.js, React and TypeScript interfaces, and ship with Docker and GitHub Actions CI/CD.',
        ],
    },
    {
        company: 'Abhyam Robotics Institution of Business and Technology (ARIBT)',
        role: 'Full Stack Developer (Intern)',
        duration: 'March 2025 - February 2026',
        logo: 'https://cmsback.e-aribt.com/uploads/aribt%20redesigned-ff9a-ef81.png',
        points: [
            "Built the institution's public website end to end with Next.js, React, Tailwind CSS and GSAP, with validated forms (React Hook Form + Zod).",
            'Developed Node.js API endpoints with input validation, error handling and basic rate limiting.',
            'Designed PostgreSQL data storage and used Redis caching for frequently accessed content.',
            'Applied React Query and Next.js SEO practices (metadata, sitemaps, SSR/SSG) on real-world projects.',
        ],
    },
]
const WorkedPlaces = () => {
    return (
        <section className='flex  flex-col items-start mt-8'>
            <h2 className="text-2xl font-bold mb-4">Work Experience</h2>
            <div className='flex w-full flex-col gap-8 items-start'>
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



function SignalWorkedPlaceCard({ company, points, duration, logo, role }: Experience) {
    return (
        <article className='flex w-full gap-3'>
            <Image className='p-2 bg-white rounded-full object-cover size-12 md:size-16 shrink-0' width={50} height={50} alt={company} src={logo} />
            <div className='flex flex-col w-full'>
                <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-1'>
                    <div>
                        <h3 className='font-bold tracking-wide'>{role}</h3>
                        <p className='text-foreground/80 dark:text-neutral-100'>{company}</p>
                    </div>
                    <p className='text-sm font-semibold text-neutral-400 md:whitespace-nowrap'>{duration}</p>
                </div>
                <ul className='mt-2 list-disc pl-5 text-sm text-neutral-500 flex flex-col gap-1'>
                    {points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            </div>
        </article>
    )
}
