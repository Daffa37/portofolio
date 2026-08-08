import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { Project } from '../types';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-surface border border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="h-2 bg-grad-main" />
        <div className="p-6 sm:p-8">
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="absolute top-5 right-5 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X size={16} />
          </button>

          <h3 className="font-display font-bold text-2xl pr-10">{project.title}</h3>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-ivory/70"
              >
                {t}
              </span>
            ))}
          </div>

          <p className="mt-5 text-ivory/75 leading-relaxed text-sm sm:text-base">
            {project.long_description || project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-grad-main text-ink text-sm font-semibold hover:scale-105 transition-transform"
              >
                <ExternalLink size={15} /> Lihat Demo
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-sm font-semibold hover:bg-white/5 transition-colors"
              >
                <Github size={15} /> Source Code
              </a>
            )}
            {!project.demo_url && !project.github_url && (
              <p className="text-xs text-ivory/40 font-mono">Link belum tersedia untuk project ini.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
