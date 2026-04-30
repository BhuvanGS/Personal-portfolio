const skillCategories = [
  {
    category: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "HTML/CSS",
      "JavaScript",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "GraphQL",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "Prisma", "SQL"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker", "Git", "AWS", "CI/CD", "GitHub Actions", "Linux"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-foreground mb-12">
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((group, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground border-b border-primary/30 pb-3">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill, skillIdx) => (
                  <li
                    key={skillIdx}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-card border border-border rounded-xl">
          <p className="text-center text-muted-foreground">
            I&apos;m constantly learning and exploring new technologies to stay
            at the forefront of web development. Always excited about modern
            frameworks, best practices, and innovative solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
