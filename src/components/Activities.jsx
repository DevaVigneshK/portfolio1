import { Trophy, Users } from 'lucide-react';

export default function Activities() {
  return (
    <section id="activities" className="section-container">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary text-xl">05.</span> Activities & Achievements
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* NSS Section */}
        <div className="glass-card">
          <div className="flex items-center gap-3 mb-6 text-white">
            <Users className="text-primary" size={24} />
            <h3 className="text-xl font-bold">NSS (National Service Scheme)</h3>
          </div>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>Active volunteer</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>Participated in 2 college-level camps</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>Participated in National Integration Camp – Hyderabad</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>Served as Team Lead during camp activities</span>
            </li>
          </ul>
        </div>

        {/* Sports Section */}
        <div className="glass-card">
          <div className="flex items-center gap-3 mb-6 text-white">
            <Trophy className="text-primary" size={24} />
            <h3 className="text-xl font-bold">Sports & Leadership</h3>
          </div>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>Sports Captain – Information Department</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>1st Prize – Shot Put (2025)</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>1st Prize – Javelin Throw (2025)</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-primary mt-1">▹</span>
              <span>1st Prize – Shot Put (2026)</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
