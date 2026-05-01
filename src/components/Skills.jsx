export default function Skills() {
  const skillCategories = [
    { title: "Programming", skills: ["Java"] },
    { title: "Frontend", skills: ["React JS", "Tailwind CSS", "HTML", "CSS", "JavaScript"] },
    { title: "Backend", skills: ["Node.js", "Express.js"] },
    { title: "Database", skills: ["MySQL"] },
    { title: "Tools", skills: ["Figma", "Canva", "Git", "GitHub"] },
    { title: "Core Strengths", skills: ["Problem Solving", "Team Collaboration"] }
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary text-xl">02.</span> Skills
        <div className="h-px bg-slate-800 flex-1 ml-4"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="glass-card">
            <h3 className="text-xl font-semibold text-white mb-6">{category.title}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, i) => (
                <span key={i} className="badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
