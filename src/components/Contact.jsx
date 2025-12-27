import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 md:px-12 lg:px-20 pb-36">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-center"
        >
          GET IN TOUCH
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="faux-glass rounded-2xl p-6 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Connect
          </h2>

          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <a
            href="mailto:rohankumar041005@gmail.com"
            className="inline-flex items-center justify-center gap-2 md:gap-3 group max-w-full"
          >
            <Mail className="text-cyan-400 shrink-0" size={24} />
            <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-cyan-400 group-hover:underline underline-offset-4 transition-all break-all sm:break-normal">
              rohankumar041005@gmail.com
            </span>
            <ArrowUpRight className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:block" size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;