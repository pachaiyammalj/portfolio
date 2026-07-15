import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  ChartColumnBig,
  CircleCheckBig,
  Code2,
  Cpu,
  Database,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Stars,
  TrendingUp,
  UserRound,
  Workflow,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useEffect, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { ProjectModal } from './components/ProjectModal';
import { SectionTitle } from './components/SectionTitle';
import { ThemeToggle } from './components/ThemeToggle';
import {
  aboutStats,
  achievements,
  certifications,
  contactLinks,
  educationEntries,
  experiences,
  heroRoles,
  projects,
  skillGroups,
} from './data/content';
import type { ProjectItem } from './data/content';

type ThemeMode = 'dark' | 'light';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeRole, setActiveRole] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme') as ThemeMode | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveRole((current) => (current + 1) % heroRoles.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? (scrollTop / height) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 600);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    document.title = 'Pachaiyammal J | AI & Data Science Engineer';
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }, publicKey);
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300">
      <div className="fixed left-0 top-0 z-[80] h-1 w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500" style={{ width: `${scrollProgress}%` }} />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#hero" className="text-lg font-semibold tracking-[0.25em] text-slate-50">
            PJ.
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main>
        <section id="hero" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.3),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(139,92,246,0.25),_transparent_33%),linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(2,6,23,0.9))]" />
          <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[linear-gradient(120deg,_rgba(255,255,255,0.09),_transparent_60%)] blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200">
                <Sparkles size={16} />
                Available for impactful opportunities in 2026
              </div>
              <p className="text-lg font-medium uppercase tracking-[0.35em] text-slate-400">Hello, I’m</p>
              <h1 className="mt-4 text-4xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                Pachaiyammal J
              </h1>
              <div className="mt-4 flex min-h-[3rem] items-center text-2xl font-semibold text-slate-100 sm:text-3xl lg:text-4xl">
                <span className="mr-3 text-cyan-400">{heroRoles[activeRole]}</span>
                <span className="h-7 w-[2px] animate-pulse bg-cyan-400" />
              </div>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                I build practical AI solutions, analytics experiences, and scalable software products with a strong focus on clarity, performance, and measurable outcomes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#resume" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px]">
                  <Download size={16} />
                  Download Resume
                </a>
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/20">
                  View Projects
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                {contactLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-2 transition hover:border-cyan-400/40 hover:text-white">
                    {link.icon === 'github' ? <FaGithub size={16} /> : link.icon === 'linkedin' ? <FaLinkedin size={16} /> : <Mail size={16} />}
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
              <div className="absolute inset-0 -z-10 rounded-[36px] bg-gradient-to-br from-sky-500/30 via-cyan-500/20 to-violet-500/30 blur-3xl" />
              <div className="rounded-[36px] border border-white/10 bg-slate-900/70 p-6 shadow-soft backdrop-blur-xl sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Profile snapshot</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Fresher with momentum</h2>
                  </div>
                  <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300">
                    <BrainCircuit size={22} />
                  </div>
                </div>

                <div className="mt-8 rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-600 text-xl font-semibold text-white">
                      PJ
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-white">Pachaiyammal J</p>
                      <p className="text-sm text-slate-400">AI & Data Science Engineer</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-cyan-300">
                        <Code2 size={16} />
                        <span className="text-sm font-semibold">Core strength</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-300">Turning data, ML, and software thinking into polished, business-ready products.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-violet-300">
                        <ChartColumnBig size={16} />
                        <span className="text-sm font-semibold">Impact focus</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-300">Building solutions that are useful, efficient, and clear for real users and teams.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <SectionTitle eyebrow="About me" title="A thoughtful engineer with depth and direction." description="I bring a strong blend of AI, analytics, software development, and communication skills to every project I touch." />

            <div className="mt-10 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
              <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-600 text-2xl font-semibold text-white">
                  PJ
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">Driven by curiosity and execution</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  I am a fresher who enjoys solving real-world problems through data-driven thinking and modern engineering practices. My experience spans internships, machine learning experiments, web development, and analytical storytelling that translates technical work into useful business value.
                </p>
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  <div className="flex items-start gap-3"><MapPin size={16} className="mt-1 text-cyan-400" /><span>Chennai, Tamil Nadu, India</span></div>
                  <div className="flex items-start gap-3"><GraduationCap size={16} className="mt-1 text-cyan-400" /><span>B.Tech Artificial Intelligence and Data Science • Arunai Engineering College</span></div>
                  <div className="flex items-start gap-3"><Stars size={16} className="mt-1 text-cyan-400" /><span>CGPA 8.28 • Graduating 2026</span></div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
                  <div className="flex items-center gap-3 text-cyan-300">
                    <UserRound size={18} />
                    <span className="text-sm font-semibold uppercase tracking-[0.25em]">Career goal</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    Create solutions that are thoughtful, technically strong, and genuinely useful to people across industries.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
                  <div className="flex items-center gap-3 text-violet-300">
                    <Workflow size={18} />
                    <span className="text-sm font-semibold uppercase tracking-[0.25em]">My journey</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    I have built both technical depth and communication strength through internships, projects, and continuous learning.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 sm:col-span-2">
                  <div className="flex items-center gap-3 text-emerald-300">
                    <TrendingUp size={18} />
                    <span className="text-sm font-semibold uppercase tracking-[0.25em]">Strengths</span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">Rapid learning and adaptability in new tools and frameworks</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">Clean problem decomposition with a practical engineering mindset</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">Ability to connect data science insights to business value</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">Strong communication and thoughtful collaboration</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-5 text-center">
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Skills" title="A balanced mix of technical depth and practical delivery." description="My skills span AI, analytics, development, and the tooling needed to turn ideas into reliable products." />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {skillGroups.map((group, index) => (
                <motion.div key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.07 }} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    {index === 0 ? <Code2 className="text-cyan-400" /> : index === 1 ? <Database className="text-sky-400" /> : <Cpu className="text-violet-400" />}
                    <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                  </div>
                  <div className="mt-6 space-y-4">
                    {group.items.map((item, itemIndex) => (
                      <div key={item}>
                        <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                          <span>{item}</span>
                          <span>{group.proficiency[itemIndex]}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500" style={{ width: `${group.proficiency[itemIndex]}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <SectionTitle eyebrow="Experience" title="Early-career experience with meaningful technical exposure." description="My internship experiences helped me develop a strong foundation in AI, data science, and software workflows." />
            <div className="mt-10 space-y-6">
              {experiences.map((item, index) => (
                <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.3, delay: index * 0.06 }} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{item.company}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200">{item.period}</div>
                  </div>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span key={highlight} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">{highlight}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Projects" title="Selected work that reflects technical curiosity and product thinking." description="Each project is designed to show both engineering discipline and a strong eye for user experience." />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {projects.map((project, index) => (
                <motion.article key={project.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.08 }} className="group overflow-hidden rounded-[30px] border border-white/10 bg-slate-900/70 shadow-soft backdrop-blur-xl">
                  <div className={`h-36 bg-gradient-to-br ${project.accent}`} />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">{project.category}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-100">
                        <Sparkles size={16} />
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{project.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">{tech}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button type="button" onClick={() => setActiveProject(project)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px]">
                        Case Study <ArrowUpRight size={15} />
                      </button>
                      <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white">
                        <FaGithub size={15} /> GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <SectionTitle eyebrow="Certifications" title="Credentials that reinforce my technical foundation." description="I value formal learning, practical exposure, and continuous skill-building across emerging domains." />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {certifications.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
                  <div className="flex items-center gap-3 text-cyan-300"><BookOpen size={16} /><span className="text-sm font-semibold uppercase tracking-[0.3em]">Certificate</span></div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.issuer}</p>
                  <p className="mt-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">{item.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8">
              <SectionTitle eyebrow="Education" title="A strong academic base shaped by curiosity and discipline." description="My education has given me both technical grounding and the confidence to learn quickly." />
              <div className="mt-8 space-y-4">
                {educationEntries.map((entry) => (
                  <div key={entry.title} className="rounded-[20px] border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{entry.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{entry.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{entry.institution}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/80 p-6 shadow-soft backdrop-blur-xl sm:p-8">
              <h3 className="text-2xl font-semibold text-white">Achievements</h3>
              <div className="mt-8 space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement} className="flex items-start gap-3 rounded-[20px] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
                    <CircleCheckBig size={18} className="mt-1 text-cyan-400" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <SectionTitle eyebrow="Resume" title="A focused resume experience tailored for modern hiring teams." description="The portfolio is built to feel credible, clear, and easy to navigate for recruiters and hiring managers." />
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Preview</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Professional profile overview</h3>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/10 p-2 text-cyan-300">
                    <BriefcaseBusiness size={18} />
                  </div>
                </div>
                <div className="mt-6 space-y-4 text-sm leading-8 text-slate-300">
                  <p>AI & Data Science Engineer with a strong interest in building practical, user-focused solutions.</p>
                  <p>Experience includes machine learning, Python-based development, analytics, and internship-driven problem solving.</p>
                  <p>Prepared to contribute to teams that value initiative, continuous learning, and thoughtful execution.</p>
                </div>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-sky-500/15 to-violet-500/15 p-6">
                <h3 className="text-xl font-semibold text-white">Resume access</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">Open the PDF to review the full profile and download it for hiring workflows.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="/Pachaiyammal_J_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px]">
                    <Download size={16} />
                    Download Resume
                  </a>
                  <a href="/Pachaiyammal_J_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
                    Open PDF <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <SectionTitle eyebrow="Contact" title="Let’s build something meaningful together." description="I’m open to opportunities, collaborations, and conversations with thoughtful teams." />
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-center gap-3"><Mail size={16} className="text-cyan-400" /><span>ppachaiyammalj@gmail.com</span></div>
                  <div className="flex items-center gap-3"><Phone size={16} className="text-cyan-400" /><span>+91 93426 15781</span></div>
                  <div className="flex items-center gap-3"><MapPin size={16} className="text-cyan-400" /><span>Chennai, Tamil Nadu, India</span></div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {contactLinks.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white">
                      {link.icon === 'github' ? <FaGithub size={15} /> : link.icon === 'linkedin' ? <FaLinkedin size={15} /> : <Mail size={15} />}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm text-slate-300">
                    <span className="mb-2 block">Name</span>
                    <input required value={formData.name} onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none ring-0 focus:border-cyan-400/50" placeholder="Your name" />
                  </label>
                  <label className="text-sm text-slate-300">
                    <span className="mb-2 block">Email</span>
                    <input required type="email" value={formData.email} onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none ring-0 focus:border-cyan-400/50" placeholder="you@example.com" />
                  </label>
                </div>
                <label className="mt-4 block text-sm text-slate-300">
                  <span className="mb-2 block">Subject</span>
                  <input required value={formData.subject} onChange={(event) => setFormData((current) => ({ ...current, subject: event.target.value }))} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none ring-0 focus:border-cyan-400/50" placeholder="How can I help?" />
                </label>
                <label className="mt-4 block text-sm text-slate-300">
                  <span className="mb-2 block">Message</span>
                  <textarea required rows={6} value={formData.message} onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none ring-0 focus:border-cyan-400/50" placeholder="Tell me about the role or project." />
                </label>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="submit" disabled={formStatus === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px] disabled:opacity-70">
                    {formStatus === 'sending' ? 'Sending…' : 'Send message'}
                    <ArrowRight size={16} />
                  </button>
                  {formStatus === 'success' ? <span className="text-sm text-emerald-300">Thanks — the message is ready for delivery.</span> : null}
                  {formStatus === 'error' ? <span className="text-sm text-rose-300">The message could not be sent. Please contact me directly.</span> : null}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[24px] border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>“Build with clarity, solve with intention, and leave a thoughtful impression.”</p>
          <div className="flex items-center gap-3">
            <a href="#hero" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 transition hover:border-cyan-400/40 hover:text-white">
              Back to top <ArrowUpRight size={14} />
            </a>
            <span>© 2026 Pachaiyammal J</span>
          </div>
        </div>
      </footer>

      {showBackToTop ? (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 z-50 rounded-full bg-white p-3 text-slate-900 shadow-soft transition hover:translate-y-[-2px]">
          <ArrowUpRight size={18} />
        </button>
      ) : null}

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

export default App;
