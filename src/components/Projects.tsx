import { useInView } from 'react-intersection-observer';
import { Github, Layers, Cpu, Globe } from 'lucide-react';

interface ProjectsProps { theme: 'dark' | 'light'; }

const PROJECTS = [
  {
    title: 'Smart AI Email Assistant',
    period: 'Jan 2026 – Feb 2026',
    icon: <Cpu size={22} />,
    color: '#38bdf8',
    gradient: 'from-[#38bdf8]/10 to-[#818cf8]/5',
    type: 'Full Stack · Production-Ready',
    github: 'https://github.com/RajAgrahari108',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'React', 'MySQL', 'JWT', 'Postman'],
    problem: 'Building a full-stack email assistant required a clean separation of concerns — a secure backend capable of handling real authentication, structured API contracts, and a responsive React frontend.',
    solution: 'Architected a layered Spring Boot backend (Controller → Service → Repository) with Spring Security + JWT for auth. Exposed 8+ production-ready REST endpoints with standardized JSON handling and precise HTTP status codes. Validated all 15+ endpoints through structured Postman test collections.',
    outcome: 'A fully functional full-stack application with 15+ validated REST endpoints, secure JWT authentication, clean layered architecture, and a React frontend — deployable and production-ready.',
    highlights: [
      '8+ production-ready REST endpoints',
      'Spring Security with JWT authentication',
      'Layered architecture: Controller → Service → Repository',
      '15+ endpoints validated via Postman test collections',
      'Standardized JSON response handling',
    ],
  },
  {
    title: 'Doctor Booking Website',
    period: '2025',
    icon: <Globe size={22} />,
    color: '#34d399',
    gradient: 'from-[#34d399]/10 to-[#38bdf8]/5',
    type: 'Full Stack · Web App',
    github: 'https://github.com/RajAgrahari108',
    stack: ['React', 'Spring Boot', 'MySQL', 'REST APIs', 'HTML5', 'CSS3'],
    problem: 'Patients needed a digital way to book and manage doctor appointments without phone calls or in-person visits — requiring a reliable backend and intuitive UI.',
    solution: 'Built a responsive React frontend for appointment browsing and booking, backed by Spring Boot REST APIs for appointment scheduling, user authentication, and data persistence with MySQL.',
    outcome: 'A complete doctor booking portal with user authentication, appointment management, and a clean responsive interface — deployed and functional.',
    highlights: [
      'Responsive portal for booking & managing appointments',
      'Backend APIs for scheduling and user authentication',
      'MySQL database for persistent appointment records',
      'Clean, intuitive user interface',
    ],
  },
  {
    title: 'Text-to-Audio Converter',
    period: '2024',
    icon: <Layers size={22} />,
    color: '#818cf8',
    gradient: 'from-[#818cf8]/10 to-[#34d399]/5',
    type: 'Java Application · Accessibility',
    github: 'https://github.com/RajAgrahari108',
    stack: ['Java', 'Text-to-Speech API', 'Speech Synthesis', 'Java Swing'],
    problem: 'Visually impaired users often struggle with text-heavy content. A lightweight, accessible tool to convert any text to natural-sounding audio was needed.',
    solution: 'Built a Java application leveraging the Text-to-Speech API with speech synthesis library integration for natural voice output. Designed for simplicity and accessibility.',
    outcome: 'A functional accessibility tool that converts text to natural audio output, demonstrating practical application of Java APIs and commitment to inclusive software design.',
    highlights: [
      'Natural voice output via speech synthesis library',
      'Built for accessibility — visually impaired users',
      'Clean Java application architecture',
      'Practical use of Java TTS API',
    ],
  },
];

export default function Projects({ theme }: ProjectsProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#080f1e]' : 'bg-slate-50'
      }`}
    >
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">04. projects</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            What I've Built
          </h2>
          <p className="mt-3 text-sm" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
            Real projects with real architecture decisions — not just tutorials
          </p>
        </div>

        <div className="space-y-10">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              className={`reveal ${inView ? 'visible' : ''} rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.005] ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/25'
                  : 'bg-white border border-slate-200 hover:border-sky-200 shadow-sm'
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Card top accent */}
              <div
                className="h-1"
                style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}40, transparent)` }}
              />

              <div className="p-8">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${project.color}15`,
                        color: project.color,
                        border: `1px solid ${project.color}30`,
                      }}
                    >
                      {project.icon}
                    </div>
                    <div>
                      <span
                        className="font-mono text-xs mb-1 block"
                        style={{ color: project.color }}
                      >
                        {project.type}
                      </span>
                      <h3
                        className="font-syne font-bold text-xl md:text-2xl"
                        style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs px-3 py-1.5 rounded-lg"
                      style={{
                        background: isDark ? '#111f35' : '#f1f5f9',
                        color: isDark ? '#64748b' : '#94a3b8',
                        border: `1px solid ${isDark ? '#1e3a5f' : '#e2e8f0'}`,
                      }}
                    >
                      {project.period}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                      style={{
                        background: isDark ? '#111f35' : '#f1f5f9',
                        border: `1px solid ${isDark ? '#1e3a5f' : '#e2e8f0'}`,
                        color: isDark ? '#64748b' : '#94a3b8',
                      }}
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Three columns: Problem / Solution / Outcome */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {[
                    { label: '// problem', content: project.problem, color: '#f87171' },
                    { label: '// solution', content: project.solution, color: '#38bdf8' },
                    { label: '// outcome', content: project.outcome, color: '#34d399' },
                  ].map(col => (
                    <div
                      key={col.label}
                      className={`rounded-xl p-5 ${
                        isDark ? 'bg-[#050c18] border border-[#1e3a5f]/60' : 'bg-slate-50 border border-slate-100'
                      }`}
                    >
                      <p className="font-mono text-xs mb-3" style={{ color: col.color }}>{col.label}</p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: isDark ? '#94a3b8' : '#475569' }}
                      >
                        {col.content}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Key highlights */}
                <div className="mb-6">
                  <p
                    className="font-mono text-xs mb-3"
                    style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}
                  >
                    // key highlights
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map(h => (
                      <span
                        key={h}
                        className="text-xs px-3 py-1.5 rounded-lg flex items-center gap-2"
                        style={{
                          background: `${project.color}08`,
                          color: isDark ? '#94a3b8' : '#475569',
                          border: `1px solid ${project.color}20`,
                        }}
                      >
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div>
                  <p
                    className="font-mono text-xs mb-3"
                    style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}
                  >
                    // tech stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className={`reveal ${inView ? 'visible' : ''} delay-500 mt-12 text-center`}>
          <p
            className="font-mono text-sm mb-4"
            style={{ color: isDark ? '#475569' : '#94a3b8' }}
          >
            More projects on GitHub
          </p>
          <a
            href="https://github.com/RajAgrahari108"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold border transition-all hover:scale-105"
            style={{
              borderColor: isDark ? '#1e3a5f' : '#e2e8f0',
              color: isDark ? '#94a3b8' : '#475569',
            }}
          >
            <Github size={16} />
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  );
}
