import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToSection } from '../hooks/useLenis';
import Magnetic from './Magnetic';

const LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

const DOT_ACTIVE = [
  'bg-accent border-accent',
  'bg-accent2 border-accent2',
  'bg-highlight border-highlight',
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  const activeIndex = Math.max(0, LINKS.findIndex((l) => l.id === active));

  return (
    <>
      {/* Floating logo pill, top-left */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.7 }}
        className="fixed top-5 left-5 md:top-6 md:left-6 z-50"
      >
        <Magnetic strength={0.2}>
          <button
            onClick={() => go('hero')}
            className="font-heading font-bold text-lg tracking-tight text-white bg-ink/70 backdrop-blur-xl border-2 border-white/15 rounded-neo px-3.5 py-2 shadow-neo-sm"
          >
            AC<span className="text-accent">.</span>
          </button>
        </Magnetic>
      </motion.div>

      {/* Desktop: sticky right-side dot rail */}
      <motion.nav
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.9 }}
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-4"
      >
        {/* progress spine */}
        <div className="absolute right-[7px] top-0 bottom-0 w-px bg-white/10" />
        <motion.div
          className="absolute right-[7px] top-0 w-px bg-gradient-to-b from-accent via-accent2 to-highlight origin-top"
          animate={{ height: `${((activeIndex + 1) / LINKS.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />

        {LINKS.map((l, i) => {
          const isActive = active === l.id;
          return (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="group relative flex items-center gap-3"
              aria-label={l.label}
            >
              <span
                className={`font-btn text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0 text-white'
                    : 'opacity-0 translate-x-2 text-text2 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {l.label}
              </span>
              <span
                className={`relative h-3.5 w-3.5 rounded-full border-2 transition-all duration-200 ${
                  isActive ? `${DOT_ACTIVE[i % 3]} scale-125` : 'bg-transparent border-white/30 group-hover:border-white'
                }`}
              />
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile: hamburger */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        onClick={() => setOpen((o) => !o)}
        className="lg:hidden fixed top-5 right-5 z-50 text-white p-2.5 bg-ink/70 backdrop-blur-xl border-2 border-white/15 rounded-neo"
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-72 z-[55] bg-card border-l-3 border-white lg:hidden flex flex-col pt-24 px-6 gap-1"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => go(l.id)}
                className={`text-left font-heading font-semibold text-lg py-3 border-b border-white/10 ${
                  active === l.id ? 'text-accent' : 'text-white'
                }`}
              >
                <span className="font-btn text-xs text-accent2 mr-2">0{i + 1}</span>
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
