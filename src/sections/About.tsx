import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FolderGit2, Cpu, GraduationCap, Lightbulb, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT } from '../data/portfolio';

const ICONS = [FolderGit2, Cpu, GraduationCap, Lightbulb];
const COLORS = ['text-accent', 'text-accent2', 'text-highlight', 'text-accent'];
const SHADOWS = ['hover:shadow-neo', 'hover:shadow-neo-pink', 'hover:shadow-neo-yellow', 'hover:shadow-neo'];

function StatTile({ stat, i }: { stat: { label: string; value: number; suffix: string }; i: number }) {
  const Icon = ICONS[i];
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          setDone(true);
          const dur = 1400;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * stat.value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [stat.value, done]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      whileHover={{ y: -6, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
      className={`neo-card p-5 flex flex-col justify-between h-full ${SHADOWS[i]}`}
    >
      <Icon className={`${COLORS[i]}`} size={26} strokeWidth={2.2} />
      <div>
        <div className="font-heading font-bold text-3xl md:text-4xl text-white leading-none">
          {val}
          <span className={COLORS[i]}>{stat.suffix}</span>
        </div>
        <div className="mt-1.5 font-body text-text2 text-xs md:text-sm">{stat.label}</div>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-5 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <SectionHeading
        index="01"
        tag="About Me"
        title={
          <>
            The person behind <span className="text-accent">the pixels.</span>
          </>
        }
      />

      {/* Bento grid: intro spans wide, goal is tall, 4 stats fill the rest */}
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(140px,auto)] gap-4 md:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="col-span-2 md:col-span-2 md:row-span-2 neo-card p-6 md:p-8 flex flex-col justify-center hover:shadow-neo"
        >
          <span className="section-tag mb-3 inline-block w-fit">Who I am</span>
          <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed">
            {ABOUT.intro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08 }}
          whileHover={{ y: -6, rotate: -1 }}
          className="col-span-2 md:col-span-2 md:row-span-2 neo-card p-6 md:p-8 flex flex-col justify-center border-accent2/50 hover:shadow-neo-pink"
        >
          <Target className="text-accent2 mb-3" size={26} strokeWidth={2.2} />
          <span className="font-heading font-semibold text-accent2 mb-1">Career goal</span>
          <p className="font-body text-text2 text-sm md:text-base leading-relaxed">{ABOUT.goal}</p>
        </motion.div>

        {ABOUT.stats.map((s, i) => (
          <StatTile key={s.label} stat={s} i={i} />
        ))}
      </div>
    </section>
  );
}
