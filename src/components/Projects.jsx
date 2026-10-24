import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";

const mainProjects = [
  {
    title: "Distributed Cache",
    period: "Aug 2026",
    tag: "Distributed Systems",
    description:
      "A distributed, in-memory key-value cache built completely from scratch featuring consistent hashing, replication, and node failure detection.",
    bullets: [
      "Custom LRU+TTL eviction, consistent hashing with virtual nodes, data replication, and heartbeat-based node failure detection across independent Node.js processes.",
      "Achieved only 40% key remapping when scaling 3→4 nodes via consistent hashing (versus near-total reshuffling under naive modulo hashing).",
      "Load-tested with autocannon: ~2,400 req/sec reads (p99 35ms), ~1,170 req/sec replicated writes (p99 147ms) with a live React monitoring dashboard.",
    ],
    tech: ["TypeScript", "Node.js", "Express", "React", "Consistent Hashing"],
    githubUrl: "https://github.com/S-Rohan-Kumar/distributed-cache",
    liveUrl: "https://distributed-cache-ten.vercel.app/",
  },
  {
    title: "Nexus IDE",
    period: "Jun – Jul 2026",
    tag: "AI Developer Tooling",
    description:
      "In-browser AI coding sandbox running an isolated Node.js runtime via WebAssembly with zero server VMs, paired with an autonomous multi-model coding agent.",
    bullets: [
      "Built with StackBlitz WebContainers to run a sandboxed Node.js environment directly in the browser using WebAssembly.",
      "Engineered an autonomous AI build agent featuring an 8-model fallback chain that writes code files and runs terminal commands autonomously.",
      "Implemented Fill-in-the-Middle (FIM) inline code completion in Monaco Editor with AbortController cancellation; added MongoDB/Prisma cloud sync & OAuth.",
    ],
    tech: ["Next.js", "TypeScript", "WebContainers", "Monaco Editor", "Prisma", "MongoDB"],
    githubUrl: "https://github.com/S-Rohan-Kumar/Nexus-IDE",
    liveUrl: "https://nexus-ide-omega.vercel.app/",
  },
  {
    title: "csvql",
    period: "Sep 2026",
    tag: "Query Engine & CLI",
    description:
      "A complete SQL query engine built from scratch for CSV/JSON datasets with zero external database dependencies, published globally to npm.",
    bullets: [
      "Engineered tokenizer, recursive-descent parser, AST query planner, and executor supporting SELECT, WHERE, and GROUP BY with aggregation functions.",
      "Implemented efficient hash-based GROUP BY aggregation (COUNT, SUM, AVG) and multi-condition WHERE filtering; fully unit-tested with Jest.",
      "Published as a global CLI tool on the npm registry (csvql-cli) with thorough documentation of SQL grammar subsets.",
    ],
    tech: ["TypeScript", "Node.js", "Jest", "CLI / npm", "AST Parsing", "SQL Engine"],
    githubUrl: "https://github.com/S-Rohan-Kumar/csvql",
    liveUrl: "https://www.npmjs.com/package/csvql-cli",
    demoLabel: "npm Package",
  },
];

const additionalProjects = [
  {
    title: "Scamazon",
    category: "Full Stack E-Commerce",
    description: "Full-stack e-commerce platform with dynamic product filtering, admin dashboard, inventory management, and PayPal payment checkout.",
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/S-Rohan-Kumar/Scamazon",
    liveUrl: "https://scamazon-drkx.onrender.com",
  },
  {
    title: "CeniDiary",
    category: "Cinema Social Platform",
    description: "Full-stack film journaling platform integrating TMDB API, enabling watch-history logging, reviews, watchlist sharing, and user followings.",
    tech: ["React", "Tailwind CSS", "JavaScript", "TMDB API"],
    githubUrl: "https://github.com/S-Rohan-Kumar/CeniDiary-V2",
    liveUrl: "https://ceni-diary-v2.vercel.app/",
  },
  {
    title: "7th Sense: AI Assistive Vision",
    category: "AI & Computer Vision",
    description: "Assistive navigation guide for the visually impaired utilizing YOLOv8 object detection, Google Gemini generative AI, and spatial audio cues.",
    tech: ["Python", "YOLOv8", "OpenCV", "Google Gemini"],
    githubUrl: "https://github.com/S-Rohan-Kumar/7th-sense",
    liveUrl: "https://github.com/S-Rohan-Kumar/7th-sense",
  },
  {
    title: "Binary Tree Visualizer",
    category: "Algorithms & Canvas",
    description: "Interactive canvas web tool visualizing QuickSort, MergeSort, and Binary Search Tree traversals with step-by-step educational animations.",
    tech: ["HTML5 Canvas", "JavaScript", "CSS"],
    githubUrl: "https://github.com/S-Rohan-Kumar/Binary-Search-Tree-Visualizer",
    liveUrl: "https://s-rohan-kumar.github.io/Binary-Search-Tree-Visualizer/",
  },
  {
    title: "ErrorPad",
    category: "Real-time Collaboration",
    description: "Lightweight, collaborative notepad application that lets users create, save, and share text pads instantly via shareable URLs.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/PRERAN001/errorpad",
    liveUrl: "https://errorpad.vercel.app/",
  },
];

export const Projects = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">// Portfolio</p>
        <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">Featured Projects</p>
      </motion.div>

      {/* Main Project Cards - Matte black with precision accents */}
      <div className="space-y-8">
        {mainProjects.map((p, idx) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -3 }}
            className="p-6 md:p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 group shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground/60">0{idx + 1}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-500/20">
                    {p.tag}
                  </span>
                </div>
                <span className="text-xs font-mono text-muted-foreground/60">{p.period}</span>
              </div>

              <h3 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-3">
                {p.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {p.description}
              </p>

              {/* Bullet Points with crisp accent checkmark */}
              <div className="space-y-2.5 mb-6">
                {p.bullets.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="flex items-start gap-2.5 text-xs md:text-sm text-neutral-300"
                  >
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </motion.div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[11px] font-mono text-muted-foreground/80 bg-white/[0.03] rounded border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions: Code & Live Demo */}
            <div className="flex items-center gap-3 pt-5 border-t border-white/10">
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium border border-white/10 rounded-xl hover:bg-white hover:text-black transition-all active:scale-95 shadow-sm"
              >
                <Github size={15} /> Source Code
              </a>
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium border border-white/10 rounded-xl hover:bg-white hover:text-black transition-all active:scale-95 shadow-sm"
                >
                  <ExternalLink size={15} className="text-cyan-400" /> {p.demoLabel || "Live Demo"}
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Expand More Projects Button */}
      <div className="mt-12 text-center">
        <button
          onClick={() => setShowMore(!showMore)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground hover:text-white hover:bg-white/10 transition-all active:scale-95"
        >
          <Sparkles size={14} className="text-cyan-400" />
          {showMore ? "Show Less" : "View More Projects (5)"}
        </button>
      </div>

      {/* Additional Projects Grid */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden mt-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalProjects.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">{p.category}</span>
                    <h4 className="text-lg font-semibold text-white mt-1 mb-2">{p.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {p.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 text-[10px] font-mono text-muted-foreground bg-white/5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-white/5">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium border border-white/10 rounded-lg hover:bg-white hover:text-black transition-all"
                    >
                      <Github size={13} /> Code
                    </a>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium border border-white/10 rounded-lg hover:bg-white hover:text-black transition-all"
                      >
                        <ExternalLink size={13} /> Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
