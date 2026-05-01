import { Award } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary text-xl">06.</span> Certifications
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>

      <div className="max-w-3xl">
        <div className="glass-card relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-primary before:rounded-l-2xl">
          <div className="flex items-center gap-2 text-primary font-medium mb-2">
            <Award size={18} /> Certification
          </div>
          <h3 className="text-xl font-bold text-white leading-tight mb-2">
            Advanced Industry Certification Program in Cloud Infrastructure, Virtualization & Security Operations
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-slate-400 mt-2">
            <span className="font-medium text-slate-300">Seven Hills Cloud Technology, Madurai</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>March 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
