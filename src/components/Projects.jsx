import { Star } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary text-xl">03.</span> Projects
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>

      <div className="space-y-12">
        {/* Featured Project */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-slate-900 border border-slate-700/50 rounded-2xl p-8 lg:p-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Star size={18} className="fill-primary" /> Featured Project
              </div>
              <h3 className="text-3xl font-bold text-white">SmartSplit</h3>
              <p className="text-slate-300 text-lg leading-relaxed bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
                A full-stack MERN application for managing shared expenses. It features 
                JWT-based authentication, real-time balance calculation, and debt settlement. 
                Utilizes a greedy algorithm to minimize the total number of transactions between users.
              </p>
              <ul className="flex flex-wrap gap-3 font-mono text-sm text-slate-400">
                <li>React</li>
                <li>Node.js</li>
                <li>Express</li>
                <li>MongoDB</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Regular Project */}
        <div className="glass-card">
          <h3 className="text-2xl font-bold text-white mb-4">Electricity Usage Monitoring</h3>
          <p className="text-slate-300 mb-6 leading-relaxed">
            An IoT-based electricity usage tracking system using a Smart Plug. 
            Provides real-time data visualization via a web dashboard, helping users 
            optimize energy usage and reduce wastage effectively.
          </p>
          <ul className="flex flex-wrap gap-3 font-mono text-sm text-slate-400">
            <li>IoT</li>
            <li>Web Dashboard</li>
            <li>Data Visualization</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
