const skills = {
  Frontend: [
    "React",
    "Vite",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Material UI",
    "Font Awesome",
  ],

  Backend: [
    "Java",
    "Spring Boot",
    "REST APIs",
    "JWT Authentication",
    "JPA",
    "Microservices",
  ],

  Database: ["MySQL", "PostgreSQL", "SQL", "Neon DB"],

  DevOps: ["Git", "GitHub", "Docker", "CI/CD", "AWS Fundamentals"],

  Atlassian: [
    "Jira",
    "Jira Service Management",
    "Confluence",
    "Bitbucket",
    "Workflow Automation",
    "Plugin Development",
  ],

  Tools: ["Postman", "IntelliJ IDEA", "VS Code", "Eclipse", "Figma"],
};

function Skills() {
  return (
    <section id="skills" className="skills-section section-panel">
      <div className="section-inner">
        <p className="section-eyebrow">Toolbox</p>

        <h2 className="section-title">
          Technical Skills
        </h2>

        <p className="section-lede">
          Technologies and tools I use to build scalable software solutions.
        </p>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div
              key={category}
              className="skill-card reveal"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3>{category}</h3>

              <div className="tag-list">
                {items.map((skill) => (
                  <span
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skill-stats">
          <div>
            <h4>15+</h4>
            <p>Technologies</p>
          </div>

          <div>
            <h4>5+</h4>
            <p>Major Projects</p>
          </div>

          <div>
            <h4>1+</h4>
            <p>Years Experience</p>
          </div>

          <div>
            <h4>Full Stack</h4>
            <p>Developer</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
