import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { useProjects } from "@/hooks/use-portfolio";

export default function Home() {
  const { data: projects, isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background selection:bg-black/5">
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-6">
        <div className="max-w-5xl mx-auto w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-lg md:text-xl font-medium text-muted-foreground mb-6">
              Hello, I'm Alex
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-tight tracking-tight mb-8">
              Creative<br />
              <span className="text-muted-foreground/30">Developer</span>.
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
              I craft minimal, user-centric digital experiences with a focus on motion, interaction, and clean code.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
          <ArrowDown className="w-4 h-4 text-muted-foreground animate-bounce" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-secondary/30">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div>
              {/* artistic portrait photography black and white */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
                alt="Profile"
                className="w-full aspect-[3/4] object-cover grayscale"
              />
            </div>
            <div>
              <h2 className="text-4xl font-display font-bold mb-8">About Me</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  With over 5 years of experience in frontend development, I specialize in building scalable web applications that prioritize performance and accessibility without sacrificing aesthetics.
                </p>
                <p>
                  My approach combines technical precision with a designer's eye. I believe that the best digital products feel invisible—they simply work, anticipating the user's needs at every step.
                </p>
                <p>
                  When I'm not coding, you can find me exploring brutalist architecture, shooting film photography, or brewing the perfect cup of coffee.
                </p>
              </div>
              
              <div className="flex gap-6 mt-12">
                <a href="#" className="p-3 bg-white border border-border hover:border-black transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white border border-border hover:border-black transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white border border-border hover:border-black transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">Selected Work</h2>
            <p className="text-muted-foreground text-lg">A collection of recent projects and experiments.</p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted aspect-[4/3] w-full mb-6" />
                  <div className="h-6 bg-muted w-3/4 mb-3" />
                  <div className="h-4 bg-muted w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
              {projects?.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        </div>

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's work together</h2>
              <p className="text-xl text-primary-foreground/60 max-w-xl mx-auto">
                Have a project in mind? I'm currently available for freelance work and open to new opportunities.
              </p>
            </div>

            <div className="bg-background text-foreground p-8 md:p-12 shadow-2xl">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Alex Developer. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="mailto:hello@example.com" className="hover:text-foreground transition-colors">hello@example.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
