import { motion } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const Hero = () => {
  return (
    <section className="relative z-10 min-h-[60vh] flex items-center pt-16 md:pt-24">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 items-center"
        >
          <div className="md:col-span-3 space-y-6">
            <motion.h1 variants={item} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              S Rohan Kumar
            </motion.h1>
            <motion.p variants={item} className="text-lg md:text-xl font-medium text-muted-foreground">
              <span className="text-foreground">Full Stack Developer</span>
              <span className="mx-3 text-muted-foreground/50">|</span>
              <span className="text-foreground">DSA Enthusiast</span>
            </motion.p>
            <motion.p variants={item} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Passionate Computer Science student with a strong foundation in <span className="text-accent">C++</span>, <span className="text-accent">Web Development</span>, and <span className="text-accent">DSA</span>.I am dedicated to building
              innovative, real-world projects.
            </motion.p>
          </div>
          <motion.div variants={item} className="md:col-span-2 flex justify-center md:justify-end">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] bg-muted/20 border-2 border-foreground/30 overflow-hidden flex items-center justify-center">
              <img src="/my-photo.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;