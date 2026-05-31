const projects = [
  {
    title: "CostRoom",
    period: "Ongoing",
    description:
      "SaaS-based license management platform for AWS and Atlassian subscription management.",
    tech: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Neon DB",
      "JWT",
    ],
  },

  {
    title: "RUA Delegation Add-on",
    period: "Ongoing",
    description:
      "Enterprise Atlassian plugin for workflow delegation and automation.",
    tech: [
      "JSM",
      "Jira",
      "Plug in Development",
      "Java",
      "JavaScript",
      "REST APIs",
      "HTML",
      "CSS",
      "Atlassian",
    ],
  },

  {
    title: "Meta Messaging Platform",
    period: "Ongoing",
    description:
      "Business messaging platform integrated with Meta Developer and Business APIs.",
    tech: [
      "React",
      "Spring Boot",
      "Java",
      "MySQL",
      "Meta API",
    ],
  },

  {
    title: "Nexthing",
    period: "Sept - Dec 2025",
    description:
      "Led Asana to Jira and Jira Service Management migrations for a Spain-based client, including workflows, tickets, users, comments, attachments, automation scripting, validation, and post-migration support.",
    tech: [
      "JavaScript",
      "Atlassian Jira",
      "JSM",
      "Asana",
      "Automation Scripting",
    ],
  },

  {
    title: "BookHub",
    period: "2024 - 2025",
    description:
      "Full-stack book recommendation and discovery platform with modern UI and backend services.",
    tech: [
      "React",
      "Spring Boot",
      "MySQL",
      "Material UI",
      "JPA",
    ],
  },

  {
    title: "E-Navigation",
    period: "2023 - 2024",
    description:
      "IoT-based smart navigation system for visually impaired individuals using sensors and embedded systems.",
    tech: ["Arduino", "C++", "IoT", "Embedded Systems"],
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section section-panel">
      <div className="section-inner">
        <p className="section-eyebrow">Selected Work</p>

        <h2 className="section-title">
          Featured Projects
        </h2>

        <p className="section-lede">
          Real-world applications, enterprise solutions, and innovative
          products.
        </p>

        <div className="project-grid">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-card reveal"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="project-card-header">
                <h3>{project.title}</h3>

                <span>
                  {project.period}
                </span>
              </div>

              <p>
                {project.description}
              </p>

              <div className="tag-list">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
