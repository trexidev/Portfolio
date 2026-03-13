import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const projects = [
    {
      title: "Cybersecurity Lab",
      description: "A virtual environment for testing network vulnerabilities and penetration testing tools.",
      tags: ["Python", "Linux", "Nmap"],
      link: "#"
    },
    {
      title: "E-Football Stats Tracker",
      description: "A web app to track player performance and team statistics for mobile gaming.",
      tags: ["Next.js", "Tailwind", "Firebase"],
      link: "#"
    },
    {
      title: "Resume Architect",
      description: "A professional tool for creating ATS-friendly resumes for tech professionals.",
      tags: ["React", "TypeScript", "Vercel"],
      link: "#"
    }
  ];

  return (
    <main className="flex min-h-screen flex-col items-center pt-20 bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="py-24 max-w-3xl px-6 text-center">
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          Available for projects
        </span>
        <h1 className="mt-4 text-5xl md:text-7xl font-extrabold tracking-tight">
          Building digital products with <span className="text-blue-400">precision.</span>
        </h1>
        <p className="mt-6 text-lg text-slate-400 leading-relaxed">
          I'm a Cybersecurity student and Developer based in Nigeria. I specialize in building 
          secure, high-performance web applications.
        </p>
      </section>

      {/* Projects Grid Section */}
      <section className="w-full max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
          Featured Work <div className="h-[1px] w-full bg-slate-800" />
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}