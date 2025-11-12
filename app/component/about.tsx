const About = [
  "Passionate Frontend Developer specializing in modern web technologies and user experience design",
  "Over a year of professional experience as a Frontend Developer intern, building scalable React and Next.js applications",
  "Proficient in React, Next.js, Framer Motion, Express.js, NestJS, Docker, and modern development workflows",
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
