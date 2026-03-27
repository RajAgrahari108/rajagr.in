import { useInView } from 'react-intersection-observer';
import { Mail, Github, Linkedin, Twitter, Instagram, ExternalLink, Send } from 'lucide-react';

interface ContactProps { theme: 'dark' | 'light'; }

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    handle: 'rajagrahari108',
    href: 'https://www.linkedin.com/in/rajagrahari108',
    icon: <Linkedin size={20} />,
    color: '#0a66c2',
    description: 'Professional profile & connections',
  },
  {
    label: 'GitHub',
    handle: 'RajAgrahari108',
    href: 'https://github.com/RajAgrahari108',
    icon: <Github size={20} />,
    color: '#e2e8f0',
    description: 'Source code & repositories',
  },
  {
    label: 'LeetCode',
    handle: 'RajAgrahari108',
    href: 'https://leetcode.com/u/RajAgrahari108/',
    icon: <span className="font-mono text-sm font-bold">LC</span>,
    color: '#ffa116',
    description: 'DSA practice & problem solving',
  },
  {
    label: 'Twitter / X',
    handle: 'RajAgrahar108',
    href: 'https://x.com/RajAgrahar108',
    icon: <Twitter size={20} />,
    color: '#1d9bf0',
    description: 'Thoughts & developer updates',
  },
  {
    label: 'Instagram',
    handle: 'rajagrahari108',
    href: 'https://www.instagram.com/rajagrahari108/',
    icon: <Instagram size={20} />,
    color: '#e1306c',
    description: 'Personal & creative side',
  },
];

export default function Contact({ theme }: ContactProps) {
  const isDark = theme === 'dark';
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 relative ${
        isDark ? 'bg-[#080f1e]' : 'bg-slate-50'
      }`}
    >
      <div className="section-line w-full max-w-4xl mb-20 mx-auto" />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`reveal ${inView ? 'visible' : ''} mb-16`}>
          <p className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase mb-3">06. contact</p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl"
            style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Let's Connect
          </h2>
          <p
            className="mt-4 text-base max-w-xl leading-relaxed"
            style={{ color: isDark ? '#64748b' : '#64748b' }}
          >
            I'm actively looking for internship opportunities and junior developer roles. 
            If you're building something interesting or have a role that fits, I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Email CTA */}
          <div className={`reveal ${inView ? 'visible' : ''} delay-200`}>
            <div
              className={`rounded-2xl p-8 mb-6 ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f]'
                  : 'bg-white border border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)' }}
                >
                  <Mail size={22} className="text-[#38bdf8]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#38bdf8] mb-0.5">Primary Contact</p>
                  <h3
                    className="font-syne font-bold text-lg"
                    style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
                  >
                    Email Me
                  </h3>
                </div>
              </div>

              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: isDark ? '#64748b' : '#94a3b8' }}
              >
                The best way to reach me for professional inquiries, project discussions, 
                or internship opportunities. I typically respond within 24 hours.
              </p>

              <a
                href="mailto:raj.agr2002@gmail.com"
                className="flex items-center justify-between w-full px-5 py-4 rounded-xl font-mono text-sm transition-all hover:scale-[1.02] group"
                style={{
                  background: isDark ? '#111f35' : '#f8fafc',
                  border: '1px solid rgba(56,189,248,0.2)',
                  color: isDark ? '#94a3b8' : '#475569',
                }}
              >
                <span>raj.agr2002@gmail.com</span>
                <Send size={16} className="text-[#38bdf8] group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Availability badge */}
            <div
              className={`rounded-xl p-5 flex items-center gap-4 ${
                isDark ? 'bg-[#0d1829] border border-[#1e3a5f]' : 'bg-white border border-slate-200 shadow-sm'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-[#34d399] pulse-ring flex-shrink-0" />
              <div>
                <p
                  className="font-syne font-semibold text-sm"
                  style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                >
                  Available for Opportunities
                </p>
                <p
                  className="font-mono text-xs mt-0.5"
                  style={{ color: isDark ? '#475569' : '#94a3b8' }}
                >
                  Internships · Junior Developer Roles · Freelance Projects
                </p>
              </div>
            </div>
          </div>

          {/* Right: Social links */}
          <div className={`reveal ${inView ? 'visible' : ''} delay-400`}>
            <p
              className="font-mono text-xs tracking-widest uppercase mb-5"
              style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}
            >
              // find me online
            </p>
            <div className="space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] group ${
                    isDark
                      ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/20'
                      : 'bg-white border border-slate-200 hover:border-sky-200 shadow-sm'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{
                      background: `${social.color}15`,
                      color: social.color,
                      border: `1px solid ${social.color}30`,
                    }}
                  >
                    {social.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-syne font-semibold text-sm"
                        style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                      >
                        {social.label}
                      </span>
                    </div>
                    <p
                      className="font-mono text-xs"
                      style={{ color: isDark ? '#475569' : '#94a3b8' }}
                    >
                      @{social.handle}
                    </p>
                  </div>
                  <div style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>
                    <ExternalLink size={14} className="group-hover:text-[#38bdf8] transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
