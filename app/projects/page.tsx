export default function Projects() {
  const projects = [
    {
      title: "PROJECT ZERO",
      description: "A high-performance minimalist framework for modern web applications.",
      link: "#"
    },
    {
      title: "VIBE ARCHIVE",
      description: "A curated collection of design inspiration and technical resources.",
      link: "#"
    },
    {
      title: "STRIPPED UI",
      description: "A design system focused on extreme simplicity and accessibility.",
      link: "#"
    }
  ];

  return (
    <div className="flex flex-col space-y-12">
      <section className="space-y-8">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">SELECTED WORKS</h1>
        <p className="text-xl md:text-2xl max-w-xl leading-relaxed">
          A collection of projects that define my approach to design and development.
        </p>
      </section>

      <section className="grid gap-16 md:gap-24 pt-12 border-t border-black/5">
        {projects.map((project, index) => (
          <div key={index} className="group flex flex-col space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter group-hover:text-accent transition-colors">
              {project.title}
            </h2>
            <p className="text-lg md:text-xl max-w-xl text-black/70 leading-relaxed">
              {project.description}
            </p>
            <a 
              href={project.link} 
              className="inline-flex font-heading font-bold text-lg tracking-widest uppercase border-b-2 border-black hover:border-accent hover:text-accent transition-all w-fit"
            >
              VIEW PROJECT
            </a>
          </div>
        ))}
      </section>
    </div>
  );
}
