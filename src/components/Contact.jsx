import { Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="section-container max-w-2xl text-center pb-32">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact</h2>
      <p className="text-slate-400 text-lg mb-12 leading-relaxed">
        Currently open to opportunities in Full Stack Development. 
        Feel free to connect for collaboration, projects, or professional discussions.
      </p>
      
      <div className="flex justify-center gap-6">
        <a href="https://github.com/DevaaaZ" target="_blank" rel="noreferrer" className="p-4 glass-card hover:text-primary transition-colors hover:-translate-y-1" aria-label="GitHub">
          <GithubIcon size={24} />
        </a>
        <a href="https://www.linkedin.com/in/devavignesh-k-77200b33b/" target="_blank" rel="noreferrer" className="p-4 glass-card hover:text-primary transition-colors hover:-translate-y-1" aria-label="LinkedIn">
          <LinkedinIcon size={24} />
        </a>
        <a href="https://leetcode.com/u/Devavignesh/" target="_blank" rel="noreferrer" className="p-4 glass-card hover:text-primary transition-colors hover:-translate-y-1" aria-label="LeetCode">
          <Code2 size={24} />
        </a>
      </div>
    </section>
  );
}
