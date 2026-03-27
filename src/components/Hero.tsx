import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Twitter, Code2, Server, Database } from 'lucide-react';

const ROLES = [
  'Java Full Stack Developer',
  'Spring Boot Engineer',
  'React.js Developer',
  'RESTful API Builder',
  'Problem Solver',
];

const TECH_ORBIT = [
  { name: 'Java', color: '#f89820', icon: '☕' },
  { name: 'Spring', color: '#6db33f', icon: '🌱' },
  { name: 'React', color: '#61dafb', icon: '⚛' },
  { name: 'MySQL', color: '#00758f', icon: '🗄' },
];

interface HeroProps { theme: 'dark' | 'light'; }

export default function Hero({ theme }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const current = ROLES[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeoutRef.current = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 30);
      } else {
        setRoleIndex((roleIndex + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden grid-bg ${
        isDark ? 'bg-[#050c18]' : 'bg-slate-50'
      }`}
    >
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[100px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full blur-[80px] opacity-6 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #34d399, transparent)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-[0.3em] text-[#38bdf8] uppercase">
              &lt; Hello, World! /&gt;
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-syne font-extrabold mb-4 leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: isDark ? '#f1f5f9' : '#0f172a' }}
          >
            Raj
            <br />
            <span className="gradient-text-blue">Agrahari</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-2 mb-6 h-8"
          >
            <span className="font-mono text-base" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
              {displayed}
            </span>
            <span className="cursor-blink" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-base leading-relaxed mb-8 max-w-lg"
            style={{ color: isDark ? '#64748b' : '#64748b' }}
          >
            B.Tech CSE student at Bengal College of Engineering & Technology (CGPA: 7.58). 
            Building production-ready full-stack applications with{' '}
            <span className="text-[#38bdf8] font-medium">Spring Boot</span> backends and{' '}
            <span className="text-[#818cf8] font-medium">React.js</span> frontends.
            Actively seeking internship & junior developer opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold text-[#050c18] bg-[#38bdf8] hover:bg-[#7dd3fc] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold border transition-all duration-200 hover:scale-105 ${
                isDark
                  ? 'border-[#1e3a5f] text-[#94a3b8] hover:border-[#38bdf8]/50 hover:text-[#38bdf8]'
                  : 'border-slate-300 text-slate-600 hover:border-sky-400 hover:text-sky-500'
              }`}
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-4"
          >
            {[
              { href: 'https://github.com/RajAgrahari108', icon: <Github size={18} />, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/rajagrahari108', icon: <Linkedin size={18} />, label: 'LinkedIn' },
              { href: 'https://x.com/RajAgrahar108', icon: <Twitter size={18} />, label: 'Twitter' },
              { href: 'https://leetcode.com/u/RajAgrahari108/', icon: <span className="font-mono text-xs font-bold">LC</span>, label: 'LeetCode' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                  isDark
                    ? 'bg-[#0d1829] border border-[#1e3a5f] text-[#64748b] hover:border-[#38bdf8]/50 hover:text-[#38bdf8]'
                    : 'bg-white border border-slate-200 text-slate-500 hover:border-sky-400 hover:text-sky-500 shadow-sm'
                }`}
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: Visual element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex items-center justify-center"
        >
          <div className="relative w-80 h-80">
            {/* Center circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-36 h-36 rounded-2xl flex flex-col items-center justify-center gap-2 pulse-ring"
                style={{
                  background: isDark ? 'linear-gradient(135deg, #0d1829, #111f35)' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
                  border: '1px solid rgba(56,189,248,0.3)',
                }}
              >
                <div className="flex gap-2">
                  <Code2 size={20} className="text-[#38bdf8]" />
                  <Server size={20} className="text-[#818cf8]" />
                </div>
                <Database size={20} className="text-[#34d399]" />
                <span className="font-mono text-xs text-[#38bdf8] mt-1">Full Stack</span>
              </div>
            </div>

            {/* Orbit rings */}
            <div
              className="absolute inset-0 rounded-full border border-dashed"
              style={{ borderColor: 'rgba(56,189,248,0.1)' }}
            />
            <div
              className="absolute inset-8 rounded-full border border-dashed"
              style={{ borderColor: 'rgba(129,140,248,0.1)' }}
            />

            {/* Orbiting tech icons */}
            {TECH_ORBIT.map((tech, i) => {
              const angle = (i * 360) / TECH_ORBIT.length;
              const radius = i % 2 === 0 ? 130 : 110;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              return (
                <motion.div
                  key={tech.name}
                  className="absolute w-12 h-12 rounded-xl flex flex-col items-center justify-center"
                  style={{
                    left: `calc(50% + ${x}px - 24px)`,
                    top: `calc(50% + ${y}px - 24px)`,
                    background: isDark ? '#0d1829' : '#ffffff',
                    border: `1px solid ${tech.color}40`,
                    boxShadow: `0 0 12px ${tech.color}20`,
                  }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                >
                  <span style={{ fontSize: 16 }}>{tech.icon}</span>
                  <span className="font-mono text-[9px] mt-0.5" style={{ color: tech.color }}>{tech.name}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="font-mono text-xs" style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }}>scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} style={{ color: isDark ? '#1e3a5f' : '#cbd5e1' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
