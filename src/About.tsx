import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section section-panel">
      <div className="about-bg-glow about-glow-left"></div>
      <div className="about-bg-glow about-glow-right"></div>

      <div className="section-inner about-wrapper">
        <div className="section-heading reveal">
          <p className="section-eyebrow">Get To Know Me</p>

          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <div className="section-divider"></div>
        </div>

        <div className="about-card reveal">
          <h3 className="about-name">
            Hi, I'm <span>Anurag Vipin Vaidya</span>
          </h3>

          <div className="about-text">
            <p>
              I am a Full Stack Developer based in Pune with professional
              experience building modern web applications using Java,
              Spring Boot, React, Vite, and SQL.
            </p>

            <p>
              Currently working as a Junior Developer and Atlassian Expert,
              I enjoy building scalable solutions and solving real-world
              business challenges through technology.
            </p>

            <p>
              My expertise includes frontend development, backend
              development, API integration, database design, Atlassian Solutions and modern
              software engineering practices.
            </p>

            <p>
              Outside of coding, I enjoy Cricket, Football and Chess. My goal
              is to become a highly skilled software engineer and contribute to
              impactful products.
            </p>
          </div>

          <div className="about-stats">
            <div className="about-stat">
              <h4>1+</h4>
              <span>Years Experience</span>
            </div>

            <div className="about-stat">
              <h4>15+</h4>
              <span>Projects</span>
            </div>

            <div className="about-stat">
              <h4>5+</h4>
              <span>Core Technologies</span>
            </div>

            <div className="about-stat">
              <h4>∞</h4>
              <span>Learning Mindset</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
