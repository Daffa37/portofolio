import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const typed = useTypewriter(
    ['Mahasiswa Teknik Informatika', 'Web Developer Pemula', 'Laravel & React Enthusiast'],
    50,
    1500
  );

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Gradient blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-violet/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-pink/30 rounded-full blur-3xl animate-blob-slow" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-amber/20 rounded-full blur-3xl animate-blob" />

      <div className="relative max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center w-full">
        <div>
          <p className="font-mono text-cyan text-sm mb-4">
            <span className="text-pink">$</span> whoami
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
            Halo, saya{' '}
            <span className="text-gradient">{profile.name}</span> 👋
          </h1>
          <p className="mt-4 font-mono text-lg sm:text-xl text-ivory/80 h-8">
            {typed}
            <span className="inline-block w-2 h-5 bg-cyan ml-1 align-middle animate-blink" />
          </p>
          <p className="mt-6 text-ivory/70 max-w-lg leading-relaxed">{profile.bio}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-5 py-3 rounded-full bg-grad-main text-ink font-semibold text-sm hover:scale-105 active:scale-95 transition-transform"
            >
              Lihat Project
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-5 py-3 rounded-full border border-white/15 font-semibold text-sm hover:bg-white/5 transition-colors"
            >
              Hubungi Saya
            </button>
            <div className="flex items-center gap-2 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-violet hover:text-violet transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan hover:text-cyan transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-pink hover:text-pink transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Terminal card */}
        <div className="animate-float">
          <div className="rounded-2xl bg-surface/80 border border-white/10 shadow-2xl shadow-violet/10 overflow-hidden backdrop-blur">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-white/5 border-b border-white/10">
              <span className="w-3 h-3 rounded-full bg-pink" />
              <span className="w-3 h-3 rounded-full bg-amber" />
              <span className="w-3 h-3 rounded-full bg-cyan" />
              <span className="ml-3 font-mono text-xs text-ivory/50">profile.ts</span>
            </div>
            <pre className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
              <code>
                <span className="text-violet-light">const</span>{' '}
                <span className="text-cyan">developer</span> = {'{'}
                {'\n  '}
                <span className="text-pink">name</span>:{' '}
                <span className="text-amber">'{profile.name}'</span>,{'\n  '}
                <span className="text-pink">role</span>:{' '}
                <span className="text-amber">'Mahasiswa Teknik Informatika'</span>,{'\n  '}
                <span className="text-pink">campus</span>:{' '}
                <span className="text-amber">'Universitas Indraprasta PGRI'</span>,{'\n  '}
                <span className="text-pink">stack</span>: [
                <span className="text-amber">'Laravel'</span>,{' '}
                <span className="text-amber">'React'</span>,{' '}
                <span className="text-amber">'Supabase'</span>],{'\n  '}
                <span className="text-pink">openToWork</span>:{' '}
                <span className="text-cyan">true</span>,{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll ke bawah"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/40 hover:text-ivory transition-colors animate-bounce"
      >
        <ArrowDown size={22} />
      </button>
    </section>
  );
}
