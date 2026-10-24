import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, Github, Linkedin, Code2 } from "lucide-react";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("rohankumar041005@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 py-24 px-6 md:px-12 lg:px-20 pb-40 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">
          // Get In Touch
        </p>
        <p className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          Let's Connect
        </p>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base mt-3">
          I'm currently seeking Backend & Systems Engineering opportunities. My inbox is always open.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-2xl text-center shadow-lg relative overflow-hidden"
      >
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Internship & Engineering Roles
          </div>

          <div>
            <a
              href="mailto:rohankumar041005@gmail.com"
              className="inline-flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-semibold text-white hover:text-cyan-400 transition-colors break-all group"
            >
              <Mail className="text-cyan-400 shrink-0" size={26} />
              <span>rohankumar041005@gmail.com</span>
              <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 shrink-0 hidden sm:block" size={22} />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground hover:text-white hover:bg-white/10 transition-all"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? "Copied!" : "Copy Email"}</span>
            </button>

            <a
              href="tel:+917892547141"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground hover:text-white hover:bg-white/10 transition-all"
            >
              <Phone size={14} className="text-cyan-400" />
              <span>+91-7892547141</span>
            </a>

            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground">
              <MapPin size={14} className="text-cyan-400" />
              <span>Bengaluru, Karnataka</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 pt-6 border-t border-white/10">
            <a
              href="https://github.com/S-Rohan-Kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-white transition-colors"
            >
              <Github size={15} /> GitHub
            </a>
            <span className="text-neutral-700">•</span>
            <a
              href="https://www.linkedin.com/in/s-rohan-kumar-a1b59132b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-white transition-colors"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <span className="text-neutral-700">•</span>
            <a
              href="https://leetcode.com/u/S_Rohan_Kumar_04/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-white transition-colors"
            >
              <Code2 size={15} /> LeetCode
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
