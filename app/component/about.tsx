const highlights = [
  "Full Stack Developer building scalable web applications with Next.js, React, TypeScript, Node.js, PostgreSQL and Redis",
  "Designs REST APIs with NestJS and Express: validated DTOs, JWT authentication, rate limiting and OpenAPI documentation",
  "Owns features end to end: database schema, API, background jobs, UI, CI/CD and SEO",
  "Has shipped several production applications and maintains 80+ public repositories on GitHub",
  "Hackathon winner: competed in two major hackathons and secured first place in one",
];

const AboutMe = () => {
  return (
    <section className="flex flex-col items-start mt-4">
      <h2 className="text-2xl font-bold mb-4">About</h2>
      <ul className="flex flex-col gap-2 list-disc pl-5 text-neutral-500">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default AboutMe;
