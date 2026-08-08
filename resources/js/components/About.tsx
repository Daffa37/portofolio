import { Code2, GraduationCap, Sparkles } from 'lucide-react';
import { fallbackProjects, profile, skills } from '../data/portfolio';
import { useCountUp } from '../hooks/useCountUp';
import { useReveal } from '../hooks/useReveal';

function Stat({ target, label, suffix = '' }: { target: number; label: string; suffix?: string }) {
  const { value, ref } = useCountUp(target);
  return (
    <div ref={ref as any} className="text-center">
      <p className="font-display font-bold text-3xl sm:text-4xl text-gradient">
        {value}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm text-ivory/60 mt-1 font-mono">{label}</p>
    </div>
  );
}

export default function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-cyan text-sm mb-2">// tentang saya</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mb-12">
          Kenalan lebih dekat <span className="text-gradient">dengan saya</span>
        </h2>

        <div ref={ref} className="reveal grid md:grid-cols-[240px_1fr] gap-10 items-start">
          <div className="mx-auto md:mx-0">
            <div className="relative w-48 h-48 rounded-3xl bg-grad-main p-1 rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full rounded-[1.3rem] bg-surface flex items-center justify-center overflow-hidden">
                <img
                  src="https://api.dicebear.com/9.x/adventurer/svg?seed=DaffaFirzatullah&backgroundColor=171533"
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-ivory/75 leading-relaxed text-base sm:text-lg">{profile.bio}</p>

            <div className="mt-8 grid grid-cols-3 gap-4 p-6 rounded-2xl bg-surface/60 border border-white/10">
              <Stat target={skills.length} label="Skill Dikuasai" />
              <Stat target={fallbackProjects.length} label="Project Dibuat" />
              <Stat target={2023} label="Mulai Kuliah" />
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-surface/60 border border-white/10 flex gap-3 items-start hover:border-violet/50 transition-colors">
                <GraduationCap className="text-violet shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-sm">Pendidikan</p>
                  <p className="text-xs text-ivory/60 mt-1">Teknik Informatika, UNINDRA</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface/60 border border-white/10 flex gap-3 items-start hover:border-pink/50 transition-colors">
                <Code2 className="text-pink shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-sm">Fokus</p>
                  <p className="text-xs text-ivory/60 mt-1">Web Development Full-Stack</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface/60 border border-white/10 flex gap-3 items-start hover:border-amber/50 transition-colors">
                <Sparkles className="text-amber shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-sm">Status</p>
                  <p className="text-xs text-ivory/60 mt-1">Terbuka untuk magang</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
