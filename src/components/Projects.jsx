import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

// Matches the exact project data from your original grid
const projects = [
  {
    title: "Scamazon",
    description: "A full-stack premium e-commerce platform featuring dynamic product search, pagination, a comprehensive admin dashboard, and secure PayPal checkout.",
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/S-Rohan-Kumar/Scamazon",
    liveUrl: "https://scamazon-drkx.onrender.com",
  },
  {
    title: "CeniDiary",
    description: "CeniDiary is a high-performance, full-stack MERN application built for cinema enthusiasts. It combines the extensive TMDB database with social features, enabling users to track watch history, curate collections, write reviews, follow friends, and discover their next favorite film.",
    tech: ["React", "TailwindCSS", "Javascript"],
    githubUrl: "https://github.com/S-Rohan-Kumar/CeniDiary-V2",
    liveUrl: "https://ceni-diary-v2.vercel.app/",
  },
  {
    title: "Binary Tree Visualizer",
    description: "Interactive web tool using HTML Canvas to visualize QuickSort, MergeSort, and Tree traversals with step-by-step logic.",
    tech: ["HTML5 Canvas", "JavaScript", "CSS"],
    githubUrl: "https://github.com/S-Rohan-Kumar/Binary-Search-Tree-Visualizer",
    liveUrl: "https://s-rohan-kumar.github.io/Binary-Search-Tree-Visualizer/",
  },
  {
    title: "ErrorPad",
    description: "A lightweight, collaborative notepad application that lets users create, save, and share text pads instantly via URLs with zero authentication required.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/PRERAN001/errorpad",
    liveUrl: "https://errorpad.vercel.app/",  
  },
  {
    title: "7th Sense: AI Assistive Vision",
    description: "A real-time assistive digital guide for the visually impaired that integrates YOLOv8 object detection, Google Gemini generative AI, and spatial audio for environmental awareness and voice navigation.",
    tech: ["Python", "YOLOv8", "OpenCV", "Google Gemini", "OpenRouteService"],
    githubUrl: "https://github.com/S-Rohan-Kumar/7th-sense",
    liveUrl: "", 
}
];

const ProjectCard = ({ title, description, tech, githubUrl, liveUrl, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ 
      duration: 0.6, 
      delay: index * 0.15, 
      ease: [0.16, 1, 0.3, 1] // Original easeOut logic
    }}
    className="glass-card p-6 md:p-8 flex flex-col h-full border border-white/10 bg-muted/5 rounded-2xl group hover:border-white/20 transition-all"
  >
    <div className="flex items-start justify-between mb-4">
      <span className="font-mono text-xs text-muted-foreground/50">0{index + 1}</span>
      <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse" />
    </div>
    
    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
      {title}
    </h3>
    
    <p className="text-muted-foreground leading-relaxed mb-6 flex-grow text-sm md:text-base">
      {description}
    </p>
    
    <div className="flex flex-wrap gap-2 mb-8">
      {tech.map((t) => (
        <span key={t} className="px-2 py-1 text-[10px] font-mono text-muted-foreground/70 bg-muted/30 rounded border border-white/5 uppercase tracking-wider">
          {t}
        </span>
      ))}
    </div>
    
    <div className="flex gap-3 pt-4 border-t border-white/10">
      <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium border border-white/10 rounded-lg hover:bg-white hover:text-black transition-all">
        <Github size={16} /> Code
      </a>
      <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium border border-white/10 rounded-lg hover:bg-white hover:text-black transition-all">
        <ExternalLink size={16} /> Demo
      </a>
    </div>
  </motion.article>
);

export const Projects = () => (
  <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      className="mb-12"
    >
      <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">Portfolio</h2>
      <p className="text-3xl md:text-4xl font-semibold text-foreground">Featured Projects</p>
    </motion.div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((p, i) => <ProjectCard key={p.title} {...p} index={i} />)}
    </div>
  </section>
);

export default Projects;
