import { useInView } from 'react-intersection-observer';
import { Calendar } from 'lucide-react';

interface ExperienceProps { theme: 'dark' | 'light'; }

const EXPERIENCES = [
  {
    type: 'freelance',
    role: 'Freelance Full Stack Web Developer',
    company: 'Self-Employed — Remote',
    period: 'Feb 2025 – Nov 2025',
    color: '#38bdf8',
    icon: '💼',
    points: [
      'Delivered 5+ responsive landing websites for small businesses using React, HTML5, and CSS3',
      'Integrated Spring Boot backend services with MySQL databases across 2 complete full-stack applications',
      'Established REST API layers enabling structured CRUD workflows and clean client-server communication',
      'Successfully launched web applications to cloud platforms, maintaining stable performance and seamless cross-browser functionality',
    ],
    tags: ['React', 'Spring Boot', 'MySQL', 'REST APIs', 'HTML5', 'CSS3'],
  },
  {
    type: 'internship',
    role: 'Java Developer Intern',
    company: 'Codespeedy Technology Pvt. Ltd & Oasis Infobyte',
    period: '2024',
    color: '#818cf8',
    icon: '☕',
    points: [
      'Developed Java-based mini projects and practiced core DSA concepts',
      'Improved OOP understanding and problem-solving skills through structured tasks',
      'Strengthened Java fundamentals: classes, methods, loops, and exception handling',
    ],
    tags: ['Java', 'OOP', 'DSA', 'Problem Solving'],
  },
  {
    type: 'internship',
    role: 'Web Developer Intern',
    company: 'Cognifyz Technologies & CodeAlpha',
    period: '2024',
    color: '#34d399',
    icon: '🌐',
    points: [
      'Created responsive websites using HTML, CSS, and JavaScript',
      'Focused on clean UI/UX design principles and optimized website performance',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX', 'Responsive Design'],
  },
];

export default function Experience({ theme }: ExperienceProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#050c18]' : 'bg-white'
      }`}
    >
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">03. experience</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Work History
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
            style={{ background: isDark ? 'linear-gradient(180deg, #38bdf8, #1e3a5f, transparent)' : 'linear-gradient(180deg, #38bdf8, #e2e8f0, transparent)' }}
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <div
                key={exp.role}
                className={`reveal ${inView ? 'visible' : ''} relative md:pl-20`}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div
                  className="hidden md:flex absolute left-0 w-12 h-12 rounded-xl items-center justify-center text-lg"
                  style={{
                    background: isDark ? '#0d1829' : '#f8fafc',
                    border: `2px solid ${exp.color}`,
                    boxShadow: `0 0 16px ${exp.color}30`,
                  }}
                >
                  {exp.icon}
                </div>

                {/* Card */}
                <div
                  className={`rounded-2xl p-7 transition-all duration-200 hover:scale-[1.01] ${
                    isDark
                      ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/20'
                      : 'bg-slate-50 border border-slate-200 hover:border-sky-200 shadow-sm'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded-md"
                          style={{
                            background: `${exp.color}15`,
                            color: exp.color,
                            border: `1px solid ${exp.color}30`,
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h3
                        className="font-syne font-bold text-lg mb-1"
                        style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                      >
                        {exp.role}
                      </h3>
                      <p className="font-mono text-sm" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                        {exp.company}
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-lg flex-shrink-0"
                      style={{
                        background: isDark ? '#111f35' : '#f1f5f9',
                        color: isDark ? '#64748b' : '#94a3b8',
                        border: `1px solid ${isDark ? '#1e3a5f' : '#e2e8f0'}`,
                      }}
                    >
                      <Calendar size={12} />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: exp.color }}
                        />
                        <span
                          className="text-sm leading-relaxed"
                          style={{ color: isDark ? '#94a3b8' : '#475569' }}
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded-md"
                        style={{
                          background: isDark ? '#111f35' : '#f8fafc',
                          color: isDark ? '#64748b' : '#94a3b8',
                          border: `1px solid ${isDark ? '#1e3a5f' : '#e2e8f0'}`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
