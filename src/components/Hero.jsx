import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";

const easeOut = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export const Hero = () => {
  const { scrollY } = useScroll();
  const opacityParallax = useTransform(scrollY, [0, 400], [1, 0.3]);

  return (
    <section className="relative z-10 min-h-[82vh] flex items-center pt-28 pb-20 overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{ opacity: opacityParallax }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Bio & Intro */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-950/30 border border-cyan-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Backend & Systems Roles
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-mono">
                <MapPin size={12} className="text-cyan-400" /> Bengaluru, India
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
            >
              Hi, I'm <span className="text-white">S Rohan Kumar</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-medium text-muted-foreground">
              <span className="text-white">Backend Software Engineer</span>
              <span className="text-cyan-400/80">•</span>
              <span className="text-white">Distributed Systems</span>
              <span className="text-cyan-400/80">•</span>
              <span className="text-cyan-400 font-medium">DevOps</span>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              Passionate Computer Science student at <span className="text-white font-medium">Bangalore Institute of Technology</span> (CGPA <span className="text-cyan-400 font-mono font-semibold">9.39</span>, LeetCode <span className="text-cyan-400 font-mono font-semibold">1750</span>). I specialize in high-performance backend systems, building distributed key-value caches with consistent hashing, database query engines from scratch, and cloud-native infrastructure.
            </motion.p>

            {/* View Projects CTA */}
            <motion.div variants={itemVariants} className="pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-all shadow-md active:scale-95 group"
              >
                <span>View Projects</span>
                <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Profile Image */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative group"
            >
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-[2.5rem] bg-neutral-900 border border-white/15 overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  src="/my-photo.jpg"
                  alt="S Rohan Kumar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{ opacity: useTransform(scrollY, [0, 150], [1, 0]) }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/60 pointer-events-none"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-4 h-7 rounded-full border border-white/20 flex justify-center pt-1"
        >
          <div className="w-1 h-1.5 rounded-full bg-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
