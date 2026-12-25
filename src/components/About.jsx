import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="px-5 py-16 md:px-6 md:py-24 font-['Source_Sans_3',system-ui,sans-serif]"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <div className="mx-auto w-full max-w-xs md:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-2xl">
              <img
                src="/Abdinasir.png"
                alt="Portrait of Abdinasir"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-['Bricolage_Grotesque',system-ui,sans-serif] text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              About me
            </h2>

            <p className="font-['Bricolage_Grotesque',system-ui,sans-serif] max-w-[62ch] text-xl font-semibold leading-snug md:text-2xl">
              I’m Abdinasir, a full-stack developer who builds web apps and
              AI-powered applications, from the database to the button someone
              clicks.
            </p>
            <p className="max-w-[62ch] text-lg leading-relaxed">
              I work with React on the frontend, Flask and REST APIs on the
              backend, and PostgreSQL for data. I also use the Claude API to add
              AI features that help people get real tasks done.
            </p>
            <p className="max-w-[62ch] text-lg leading-relaxed">
              At Moringa School, I led a team through our full-stack capstone: I
              designed the API, ran the sprints and helped ship a working
              product.
            </p>
            <p className="max-w-[62ch] text-lg leading-relaxed">
              Outside of projects, I’m usually exploring a new tool or reading
              about system design, because I like knowing why things are built
              the way they are.
            </p>

            <ul className="flex flex-wrap gap-2.5 pt-3" aria-label="Tech stack">
              {[
                "React",
                "JavaScript",
                "Python",
                "Flask",
                "PostgreSQL",
                "Claude API",
              ].map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-current px-3.5 py-1.5 text-sm font-medium"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
