import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Github, Loader2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { supabase } from '../lib/supabaseClient';
import { fallbackProjects } from '../data/portfolio';
import { Project } from '../types';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Semua');
  const [selected, setSelected] = useState<Project | null>(null);
  const ref = useReveal<HTMLDivElement>();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: true });

      if (!cancelled) {
        if (!error && data && data.length > 0) {
          setProjects(data as Project[]);
        }
        setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const techs = useMemo(() => {
    const all = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => all.add(t)));
    return ['Semua', ...Array.from(all)];
  }, [projects]);

  const filtered = useMemo(
    () => (filter === 'Semua' ? projects : projects.filter((p) => p.tech.includes(filter))),
    [projects, filter]
  );

  return (
    <section id="projects" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-amber text-sm mb-2">// project</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
          Beberapa <span className="text-gradient">karya saya</span>
        </h2>
        <p className="text-ivory/60 mb-8 max-w-xl">
          Klik salah satu card untuk melihat detail lengkap project. Data diambil langsung dari
          Supabase{loading && <Loader2 className="inline ml-2 animate-spin" size={14} />}.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {techs.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-full text-sm font-mono border transition-all ${
                filter === t
                  ? 'bg-grad-main text-ink border-transparent font-semibold'
                  : 'border-white/15 text-ivory/70 hover:border-white/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div ref={ref} className="reveal grid sm:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelected(project)}
              className="card-glow group text-left p-6 rounded-2xl bg-surface/60 border border-white/10 hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold text-lg group-hover:text-gradient">
                  {project.title}
                </h3>
                {project.featured && (
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-amber/15 text-amber text-[10px] font-mono uppercase tracking-wide">
                    Unggulan
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-ivory/65 leading-relaxed line-clamp-3">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-ivory/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-4 text-xs font-mono text-ivory/50">
                {project.demo_url && (
                  <span className="inline-flex items-center gap-1">
                    <ExternalLink size={12} /> Demo
                  </span>
                )}
                {project.github_url && (
                  <span className="inline-flex items-center gap-1">
                    <Github size={12} /> Code
                  </span>
                )}
                <span className="ml-auto text-violet group-hover:translate-x-1 transition-transform">
                  Lihat detail →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
