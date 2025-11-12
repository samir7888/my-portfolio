const About = [
    "i am frontend devloper",
    "i have worked(intern) as frontend developer(react,next) for more than a year",
    "i have skills on react,nextjs,motion,express,nest,docker etc",
    "i have participated into two hackathons also won one."
]
const AboutMe = () => {
    return (
        <div className='flex flex-col items-start mt-7'>
            <h2 className="text-2xl font-bold mb-4">About me</h2>
            <div className='flex w-full items-center justify-between '>
                <div className='flex items-center gap-4'>
                    <div className='flex text-neutral-500  flex-col'>
                        {
                            About.map((abt, i) => {
                                return (
                                    <li key={i}>
                                        {abt}
                                    </li>
                                )
                            })
                        }
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AboutMe