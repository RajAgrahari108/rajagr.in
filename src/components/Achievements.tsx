import { useInView } from 'react-intersection-observer';
import { Trophy, Code, Briefcase } from 'lucide-react';

interface AchievementsProps { theme: 'dark' | 'light'; }

const ACHIEVEMENTS = [
  {
    icon: <Trophy size={20} />,
    title: 'West Bengal Freeship Scheme Scholarship',
    description: 'Merit-based state scholarship awarded for academic excellence',
    period: '2024',
    color: '#fbbf24',
    category: 'Scholarship',
  },
  {
    icon: <Code size={20} />,
    title: 'DSA In Java — Intermediate Level',
    description: 'Completed structured DSA course covering core algorithms and data structures in Java',
    period: 'June 2024',
    color: '#34d399',
    category: 'Certification · Great Learning',
  },
  {
    icon: <Code size={20} />,
    title: 'LeetCode — 50+ Days Streak',
    description: 'Solved 50+ algorithmic problems consistently over a streak period, strengthening problem-solving fundamentals',
    period: 'Jan–Feb 2026',
    color: '#fb923c',
    category: 'Achievement · LeetCode',
    link: 'https://leetcode.com/u/RajAgrahari108/',
  },
  {
    icon: <Briefcase size={20} />,
    title: 'JPMorgan Chase & Co. Software Engineering Virtual Experience',
    description: 'Completed JPMorgan\'s software engineering virtual experience program through Forage — gaining exposure to real-world software engineering workflows',
    period: 'Jan 2026',
    color: '#818cf8',
    category: 'Virtual Experience · Forage',
  },
];

export default function Achievements({ theme }: AchievementsProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="achievements"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#050c18]' : 'bg-white'
      }`}
    >
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">05. achievements</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Recognition
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <div
              key={item.title}
              className={`reveal ${inView ? 'visible' : ''} rounded-2xl p-7 transition-all duration-200 hover:scale-[1.02] group ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/20'
                  : 'bg-slate-50 border border-slate-200 hover:border-sky-200 shadow-sm'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Top accent line */}
              <div
                className="h-0.5 w-0 group-hover:w-full mb-5 rounded-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
              />

              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  {item.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded-md"
                      style={{
                        background: `${item.color}12`,
                        color: item.color,
                        border: `1px solid ${item.color}25`,
                      }}
                    >
                      {item.category}
                    </span>
                    <span
                      className="font-mono text-xs"
                      style={{ color: isDark ? '#475569' : '#94a3b8' }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <h3
                    className="font-syne font-bold text-base mb-2 leading-snug"
                    style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                  >
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#38bdf8] transition-colors"
                      >
                        {item.title}
                      </a>
                    ) : item.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: isDark ? '#64748b' : '#94a3b8' }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
