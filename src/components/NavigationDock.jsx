import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, FileText } from "lucide-react";

const dockItems = [
  { icon: Github, label: "GitHub", href: "https://github.com/S-Rohan-Kumar" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/s-rohan-kumar-a1b59132b/" },
  { icon: Mail, label: "Email", href: "mailto:rohankumar041005@gmail.com" },
  { icon: Code2, label: "LeetCode", href: "https://leetcode.com/u/S_Rohan_Kumar/" },
];

export const NavigationDock = () => {
  // Balanced spring: Fast but smooth
  const balancedSpring = { type: "spring", stiffness: 400, damping: 17 };

  // Define Variants to sync parent hover with child tooltip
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
    <div className="fixed bottom-6 inset-x-0 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl"
      >
        {dockItems.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center w-12 h-12 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/10 group"
            // Use 'whileHover' on the parent to trigger the named 'hover' variant in children
            whileHover="hover"
            initial="initial"
            variants={{
              hover: { scale: 1.2, y: -6 }
            }}
            transition={balancedSpring}
          >
            <item.icon size={20} />
            
            {/* Pop-up Tooltip synced to parent */}
            <motion.span 
              variants={tooltipVariants}
              className="absolute -top-12 left-1/2 px-3 py-1.5 text-[10px] font-medium text-white bg-neutral-900 border border-white/10 rounded-lg whitespace-nowrap pointer-events-none"
            >
              {item.label}
            </motion.span>
          </motion.a>
        ))}
        
        <div className="w-px h-8 bg-white/10 mx-1" />
        
        <motion.a
          href="https://drive.google.com/file/d/1nSfMCReQwwuJ7twmAnr-C-gqMR_9Zho-/view"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-white text-black hover:bg-neutral-200 shadow-lg group"
          whileHover="hover"
          initial="initial"
          variants={{
            hover: { scale: 1.2, y: -6 }
          }}
          transition={balancedSpring}
        >
          <FileText size={20} />
          
          <motion.span 
            variants={tooltipVariants}
            className="absolute -top-12 left-1/2 px-3 py-1.5 text-[10px] font-medium text-white bg-neutral-900 border border-white/10 rounded-lg whitespace-nowrap pointer-events-none"
          >
            Resume
          </motion.span>
        </motion.a>
      </motion.nav>
    </div>
  );
};

export default NavigationDock;