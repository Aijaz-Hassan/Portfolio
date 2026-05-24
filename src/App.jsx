import { useState } from "react";
import Header from "./components/Header";
import Icon from "./components/Icon";
import SectionHeading from "./components/SectionHeading";
import {
  education,
  experience,
  navigation,
  profile,
  projects,
  skills,
  stats,
} from "./data/portfolio";

const resumeUrl = `${import.meta.env.BASE_URL}Aijaz-Hassan-Frontend-Developer-Resume.html`;

function App() {
  const [status, setStatus] = useState("");

  const sendMessage = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `${formData.get("message")}\n\nFrom: ${formData.get("name")} (${formData.get("email")})`,
    );

    setStatus("Opening your email application...");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Header name={profile.name} navigation={navigation} resumeUrl={resumeUrl} />
      <main>
        <section className="hero" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <div className="hero-content reveal">
              <p className="availability">
                <span />
                {profile.availability}
              </p>
              <p className="hello">Hello, I&apos;m</p>
              <h1>
                {profile.name}
                <span>{profile.title}</span>
              </h1>
              <p className="hero-summary">{profile.summary}</p>
              <div className="hero-actions">
                <a href="#projects" className="button primary">
                  View Projects
                  <Icon name="arrow" />
                </a>
                <a href={resumeUrl} download className="button secondary">
                  <Icon name="download" />
                  Download Resume
                </a>
              </div>
              <div className="social-links">
                {profile.socialLinks.map((link) => (
                  <a key={link.label} href={link.href} aria-label={link.label}>
                    <Icon name={link.icon} />
                  </a>
                ))}
              </div>
            </div>
            <div className="portrait-wrap reveal delay-one" aria-label="Frontend developer profile graphic">
              <div className="code-card">
                <div className="code-dots"><i /><i /><i /></div>
                <p><span>const</span> developer = {"{"}</p>
                <p className="indent">name: <b>&quot;Aijaz&quot;</b>,</p>
                <p className="indent">skill: <b>&quot;React.js&quot;</b>,</p>
                <p className="indent">experience: <b>&quot;1 year&quot;</b></p>
                <p>{"};"}</p>
              </div>
              <div className="portrait">
                <div className="portrait-ring" />
                <div className="avatar">
                  <div className="avatar-head" />
                  <div className="avatar-body" />
                </div>
                <div className="tech-badge react-badge">
                  <Icon name="react" />
                </div>
                <div className="tech-badge js-badge">
                  <Icon name="javascript" />
                </div>
              </div>
            </div>
          </div>
          <div className="container stat-row">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <SectionHeading
              eyebrow="About Me"
              title="Building interfaces people enjoy using."
              description={profile.about}
            />
            <div className="about-points">
              {["Reusable React components", "API-driven interfaces", "Mobile-first responsive layouts", "Clean Git workflow"].map(
                (point) => (
                  <div key={point}>
                    <Icon name="check" />
                    <span>{point}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        <section className="section muted" id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="Skills"
              title="Tools and technologies"
              description="Core frontend capabilities developed through real internship projects and continuous practice."
              centered
            />
            <div className="skill-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <Icon name={skill.icon} />
                  <div>
                    <h3>{skill.name}</h3>
                    <p>{skill.category}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container experience-grid">
            <SectionHeading
              eyebrow="Internship Experience"
              title="Practical frontend development experience"
              description="Delivering usable, responsive interfaces while learning professional development workflows."
            />
            <article className="experience-card">
              <div className="experience-top">
                <div className="experience-icon"><Icon name="briefcase" /></div>
                <div>
                  <h3>{experience.role}</h3>
                  <p>{experience.company}</p>
                </div>
                <span className="duration">{experience.duration}</span>
              </div>
              <p className="period">{experience.period}</p>
              <ul>
                {experience.responsibilities.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section muted" id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="Projects"
              title="Selected frontend work"
              description="Projects that apply React fundamentals, user experience decisions, and responsive development."
              centered
            />
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-icon"><Icon name={project.icon} /></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <a href="#contact">
                    Discuss project <Icon name="arrow" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container education-grid">
            <SectionHeading
              eyebrow="Education"
              title="Learning foundation"
              description="Academic learning strengthened with focused training in current frontend technologies."
            />
            <div className="education-list">
              {education.map((item) => (
                <article key={item.qualification}>
                  <span>{item.period}</span>
                  <h3>{item.qualification}</h3>
                  <h4>{item.institution}</h4>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Let's create something excellent."
                description="Have a role or project in mind? Reach out to discuss frontend development opportunities."
              />
              <div className="contact-info">
                <a href={`mailto:${profile.email}`}>
                  <Icon name="mail" />
                  <span><small>Email</small>{profile.email}</span>
                </a>
                <div>
                  <Icon name="pin" />
                  <span><small>Location</small>{profile.location}</span>
                </div>
              </div>
              <a href={resumeUrl} download className="button primary resume-cta">
                <Icon name="download" />
                Download Resume
              </a>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <label>
                Your Name
                <input required name="name" type="text" placeholder="Enter your name" />
              </label>
              <label>
                Email Address
                <input required name="email" type="email" placeholder="Enter your email" />
              </label>
              <label>
                Message
                <textarea required name="message" rows="5" placeholder="Tell me about your opportunity" />
              </label>
              <button className="button primary" type="submit">
                Send Message
                <Icon name="send" />
              </button>
              {status && <p className="form-status">{status}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 {profile.name}. Built with React.js.</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default App;
