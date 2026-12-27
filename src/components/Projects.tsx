import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
export const Projects = () => {
  return <section id="projects" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Projects</span>
          </h2>
          
        </div>

        <div className={`grid gap-8 ${projects.length === 1 ? "max-w-2xl mx-auto" : "md:grid-cols-2"}`}>
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>;
};