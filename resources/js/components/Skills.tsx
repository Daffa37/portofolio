import { useMemo, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { skills } from '../data/portfolio';
import { Skill } from '../types';

const CATEGORIES: Array<Skill['category'] | 'Semua'> = ['Semua', 'Backend', 'Frontend', 'Tools'];

const CATEGORY_COLOR: Record<Skill['category'], string> = {
  Backend: 'hover:border-violet/60 hover:text-violet',
  Frontend: 'hover:border-pink/60 hover:text-pink',
  Tools: 'hover:border-amber/60 hover:text-amber',
};

export default function Skills() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('Semua');
  const ref = useReveal<HTMLDivElement>();

  const filtered = useMemo(
    () => (filter === 'Semua' ? skills : skills.filter((s) => s.category === filter)),
    [filter]
  );

  return (
    <section id="skills" className="py-24 px-5 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-pink text-sm mb-2">// keahlian</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
          Tools &amp; teknologi <span className="text-gradient">yang saya pakai</span>
        </h2>
        <p className="text-ivory/60 mb-8 max-w-xl">
          Klik kategori di bawah untuk memfilter skill sesuai bidangnya.
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-mono border transition-all ${
                filter === cat
                  ? 'bg-grad-main text-ink border-transparent font-semibold'
                  : 'border-white/15 text-ivory/70 hover:border-white/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={ref} className="reveal flex flex-wrap gap-3">
          {filtered.map((skill, i) => (
            <span
              key={skill.name}
              style={{ transitionDelay: `${i * 30}ms` }}
              className={`group px-4 py-2.5 rounded-xl bg-surface border border-white/10 font-mono text-sm cursor-default transition-all hover:-translate-y-1 ${CATEGORY_COLOR[skill.category]}`}
            >
              <span className="text-ivory/40 group-hover:text-inherit">import</span> {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
