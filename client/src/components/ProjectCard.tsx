import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-muted mb-6">
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />
        
        {/* Descriptive alt for stock image usage */}
        {/* modern minimalist web design project screenshot */}
        <img
          src={project.imageUrl || "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80"}
          alt={project.title}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-black hover:text-white"
        >
          <ArrowUpRight className="w-5 h-5" />
        </a>
      </div>

      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-xl font-display font-semibold group-hover:text-primary/70 transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
