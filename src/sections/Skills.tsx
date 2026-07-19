import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import * as Si from 'react-icons/si';
import * as Di from 'react-icons/di';
import type { IconType } from 'react-icons';
import { Orbit, Code2, LayoutTemplate, Server, Database, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  Programming: Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

const COLOR_MAP = {
  accent: {
    text: 'text-accent',
    border: 'border-accent',
    bg: 'bg-accent',
    shadow: 'shadow-neo',
    ring: 'shadow-[0_0_0_4px_rgba(0,245,212,0.18)]',
  },
  accent2: {
    text: 'text-accent2',
    border: 'border-accent2',
    bg: 'bg-accent2',
    shadow: 'shadow-neo-pink',
    ring: 'shadow-[0_0_0_4px_rgba(241,91,181,0.18)]',
  },
  highlight: {
    text: 'text-highlight',
    border: 'border-highlight',
    bg: 'bg-highlight',
    shadow: 'shadow-neo-yellow',
    ring: 'shadow-[0_0_0_4px_rgba(254,228,64,0.18)]',
  },
} as const;

function resolveIcon(name: string): IconType | null {
  const lib = (Si as Record<string, IconType>)[name] ?? (Di as Record<string, IconType>)[name];
  return lib ?? null;
}

function SkillBar({ skill, color, delay }: { skill: { name: string; level: number; icon: string }; color: SkillCategory['color']; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const Icon = resolveIcon(skill.icon);
  const c = COLOR_MAP[color];

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.3 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon className={`${c.text} text-lg`} />}
          <span className="font-heading font-semibold text-white text-sm">{skill.name}</span>
        </div>
        <span className={`font-btn text-xs font-bold ${c.text}`}>{skill.level}%</span>
      </div>
      <div className="h-2.5 bg-white/5 border border-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${c.bg} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: shown ? `${skill.level}%` : 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

// Position N badges evenly around a circle of given radius (%).
function orbitPos(i: number, total: number, radius: number) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return {
    left: `calc(50% + ${Math.cos(angle) * radius}%)`,
    top: `calc(50% + ${Math.sin(angle) * radius}%)`,
  };
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const cat = SKILLS[active];
  const c = COLOR_MAP[cat.color];

  return (
    <section id="skills" className="relative py-24 md:py-32 px-5 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <SectionHeading
        index="02"
        tag="Skills"
        title={
          <>
            Tools I <span className="text-accent2">wield.</span>
          </>
        }
        subtitle="Click an orbiting category to see what's inside."
      />

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">
        {/* Orbit */}
        <div className="relative mx-auto w-full max-w-[420px] aspect-square">
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-white/10" />
          <div className="absolute inset-[38%] rounded-full border-2 border-dashed border-white/10" />

          {/* center hub */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 md:h-28 md:w-28 rounded-full grid place-items-center bg-card border-3 ${c.border} ${c.shadow} z-20`}
          >
            <Orbit className={c.text} size={30} strokeWidth={2} />
          </motion.div>

          {SKILLS.map((s, i) => {
            const pos = orbitPos(i, SKILLS.length, 42);
            const Icon = CATEGORY_ICONS[s.category] ?? Code2;
            const isActive = i === active;
            const col = COLOR_MAP[s.color];
            return (
              <motion.button
                key={s.category}
                onClick={() => setActive(i)}
                style={pos}
                animate={{ y: [0, i % 2 === 0 ? -12 : 12, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                whileHover={{ scale: 1.12 }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 z-10`}
              >
                <span
                  className={`h-14 w-14 md:h-16 md:w-16 grid place-items-center rounded-full border-3 bg-ink transition-all ${
                    isActive ? `${col.border} ${col.text} ${col.ring} scale-110` : 'border-white/25 text-white/60 group-hover:border-white'
                  }`}
                >
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <span
                  className={`font-btn text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    isActive ? col.text : 'text-text2 group-hover:text-white'
                  }`}
                >
                  {s.category}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Active category panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className={`neo-card p-6 md:p-8 ${c.shadow}`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading font-bold text-xl md:text-2xl text-white">{cat.category}</h3>
              <span className={`font-btn text-xs font-bold ${c.text} border-2 ${c.border} rounded-full px-3 py-1`}>
                {cat.skills.length} skills
              </span>
            </div>
            <div className="space-y-4">
              {cat.skills.map((s, i) => (
                <SkillBar key={s.name} skill={s} color={cat.color} delay={i * 0.06} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
