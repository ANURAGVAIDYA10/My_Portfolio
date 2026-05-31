function Contact() {
  return (
    <section id="contact" className="contact-section section-panel">
      <div className="section-inner contact-inner">
        <p className="section-eyebrow">Get In Touch</p>

        <h2 className="section-title">
          Let's Build Something Amazing Together
        </h2>

        <p className="section-lede">
          I'm always open to discussing new opportunities, collaborations,
          innovative projects, or full-stack development roles. Feel free to
          reach out and let's connect.
        </p>

        <div className="contact-grid">
          <div className="contact-card reveal">
            <h3>Phone</h3>
            <a href="tel:+917620117486">+91 76201 17486</a>
          </div>

          <div className="contact-card reveal">
            <h3>Email</h3>
            <a href="mailto:anuragvaidya710@gmail.com">
              anuragvaidya710@gmail.com
            </a>
          </div>

          <div className="contact-card reveal">
            <h3>Location</h3>
            <p>Pune, Maharashtra, India</p>
          </div>
        </div>

        <div className="availability-card reveal">
          <h3>Available For</h3>

          <div className="tag-list centered-tags">
            {[
              "Full Stack Development",
              "Java Development",
              "Spring Boot Projects",
              "React Applications",
              "Atlassian Solutions",
              "Freelance Projects",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Anurag Vipin Vaidya. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}

export default Contact;
