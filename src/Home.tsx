import profileImg from "./assets/Anurag_AI.jpeg";
import atlassianImg from "./assets/Atlassian.png";
import javaImg from "./assets/java-png-1720088.webp";
import jiraImg from "./assets/Jira.png";
import resumePdf from "./assets/Anurag_Vaidya__Resume.pdf";
import springbootImg from "./assets/Springboot.png";

const flyingLogos = [
  { name: "Atlassian", image: atlassianImg },
  { name: "Jira", image: jiraImg },
  { name: "Spring Boot", image: springbootImg },
  { name: "Java", image: javaImg },
];

function Home() {
  return (
    <section id="home" className="hero section-panel">
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <div className="hero-card reveal">
        <div className="flying-logo-field" aria-hidden="true">
          {flyingLogos.map((logo, index) => (
            <div className={`flying-logo flying-logo-${index + 1}`} key={logo.name}>
              <span className="logo-wing logo-wing-left"></span>
              <img src={logo.image} alt="" />
              <span className="logo-wing logo-wing-right"></span>
            </div>
          ))}
        </div>

        <nav className="navbar">
          <a className="logo" href="#home" aria-label="Go to home">
            A
          </a>

          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <div className="nav-actions">
            <a
              className="download-cv-btn"
              href={resumePdf}
              download="Anurag_Vaidya__Resume.pdf"
            >
              Download CV
            </a>
            <a className="cv-btn" href="#contact">
              Hire Me
            </a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="profile-container">
            <div className="profile-socials" aria-hidden="true">
              <span>in</span>
              <span>ig</span>
              <span>git</span>
            </div>
            <div className="profile-bg">
              <img
                src={profileImg}
                alt="Anurag Vaidya"
                className="profile-image"
              />
            </div>
            <div className="talk-badge" aria-hidden="true">
              <span>Lets Talk</span>
            </div>
          </div>

          <h1 className="hero-title">
            Anurag <span>Vaidya</span>
          </h1>

          <h3 className="hero-subtitle">
            FULL STACK DEVELOPER | Atlassian Expert
          </h3>

          <p className="hero-description">
            Building scalable web applications, intuitive user experiences,
            and modern digital solutions. Currently working at Holograph
            Technologies, contributing to impactful products and continuously
            learning new technologies.
          </p>

          <a
            className="company-tag"
            href="https://www.holographtechnologies.com/"
            target="_blank"
            rel="noreferrer"
          >
            Holograph Technologies
          </a>

          <a className="scroll-cue" href="#projects" aria-label="Scroll to projects">
            <span></span>
          </a>
        </div>

        <div className="tech-strip">
          <span>Java</span>
          <span>SpringBoot</span>
          <span>Jira</span>
          <span>JSM</span>
          <span>Bitbucket</span>
          <span>React</span>
          <span>JavaScript</span>
          <span>TypeScript</span>
          <span>Node.js</span>
        </div>
      </div>
    </section>
  );
}

export default Home;
