import { Menu, Moon, SunMedium, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';

const LINKS = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'skills', label: 'Skill' },
  { id: 'projects', label: 'Project' },
  { id: 'timeline', label: 'Perjalanan' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [light, setLight] = useState(false);
  const active = useScrollSpy(LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', light);
  }, [light]);

  function goTo(id: string) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink/80 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <button
          onClick={() => goTo('home')}
          className="font-display font-bold text-lg tracking-tight flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-lg bg-grad-main flex items-center justify-center text-ink text-sm">
            DF
          </span>
          <span className="hidden sm:inline">daffa.dev</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 font-mono text-sm">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => goTo(link.id)}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  active === link.id
                    ? 'bg-white/10 text-transparent bg-clip-text bg-grad-main'
                    : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Ganti tema"
            onClick={() => setLight((v) => !v)}
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
          >
            {light ? <Moon size={16} /> : <SunMedium size={16} />}
          </button>
          <button
            aria-label="Buka menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full border border-white/10 flex items-center justify-center"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-5 pb-5 font-mono text-sm animate-fade-up">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => goTo(link.id)}
                className={`w-full text-left px-3 py-2 rounded-lg ${
                  active === link.id ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
