import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"

const Footer = () => {
  return (
    <motion.footer
      className="w-full py-5 sm:py-6 flex items-center justify-center gap-6 sm:gap-8 select-none mt-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <motion.a
        href="https://github.com/Kanchanbasnet"
        target="_blank"
        rel="noopener noreferrer"
        className="text-zinc-500 hover:text-zinc-900 dark:text-white/40 dark:hover:text-white transition-colors duration-200"
        whileHover={{ scale: 1.15, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="GitHub"
      >
        <Github className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.8} />
      </motion.a>
      <motion.a
        href="mailto:kanchanbasnet.dev@gmail.com"
        className="text-zinc-500 hover:text-zinc-900 dark:text-white/40 dark:hover:text-white transition-colors duration-200"
        whileHover={{ scale: 1.15, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Email"
      >
        <Mail className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.8} />
      </motion.a>
      <motion.a
        href="https://www.linkedin.com/in/kanchanbasnet01/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-zinc-500 hover:text-zinc-900 dark:text-white/40 dark:hover:text-white transition-colors duration-200"
        whileHover={{ scale: 1.15, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="LinkedIn"
      >
        <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.8} />
      </motion.a>
    </motion.footer>
  )
}

export default Footer
