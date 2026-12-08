import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageModal from '../../components/ImageModal';
import sqlAgentImg from '../../assets/images/sql-agent.png';
import ragChatbotImg from '../../assets/images/ragchatbot.png';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  githubLink: string;
  techStack: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'SQL Agent',
    description:
      'A natural-language SQL agent for querying a banking database in plain English. Translates user questions into SQL queries, executes them against PostgreSQL, and displays both the generated SQL and structured database results.',
    image: sqlAgentImg,
    githubLink: 'https://github.com/Kanchanbasnet/sql-agent',
    techStack: ['Python', 'FastAPI', 'LangGraph', 'Groq', 'PostgreSQL', 'Streamlit'],
  },
  {
    id: 2,
    title: 'RAG Chatbot',
    description:
      'A retrieval-augmented conversational chatbot with user authentication, persistent chat history, and source-grounded answers. Supports multi-turn conversations, structured markdown responses, and expandable source citations.',
    image: ragChatbotImg,
    githubLink: 'https://github.com/Kanchanbasnet/chatbot',
    techStack: ['Python', 'Streamlit', 'RAG', 'LLM'],
  },
];

const ProjectCards = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-5xl min-w-0 mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="min-w-0 flex"
            >
              <Card className="w-full min-w-0 overflow-hidden border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 backdrop-blur-md shadow-2xl rounded-2xl transition-all duration-300 flex flex-col p-0">
                <button
                  type="button"
                  onClick={() => setSelectedImage({ src: project.image, alt: project.title })}
                  aria-label={`View ${project.title} screenshot`}
                  className="relative h-[180px] sm:h-[210px] w-full overflow-hidden group bg-zinc-950 shrink-0 cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

              <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-zinc-900 dark:text-white tracking-tight transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-4 break-words transition-colors">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="bg-zinc-100 dark:bg-zinc-800/80 text-xs sm:text-sm font-medium py-1 px-2.5 sm:px-3 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="mt-auto pt-1 flex items-center">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 py-2.5 px-4 rounded-lg shadow-sm transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                  >
                    <Github className="w-4 h-4 shrink-0" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>

      <ImageModal
        src={selectedImage?.src ?? null}
        alt={selectedImage?.alt ?? ''}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};

export default ProjectCards;


