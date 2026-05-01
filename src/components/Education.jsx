export default function Education() {
  return (
    <section id="education" className="section-container">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary text-xl">04.</span> Education
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>

      <div className="max-w-3xl space-y-8">
        <div className="glass-card relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-primary before:rounded-l-2xl">
          <h4 className="text-xl font-bold text-white">B.Tech – Information Technology</h4>
          <div className="text-primary font-medium mt-1 mb-2">National Engineering College, Kovilpatti</div>
          <div className="text-slate-400 text-sm">CGPA: 8.03</div>
        </div>

        <div className="glass-card relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-slate-700 before:rounded-l-2xl">
          <h4 className="text-xl font-bold text-white">HSC</h4>
          <div className="text-primary font-medium mt-1 mb-2">Vimal Matric Hr Sec School</div>
          <div className="text-slate-400 text-sm">Percentage: 83.83%</div>
        </div>
      </div>
    </section>
  );
}
