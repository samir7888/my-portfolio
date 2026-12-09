const About = [
  "Passionate Full Stack Developer building end-to-end web applications with Next.js, React, Node.js, PostgreSQL and Redis",
  "Over a year of professional experience as a Full Stack Developer, building scalable React, Next.js and Node.js applications with REST APIs, authentication and rate limiting",
  "Proficient in React, Next.js, TypeScript, Express.js, NestJS, Prisma, PostgreSQL, Redis, Docker, and modern development workflows",
  "Active hackathon participant with proven success - competed in two major hackathons and secured first place in one",
];
const AboutMe = () => {
  return (
    <div className="flex flex-col items-start mt-7">
      <h2 className="text-2xl font-bold mb-4">About me</h2>
      <div className="flex w-full items-center justify-between ">
        <div className="flex items-center gap-4">
          <div className="flex text-neutral-500  flex-col">
            {About.map((abt, i) => {
              return <li key={i}>{abt}</li>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
