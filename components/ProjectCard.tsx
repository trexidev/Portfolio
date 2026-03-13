interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export default function ProjectCard({ title, description, tags, link }: ProjectProps) {
  return (
    <div className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-blue-500/50 transition-all">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-400 text-sm mb-4 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <a 
        href={link} 
        target="_blank" 
        className="text-sm font-semibold text-white group-hover:text-blue-400 flex items-center gap-2"
      >
        View Project <span>→</span>
      </a>
    </div>
  );
}