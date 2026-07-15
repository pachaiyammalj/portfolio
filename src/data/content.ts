export interface SkillGroup {
  title: string;
  items: string[];
  proficiency: number[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  repo: string;
  demo: string;
  accent: string;
  challenge: string;
  learning: string;
  architecture: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export const heroRoles = [
  'AI & Data Science Engineer',
  'Software Developer',
  'Python Developer',
  'Data Analyst',
];

export const aboutStats = [
  { label: 'Projects Completed', value: '8+' },
  { label: 'Internships', value: '3' },
  { label: 'Certifications', value: '5' },
  { label: 'CGPA', value: '8.28' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    items: ['Python', 'Java', 'JavaScript', 'HTML/CSS', 'SAP ABAP'],
    proficiency: [90, 72, 82, 86, 70],
  },
  {
    title: 'Data Analytics',
    items: ['Power BI', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    proficiency: [88, 86, 84, 82, 84],
  },
  {
    title: 'Machine Learning',
    items: ['Computer Vision', 'YOLO', 'OpenCV', 'React', 'Git/GitHub'],
    proficiency: [84, 78, 80, 76, 86],
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: 'SAP ABAP Intern',
    company: 'Vriksham Soft Tech',
    period: 'Dec 2025 - Jan 2026',
    description:
      'Completed an internship focused on SAP ABAP development, where I worked with business-oriented reporting and technical problem-solving in a practical software environment.',
    highlights: ['Tiruvannamalai, Tamil Nadu', 'SAP ABAP exposure', 'Hands-on development and debugging'],
  },
  {
    title: 'Artificial Intelligence Intern',
    company: 'Intel Unnati Industrial Training Program',
    period: 'Jul 2024 - Aug 2024',
    description:
      'Gained hands-on experience in computer vision and AI-based object detection using YOLO and Teachable Machine, and trained and validated real-time object detection models for accurate object classification and recognition.',
    highlights: ['Remote', 'Computer vision', 'YOLO and Teachable Machine'],
  },
  {
    title: 'Data Science Intern',
    company: 'Cognifyz Technologies',
    period: 'May 2025 - Jun 2025',
    description:
      'Applied data cleaning, exploratory analysis, visualization, and machine learning to uncover business insights during a remote internship experience.',
    highlights: ['Remote', 'EDA and data preparation', 'Visualization stories', 'Insight-driven recommendations'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'brightbridge',
    title: 'BrightBridge',
    category: 'Adaptive Learning Platform',
    summary: 'An AI-powered adaptive learning experience designed to support student engagement through emotion and attention-aware interactions.',
    description:
      'BrightBridge blends accessibility-first design with AI-driven learning adaptation to make classrooms more inclusive, responsive, and measurable.',
    features: ['Emotion detection', 'Attention detection', 'Accessibility modes', 'Parent analytics', 'Interactive storytelling'],
    technologies: ['Python', 'React', 'OpenCV', 'FastAPI', 'Power BI'],
    repo: 'https://github.com/pachaiyammalj',
    demo: 'https://example.com',
    accent: 'from-sky-500 via-cyan-500 to-violet-500',
    challenge: 'Balancing intelligent adaptation with a calm user experience for diverse learners.',
    learning: 'I learned how to design AI features around human-centered outcomes rather than purely technical novelty.',
    architecture: ['Student-facing web app', 'Model inference layer', 'Analytics dashboard', 'Accessible UI system'],
  },
  {
    id: 'cypher-mind-ai',
    title: 'Cypher Mind AI',
    category: 'Cybersecurity Assistant',
    summary: 'A cybersecurity assistant that helps teams monitor suspicious activity, summarize incidents, and understand risks quickly.',
    description:
      'The system combines NLP-driven analysis with a dashboard-focused workflow to support faster decision-making in security operations.',
    features: ['Threat detection', 'SOC dashboard', 'NLP summaries', 'Deep learning insights', 'Risk triage'],
    technologies: ['Python', 'TensorFlow', 'React', 'MySQL', 'Power BI'],
    repo: 'https://github.com/pachaiyammalj',
    demo: 'https://example.com',
    accent: 'from-violet-500 via-fuchsia-500 to-sky-500',
    challenge: 'Making complex security data understandable without overwhelming analysts.',
    learning: 'I sharpened my ability to structure AI outputs into practical workflows and visual decision support.',
    architecture: ['Threat ingestion', 'NLP summarization', 'Model scoring', 'Operational dashboard'],
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    category: 'Machine Learning Regression',
    summary: 'A machine learning workflow that predicts property values using structured data and thoughtful feature engineering.',
    description:
      'The project focuses on building a reliable regression pipeline with strong preprocessing, visualization, and explanation for real-world data.',
    features: ['Regression modeling', 'Scikit-Learn', 'Feature engineering', 'Data cleaning', 'Visualization'],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-Learn'],
    repo: 'https://github.com/pachaiyammalj',
    demo: 'https://example.com',
    accent: 'from-emerald-500 via-cyan-500 to-sky-500',
    challenge: 'Choosing features and validation strategies that reflected real market behavior.',
    learning: 'I became more disciplined about model evaluation, data quality, and clear storytelling for stakeholders.',
    architecture: ['Data cleaning pipeline', 'Feature engineering', 'Model training', 'Evaluation report'],
  },
];

export const certifications: CertificationItem[] = [
  { title: 'Certified Cybersecurity Professional', issuer: 'HEBESEC Technologies', year: '2024' },
  { title: 'Intel Unnati AI Training', issuer: 'Intel', year: '2024' },
  { title: 'Poster Presentation', issuer: 'College Event', year: '2024' },
  { title: 'Workshop on Intellectual Property Rights', issuer: 'Institution', year: '2024' },
  { title: '2nd Prize in CodeCrafters’25 Hackathon', issuer: 'SKP Engineering College', year: '2025' },
];

export const educationEntries: EducationItem[] = [
  { title: 'SSLC', institution: 'Government Girls Higher Secondary School, Kilpennathur', period: '2018-2020', detail: 'Completed SSLC with 71.2% under the TN State Board.' },
  { title: 'Higher Secondary', institution: 'Government Girls Higher Secondary School, Kilpennathur', period: '2020-2022', detail: 'Completed Higher Secondary in Maths with 79% under the TN State Board.' },
  { title: 'Bachelor of Technology', institution: 'Arunai Engineering College', period: '2022-2026', detail: 'B.Tech Artificial Intelligence and Data Science with CGPA 8.28.' },
];

export const achievements = [
  'Hackathon participation with a strong problem-solving mindset',
  'Poster presentation experience for technical storytelling',
  'Multiple internships across AI, data science, and development domains',
  'Continuous technical learning across Python, ML, analytics, and web technologies',
];

export const contactLinks = [
  { label: 'GitHub', href: 'https://github.com/pachaiyammalj', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:ppachaiyammalj@gmail.com', icon: 'mail' },
];
