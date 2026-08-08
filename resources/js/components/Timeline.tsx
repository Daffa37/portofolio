import { GitBranch, GitCommitHorizontal } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { timeline } from '../data/portfolio';

const BRANCH_COLOR = {
  main: 'text-violet border-violet bg-violet/15',
  dev: 'text-cyan border-cyan bg-cyan/15',
} as const;

export default function Timeline() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="timeline" className="py-24 px-5 bg-surface/30">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-cyan text-sm mb-2">// git log --pendidikan</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mb-12">
          Perjalanan <span className="text-gradient">saya</span>
        </h2>

        <div ref={ref} className="reveal relative pl-8 border-l-2 border-white/10 space-y-10">
          {timeline.map((item) => (
            <div key={item.id} className="relative">
              <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-ink border-2 border-violet flex items-center justify-center">
                <GitCommitHorizontal size={12} className="text-violet" />
              </span>

              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono border ${BRANCH_COLOR[item.branch]}`}
                >
                  <GitBranch size={11} /> {item.branch}
                </span>
                <span className="font-mono text-xs text-ivory/40">{item.period}</span>
              </div>

              <h3 className="font-display font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-violet-light font-mono mb-2">{item.place}</p>
              <p className="text-sm text-ivory/65 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
