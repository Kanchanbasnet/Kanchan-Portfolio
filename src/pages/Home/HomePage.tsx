import { useState } from "react"
import { motion } from "framer-motion"
import { Link } from "react-router"
import Seo from "../../components/Seo"
import ImageModal from "../../components/ImageModal"
import profileImg from "../../assets/images/image.png"

const HomePage = () => {
  const [isImageOpen, setIsImageOpen] = useState(false)

  return (
    <>
      <Seo
        title="Kanchan Basnet - Software Engineer"
        description="Software engineer who loves breaking things to understand how they work, finding patterns in chaos, and turning messes into something that makes sense."
        pathName=""
      />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-10 md:px-16 lg:px-20 py-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl w-full min-w-0 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-14 lg:gap-16"
        >
          <motion.button
            type="button"
            onClick={() => setIsImageOpen(true)}
            aria-label="View profile picture"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden shrink-0 border border-zinc-200 dark:border-white/10 shadow-2xl relative bg-zinc-100 dark:bg-[#1c1c1c] transition-colors duration-200 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
          >
            <img
              src={profileImg}
              alt="Kanchan Basnet"
              className="w-full h-full object-cover object-center"
            />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col items-center md:items-start text-center md:text-left w-full min-w-0 max-w-xl space-y-3.5 sm:space-y-4"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors duration-200">
              Hey, I'm Kanchan.
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-white/70 leading-relaxed font-light transition-colors duration-200">
              I am a software engineer who loves breaking things just to understand how they work. finding patterns in chaos, chasing good food, and exploring places i've never been.
            </p>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-white/70 leading-relaxed font-light transition-colors duration-200">
              basically, i turn messes into something that makes sense. or at least i try to.
            </p>
            <div className="pt-2 flex items-center gap-3 text-base sm:text-lg font-medium">
              <Link
                to="/projects"
                className="text-zinc-900 dark:text-white underline underline-offset-4 decoration-zinc-400 dark:decoration-white/40 hover:decoration-zinc-900 dark:hover:decoration-white transition-colors"
              >
                projects
              </Link>
              <span className="text-zinc-400 dark:text-white/40">·</span>
              <a
                href="mailto:kanchanbasnet.dev@gmail.com"
                className="text-zinc-900 dark:text-white underline underline-offset-4 decoration-zinc-400 dark:decoration-white/40 hover:decoration-zinc-900 dark:hover:decoration-white transition-colors"
              >
                say hi
              </a>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <ImageModal
        src={isImageOpen ? profileImg : null}
        alt="Kanchan Basnet"
        onClose={() => setIsImageOpen(false)}
      />
    </>
  )
}

export default HomePage

