import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-ivory/50 text-center sm:text-left">
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Laravel, React &amp; Tailwind.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-violet hover:text-violet transition-colors"
          >
            <Github size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan hover:text-cyan transition-colors"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-pink hover:text-pink transition-colors"
          >
            <Mail size={15} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Kembali ke atas"
            className="w-9 h-9 rounded-full bg-grad-main text-ink flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
