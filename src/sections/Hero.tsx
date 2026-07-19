import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowDown, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/useLenis';
import Magnetic from '../components/Magnetic';

function useTyping(words: string[], typeSpeed = 90, deleteSpeed = 45, pause = 1400) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setI((p) => p + 1);
    } else {
      t = setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTyping(PROFILE.roles);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-5 md:px-8 lg:px-16 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-10 items-center w-full">
        {/* Left — headline */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9 }}
            className="inline-flex items-center gap-2 border-2 border-accent/40 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="font-btn text-xs tracking-widest text-accent uppercase">
              Available for Internship
            </span>
          </motion.div>

          <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.95] tracking-tight text-white">
            Hi, I'm <span className="text-accent">Alex</span>
            <br />
            Carter.
          </h1>

          <div className="mt-6 h-9 md:h-11 flex items-center">
            <span className="font-heading font-semibold text-2xl md:text-4xl text-white">
              {typed}
            </span>
            <span className="type-caret h-7 md:h-9" />
          </div>

          <p className="mt-6 font-body text-text2 text-base md:text-lg max-w-md">
            {PROFILE.tagline} I craft fast, accessible, and memorable web experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic strength={0.25}>
              <a href={PROFILE.resume} download className="neo-btn">
                <Download size={18} strokeWidth={2.5} />
                Download Resume
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button onClick={() => scrollToSection('contact')} className="neo-btn neo-btn-pink">
                <Mail size={18} strokeWidth={2.5} />
                Contact Me
              </button>
            </Magnetic>
          </div>

          {/* Inline quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            className="mt-12 flex items-center gap-8"
          >
            {[
              ['24+', 'Projects', 'text-accent'],
              ['18+', 'Technologies', 'text-accent2'],
              ['350+', 'Problems Solved', 'text-highlight'],
            ].map(([val, label, color]) => (
              <div key={label}>
                <div className={`font-heading font-bold text-2xl md:text-3xl ${color}`}>{val}</div>
                <div className="font-body text-text2 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>

          <motion.button
            onClick={() => scrollToSection('about')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="mt-10 flex items-center gap-2 font-btn text-sm text-text2 hover:text-accent transition-colors group"
          >
            <span className="tracking-widest uppercase">Scroll</span>
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ArrowDown size={18} />
            </motion.span>
          </motion.button>
        </motion.div>

       {/* Right — profile portrait */}
<motion.div
  initial={{ opacity: 0, y: 40, scale: 0.9 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.8, delay: 2, ease: 'easeOut' }}
  className="relative mx-auto w-full max-w-sm hidden sm:block"
>
  <motion.div
    animate={{ y: [0, -14, 0] }}
    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    whileHover={{ scale: 1.03, rotate: 1.5 }}
    className="relative aspect-[4/5] rounded-neo overflow-hidden border-3 border-white shadow-neo"
  >
    <img
      src={PROFILE.avatar}
      alt={PROFILE.name || 'Alex Carter'}
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* pulsing glow */}
  <motion.div
    animate={{ opacity: [0.2, 0.4, 0.2], scale: [0.95, 1, 0.95] }}
    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    className="absolute -inset-4 -z-10 rounded-neo bg-accent/20 blur-3xl"
  />

  {/* floating badge */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
    className="absolute -top-4 -right-4 font-btn text-xs font-bold text-ink bg-highlight rounded-neo px-3 py-1.5 border-3 border-white shadow-neo z-10"
  >
    👋 Say Hi!
  </motion.div>
</motion.div>
      </div>
    </section>
  );
}


