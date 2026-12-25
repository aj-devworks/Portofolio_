import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <div className="about-image-wrapper">
            <div className="about-image-frame">
              <img
                src="/Abdinasir.png"
                alt="Portrait of Abdinasir"
                className="about-image"
              />
            </div>
          </div>

          <div className="about-text">
            <h2 className="section-title">About me</h2>

            <p className="about-lead">
              I’m Abdinasir, a full-stack developer who builds web apps and
              AI-powered applications, from the database to the button someone
              clicks.
            </p>
            <p>
              I work with React on the frontend, Flask and REST APIs on the
              backend, and PostgreSQL for data. I also use the Claude API to add
              AI features that help people get real tasks done.
            </p>
            <p>
              At Moringa School, I led a team through our full-stack capstone: I
              designed the API, ran the sprints and helped ship a working
              product.
            </p>
            <p>
              Outside of projects, I’m usually exploring a new tool or reading
              about system design, because I like knowing why things are built
              the way they are.
            </p>

            <ul className="about-stack" aria-label="Tech stack">
              {[
                "React",
                "JavaScript",
                "Python",
                "Flask",
                "PostgreSQL",
                "Claude API",
              ].map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
