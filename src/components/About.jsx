export default function About() {
  return (
    <section id="about" className="section-container">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
        <span className="text-primary text-xl">01.</span> About Me
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>
      
      <div className="glass-card leading-relaxed text-slate-300">
        <p>
          Hello! I'm Devavignesh, a motivated full stack developer seeking opportunities 
          to apply my technical skills and academic knowledge. I enjoy creating things that 
          live on the internet, whether that be websites, applications, or anything in between.
        </p>
        <p className="mt-4">
          I am passionate about building scalable applications and contributing through 
          innovative thinking and continuous learning. My focus is on writing clean, 
          accessible, and efficient code to create engaging user experiences.
        </p>
      </div>
    </section>
  );
}
