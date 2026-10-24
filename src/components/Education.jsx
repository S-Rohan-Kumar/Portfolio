import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="relative z-10 py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">// Background</p>
        <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">Education</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="p-6 md:p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-sm"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white">Bangalore Institute of Technology</h3>
              <p className="text-sm text-muted-foreground">Bachelor of Engineering in Computer Science and Engineering</p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs font-mono text-muted-foreground">2024 – Expected 2028</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-950/30 border border-cyan-500/30 text-cyan-300">
              CGPA: 9.39 / 10
            </span>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <BookOpen size={14} />
            <span>Relevant Coursework</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Data Structures & Algorithms",
              "Object-Oriented Programming (OOP)",
              "Database Management Systems (DBMS)",
              "Operating Systems",
              "Computer Networks",
            ].map((course) => (
              <span
                key={course}
                className="px-3 py-1 text-xs font-mono text-neutral-300 bg-white/[0.03] border border-white/5 rounded-lg"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs font-mono text-muted-foreground/80">
          <Award size={14} className="text-cyan-400" />
          <span>Consistently maintained top academic percentile</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
