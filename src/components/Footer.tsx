import { Github, Linkedin, Twitter, Instagram, Heart, Code2 } from 'lucide-react';

interface FooterProps { theme: 'dark' | 'light'; }

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === 'dark';

  return (
    <footer
      className={`py-10 border-t ${
        isDark ? 'bg-[#050c18] border-[#1e3a5f]/50' : 'bg-white border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)' }}
            >
              <Code2 size={14} className="text-[#38bdf8]" />
            </div>
            <span
              className="font-syne font-bold text-sm"
              style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
            >
              raj<span className="text-[#38bdf8]">.</span>dev
            </span>
          </div>

          {/* Center: Credit */}
          <p
            className="font-mono text-xs flex items-center gap-1.5"
            style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}
          >
            Built with
            <Heart size={11} className="text-[#f87171]" fill="currentColor" />
            by Raj Agrahari · {new Date().getFullYear()}
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { href: 'https://github.com/RajAgrahari108', icon: <Github size={16} />, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/rajagrahari108', icon: <Linkedin size={16} />, label: 'LinkedIn' },
              { href: 'https://x.com/RajAgrahar108', icon: <Twitter size={16} />, label: 'Twitter' },
              { href: 'https://www.instagram.com/rajagrahari108/', icon: <Instagram size={16} />, label: 'Instagram' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: isDark ? '#0d1829' : '#f8fafc',
                  border: `1px solid ${isDark ? '#1e3a5f' : '#e2e8f0'}`,
                  color: isDark ? '#475569' : '#94a3b8',
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
