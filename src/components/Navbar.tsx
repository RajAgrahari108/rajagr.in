import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Code2 } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'achievements', href: '#achievements' },
  { label: 'contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#050c18]/90 backdrop-blur-md border-b border-[#1e3a5f]/60 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
              : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center group-hover:bg-[#38bdf8]/20 transition-colors">
              <Code2 size={16} className="text-[#38bdf8]" />
            </div>
            <span
              className="font-syne font-bold text-sm tracking-wider"
              style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
            >
              raj<span className="text-[#38bdf8]">.</span>dev
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                className={`nav-link ${
                  active === link.href.replace('#', '') ? 'active' : ''
                }`}
                style={{ color: active === link.href.replace('#', '') ? '#38bdf8' : isDark ? '#64748b' : '#64748b' }}
                onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
              >
                <span className="text-[#38bdf8]/50 mr-1">./</span>{link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f] hover:border-[#38bdf8]/40 text-[#64748b] hover:text-[#38bdf8]'
                  : 'bg-slate-100 border border-slate-200 hover:border-sky-300 text-slate-500 hover:text-sky-500'
              }`}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Mobile menu button */}
            <button
              className={`md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                isDark
                  ? 'bg-[#0d1829] border border-[#1e3a5f] text-[#64748b]'
                  : 'bg-slate-100 border border-slate-200 text-slate-500'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile menu */}
      <div className={`mobile-menu md:hidden ${menuOpen ? 'open' : ''} ${isDark ? '' : 'light'}`}>
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs text-[#38bdf8]/60 mb-2">// navigation</p>
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-sm flex items-center gap-3 group"
              style={{ color: isDark ? '#94a3b8' : '#475569' }}
              onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
            >
              <span className="text-[#38bdf8]/40 text-xs">{String(i + 1).padStart(2, '0')}</span>
              <span className="group-hover:text-[#38bdf8] transition-colors">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
