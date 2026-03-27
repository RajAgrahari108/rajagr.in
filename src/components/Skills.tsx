import { useInView } from 'react-intersection-observer';
import { useEffect, useRef } from 'react';

interface SkillsProps { theme: 'dark' | 'light'; }

const SKILL_CATEGORIES = [
  {
    title: 'Backend Development',
    icon: '⚙️',
    color: '#38bdf8',
    skills: [
      { name: 'Spring Boot', level: 85 },
      { name: 'Spring MVC', level: 82 },
      { name: 'Spring Security + JWT', level: 78 },
      { name: 'Spring Data JPA', level: 80 },
      { name: 'RESTful APIs', level: 88 },
      { name: 'Servlets & JSP', level: 72 },
      { name: 'JDBC', level: 75 },
    ],
  },
  {
    title: 'Frontend Development',
    icon: '🎨',
    color: '#818cf8',
    skills: [
      { name: 'React.js', level: 78 },
      { name: 'JavaScript (ES6+)', level: 80 },
      { name: 'HTML5 & CSS3', level: 88 },
      { name: 'Tailwind CSS', level: 75 },
      { name: 'Bootstrap', level: 72 },
    ],
  },
  {
    title: 'Languages & Database',
    icon: '💾',
    color: '#34d399',
    skills: [
      { name: 'Java', level: 88 },
      { name: 'SQL', level: 80 },
      { name: 'MySQL', level: 82 },
      { name: 'JavaScript', level: 78 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠',
    color: '#fb923c',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Maven', level: 78 },
      { name: 'Postman', level: 85 },
      { name: 'Docker (Basics)', level: 55 },
      { name: 'Apache Tomcat', level: 72 },
      { name: 'IntelliJ IDEA / VS Code', level: 90 },
    ],
  },
];

const CONCEPT_TAGS = [
  'MVC Architecture',
  'Layered Architecture',
  'RESTful Design',
  'Authentication & Authorization',
  'JWT Tokens',
  'OOP Principles',
  'SDLC',
  'Microservices Basics',
  'CRUD Operations',
  'API Testing',
  'Responsive Design',
  'Cross-Browser Compatibility',
  'Performance Optimization',
  'DSA in Java',
];

export default function Skills({ theme }: SkillsProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inView && barsRef.current) {
      const bars = barsRef.current.querySelectorAll('.skill-bar-fill');
      setTimeout(() => {
        bars.forEach(bar => bar.classList.add('animated'));
      }, 200);
    }
  }, [inView]);

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#080f1e]' : 'bg-slate-50'
      }`}
    >
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">02. technical skills</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Tech Stack
          </h2>
          <p className="mt-3 text-sm" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
            Technologies I work with daily to build full-stack applications
          </p>
        </div>

        {/* Skill categories with bars */}
        <div ref={barsRef} className="grid md:grid-cols-2 gap-8 mb-16">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div
              key={cat.title}
              className={`reveal ${inView ? 'visible' : ''} rounded-2xl p-7 transition-all duration-200 hover:scale-[1.01] ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/20'
                  : 'bg-white border border-slate-200 hover:border-sky-200 shadow-sm'
              }`}
              style={{ transitionDelay: `${ci * 0.1 + 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span style={{ fontSize: 20 }}>{cat.icon}</span>
                <h3
                  className="font-syne font-bold text-base"
                  style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                >
                  {cat.title}
                </h3>
                <div
                  className="ml-auto w-2 h-2 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                />
              </div>

              <div className="space-y-4">
                {cat.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span
                        className="font-mono text-xs"
                        style={{ color: isDark ? '#94a3b8' : '#475569' }}
                      >
                        {skill.name}
                      </span>
                      <span
                        className="font-mono text-xs"
                        style={{ color: cat.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{
                          background: `linear-gradient(90deg, ${cat.color}, ${cat.color}99)`,
                          width: `${skill.level}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Concepts / Architecture tags */}
        <div className={`reveal ${inView ? 'visible' : ''} delay-400`}>
          <p
            className="font-mono text-xs tracking-widest uppercase mb-5"
            style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}
          >
            // concepts & architecture
          </p>
          <div className="flex flex-wrap gap-3">
            {CONCEPT_TAGS.map(tag => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
