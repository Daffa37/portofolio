import { Github, Linkedin, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-5 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Hubungi Saya</h2>
        <p className="text-gray-400 mb-10 max-w-xl mx-auto">
          Terbuka untuk peluang magang atau kolaborasi project. Mari terhubung!
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <a
            href="mailto:daffa@example.com"
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
          >
            <Mail size={20} /> Email
          </a>
          <a
            href="https://github.com/Daffa37"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
          >
            <Github size={20} /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/daffa"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
          >
            <Linkedin size={20} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}