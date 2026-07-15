import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/content';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 px-4 py-8 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-white/10 bg-slate-900/95 p-6 shadow-soft sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/10 p-2 text-slate-100 transition hover:bg-white/20"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className={`rounded-[24px] bg-gradient-to-br ${project.accent} p-[1px]`}>
              <div className="rounded-[23px] bg-slate-950/90 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Case Study</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200">
                    {project.category}
                  </span>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-6">
                    <p className="text-lg leading-8 text-slate-300">{project.description}</p>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Architecture</h4>
                      <ul className="mt-3 space-y-2 text-sm text-slate-300">
                        {project.architecture.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-400" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px]">
                        GitHub <ArrowUpRight size={16} />
                      </a>
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10">
                        Live Demo <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-5 rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Challenge</h4>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Learning</h4>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{project.learning}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Stack</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="rounded-full border border-white/10 bg-slate-800/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
