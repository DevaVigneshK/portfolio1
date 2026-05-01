export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-5xl mx-auto flex flex-col items-start min-h-[80vh] justify-center">
      <p className="text-primary font-medium mb-4 tracking-wide">Hi, my name is</p>
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
        Devavignesh K.
      </h1>
      <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-8 tracking-tight">
        I build scalable web applications.
      </h2>
      <p className="max-w-xl text-slate-400 text-lg md:text-xl leading-relaxed mb-12">
        I'm a Full Stack Developer passionate about building robust applications 
        and continuously expanding my technical skills to solve complex problems.
      </p>
      <a href="#projects" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-medium transition-colors">
        Check out my work
      </a>
    </section>
  );
}
