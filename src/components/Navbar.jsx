import { Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tighter text-white">
          DK<span className="text-primary">.</span>
        </a>
        
        <div className="hidden md:flex gap-4 lg:gap-6 text-sm font-medium text-slate-300">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#education" className="hover:text-primary transition-colors">Education</a>
          <a href="#activities" className="hover:text-primary transition-colors">Activities</a>
          <a href="#certifications" className="hover:text-primary transition-colors">Certifications</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/DevaaaZ" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
            <GithubIcon size={20} />
          </a>
          <a href="https://www.linkedin.com/in/devavignesh-k-77200b33b/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
            <LinkedinIcon size={20} />
          </a>
          <a href="https://leetcode.com/u/Devavignesh/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" aria-label="LeetCode">
            <Code2 size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
}
