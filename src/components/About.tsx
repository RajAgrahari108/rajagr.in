import { useInView } from 'react-intersection-observer';
import { GraduationCap, MapPin, Target, BookOpen } from 'lucide-react';

interface AboutProps { theme: 'dark' | 'light'; }

export default function About({ theme }: AboutProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const highlights = [
    {
      icon: <GraduationCap size={18} />,
      label: 'Education',
      value: 'B.Tech CSE — Bengal College of Engineering & Technology',
      sub: 'CGPA: 7.58 / 10.0 · Durgapur, West Bengal · 2021–2025',
      color: '#38bdf8',
    },
    {
      icon: <MapPin size={18} />,
      label: 'Location',
      value: 'Durgapur, West Bengal, India',
      sub: 'Open to remote & on-site opportunities',
      color: '#818cf8',
    },
    {
      icon: <Target size={18} />,
      label: 'Currently Seeking',
      value: 'Internship / Junior Developer Role',
      sub: 'Full Stack · Backend · Java · Spring Boot',
      color: '#34d399',
    },
    {
      icon: <BookOpen size={18} />,
      label: 'Focus Area',
      value: 'DSA in Java · System Design Basics',
      sub: '50+ LeetCode problems solved · Jan–Feb 2026',
      color: '#fb923c',
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#050c18]' : 'bg-white'
      }`}
    >
      {/* Section separator */}
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">01. about me</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Bio text */}
          <div className={`lg:col-span-3 reveal ${inView ? 'visible' : ''} delay-200`}>
            <div
              className={`rounded-2xl p-8 ${
                isDark ? 'bg-[#0d1829] border border-[#1e3a5f]' : 'bg-slate-50 border border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <span className="font-mono text-xs" style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>about.md</span>
              </div>

              <div className="space-y-4" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
                <p className="leading-relaxed">
                  I'm a final-year Computer Science student with a genuine passion for building 
                  things that work — not just prototypes, but <span className="text-[#38bdf8] font-medium">production-ready, 
                  well-structured applications</span> that solve real problems.
                </p>
                <p className="leading-relaxed">
                  My stack centers around <span className="text-[#38bdf8] font-medium">Java & Spring Boot</span> on 
                  the backend — building RESTful APIs with proper layered architecture, Spring Security 
                  with JWT, and MySQL via JPA. On the frontend, I work with{' '}
                  <span className="text-[#818cf8] font-medium">React.js</span> to build clean, 
                  responsive interfaces.
                </p>
                <p className="leading-relaxed">
                  I've delivered real projects — from a full-stack AI email assistant with 15+ validated 
                  REST endpoints, to a doctor booking portal used by real users. I understand the full 
                  request-response lifecycle, database integration, and deployment.
                </p>
                <p className="leading-relaxed">
                  Right now I'm deepening my DSA fundamentals in Java on LeetCode, studying system 
                  design patterns, and actively looking for an environment where I can contribute, 
                  learn from senior engineers, and grow fast.
                </p>
              </div>

              {/* Code snippet */}
              <div
                className={`mt-6 rounded-xl p-4 font-mono text-xs ${
                  isDark ? 'bg-[#050c18] border border-[#1e3a5f]/50' : 'bg-white border border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>{'// quick profile'}</span>
                </div>
                <div style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  <span style={{ color: '#818cf8' }}>const</span>{' '}
                  <span style={{ color: '#38bdf8' }}>developer</span>{' = {'}
                </div>
                <div className="pl-4" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>
                  <div><span style={{ color: '#94a3b8' }}>name</span>: <span style={{ color: '#34d399' }}>'Raj Agrahari'</span>,</div>
                  <div><span style={{ color: '#94a3b8' }}>role</span>: <span style={{ color: '#34d399' }}>'Java Full Stack Developer'</span>,</div>
                  <div><span style={{ color: '#94a3b8' }}>stack</span>: [<span style={{ color: '#34d399' }}>'Spring Boot'</span>, <span style={{ color: '#34d399' }}>'React'</span>, <span style={{ color: '#34d399' }}>'MySQL'</span>],</div>
                  <div><span style={{ color: '#94a3b8' }}>openTo</span>: <span style={{ color: '#34d399' }}>'internship & junior roles'</span>,</div>
                  <div><span style={{ color: '#94a3b8' }}>status</span>: <span style={{ color: '#fb923c' }}>true</span> <span style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>// actively looking</span></div>
                </div>
                <div style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{'}'}</div>
              </div>
            </div>
          </div>

          {/* Right: Highlights */}
          <div className={`lg:col-span-2 space-y-4 reveal ${inView ? 'visible' : ''} delay-400`}>
            {highlights.map((h) => (
              <div
                key={h.label}
                className={`rounded-xl p-5 transition-all duration-200 hover:scale-[1.02] ${
                  isDark
                    ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/30'
                    : 'bg-white border border-slate-200 hover:border-sky-200 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${h.color}15`, color: h.color }}
                  >
                    {h.icon}
                  </div>
                  <div>
                    <p className="font-mono text-xs mb-1" style={{ color: h.color }}>{h.label}</p>
                    <p className="font-syne font-semibold text-sm mb-1" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                      {h.value}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: isDark ? '#475569' : '#94a3b8' }}>
                      {h.sub}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick stats */}
            <div
              className={`rounded-xl p-5 ${
                isDark ? 'bg-[#0d1829] border border-[#1e3a5f]' : 'bg-white border border-slate-200 shadow-sm'
              }`}
            >
              <p className="font-mono text-xs mb-4" style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>// quick stats</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '5+', label: 'Projects Built' },
                  { value: '50+', label: 'LeetCode Solved' },
                  { value: '2', label: 'Internships' },
                  { value: '15+', label: 'REST Endpoints' },
                ].map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="font-syne font-bold text-2xl gradient-text-blue">{stat.value}</div>
                    <div className="font-mono text-xs mt-1" style={{ color: isDark ? '#475569' : '#94a3b8' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
