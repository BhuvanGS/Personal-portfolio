const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack marketplace with real-time inventory management, payment processing, and admin dashboard.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    year: "2024",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Interactive analytics platform with real-time data visualization and custom reporting tools.",
    tags: ["React", "TailwindCSS", "D3.js", "Node.js"],
    year: "2023",
  },
  {
    title: "Design System",
    description:
      "Comprehensive component library and design system documentation for enterprise clients.",
    tags: ["React", "Storybook", "TypeScript", "Figma"],
    year: "2023",
  },
  {
    title: "Mobile App",
    description:
      "Cross-platform mobile application with offline-first architecture and real-time sync.",
    tags: ["React Native", "Firebase", "Redux", "TypeScript"],
    year: "2022",
  },
  {
    title: "Content Management",
    description:
      "Headless CMS with rich content editing capabilities and multi-language support.",
    tags: ["Next.js", "MongoDB", "GraphQL", "Next.js"],
    year: "2022",
  },
  {
    title: "Social Network",
    description:
      "Full-featured social platform with user authentication, feeds, and real-time notifications.",
    tags: ["Express.js", "React", "WebSocket", "PostgreSQL"],
    year: "2021",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-foreground mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className="group bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all hover:bg-card/80"
            >
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {project.year}
                </p>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
