const skillGroups = [
  {
    title: "Back end",
    skills: [
      "Node.js", "NestJS", "Express.js", "REST APIs", "JWT & Clerk auth",
      "Rate limiting", "Prisma", "Drizzle ORM", "PostgreSQL", "Redis", "BullMQ",
    ],
  },
  {
    title: "Front end",
    skills: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "React Query",
      "Framer Motion", "Chart.js / Recharts",
    ],
  },
  {
    title: "DevOps & tools",
    skills: ["Docker", "GitHub Actions CI/CD", "Turborepo", "Vercel", "Git"],
  },
  {
    title: "AI",
    skills: ["LLM integration", "RAG", "Google Gemini", "Pinecone", "LangChain"],
  },
];

const Skills = () => {
  return (
    <section className="flex flex-col items-start mt-10">
      <h2 className="text-2xl font-bold mb-4">Skills</h2>
      <div className="flex w-full flex-col gap-4">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2 font-semibold tracking-wide">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm dark:bg-neutral-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
