import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, FileText } from "lucide-react";

const dockItems = [
  { icon: Github, label: "GitHub", href: "https://github.com/S-Rohan-Kumar" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/s-rohan-kumar-a1b59132b/" },
  { icon: Code2, label: "LeetCode (1750)", href: "https://leetcode.com/u/S_Rohan_Kumar_04/" },
  { icon: Mail, label: "Email", href: "mailto:rohankumar041005@gmail.com" },
];

export const NavigationDock = () => {
  const balancedSpring = { type: "spring", stiffness: 400, damping: 17 };

  const tooltipVariants = {
    initial: { opacity: 0, y: 10, x: "-50%" },
    hover: { 
      opacity: 1, 
      y: 0, 
      x: "-50%",
      transition: { duration: 0.2, ease: "easeOut" } 
    }
  };

  return (
    <div className="fixed bottom-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-neutral-950/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
      >
        {dockItems.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:text-white hover:bg-white/10 group transition-colors"
            whileHover="hover"
            initial="initial"
            variants={{
              hover: { scale: 1.15, y: -4 }
            }}
            transition={balancedSpring}
          >
            <item.icon size={19} />
            
            <motion.span 
              variants={tooltipVariants}
              className="absolute -top-11 left-1/2 px-2.5 py-1 text-[11px] font-mono text-white bg-neutral-900 border border-white/15 rounded-md shadow-xl whitespace-nowrap pointer-events-none"
            >
              {item.label}
            </motion.span>
          </motion.a>
        ))}
        
        <div className="w-px h-6 bg-white/15 mx-1" />
        
        <motion.a
          href="/Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 shadow-md group transition-all"
          whileHover="hover"
          initial="initial"
          variants={{
            hover: { scale: 1.05, y: -2 }
          }}
          transition={balancedSpring}
        >
          <FileText size={16} />
          <span>Resume</span>
          
          <motion.span 
            variants={tooltipVariants}
            className="absolute -top-11 left-1/2 px-2.5 py-1 text-[11px] font-mono text-white bg-neutral-900 border border-white/15 rounded-md shadow-xl whitespace-nowrap pointer-events-none"
          >
            View PDF
          </motion.span>
        </motion.a>
      </motion.nav>
    </div>
  );
};

export default NavigationDock;
