import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ArrowRight, Download, Mail, X, Check, Copy, ArrowUp, Trophy } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from "./SocialIcons";

export const email = "nihal.chiyoor@gmail.com";
export const intro =
  "I build web apps with React, Django and PostgreSQL, from learning platforms to tools for incident response.";
export const skills = {
  Frontend: "React · Next.js · Redux Toolkit · Tailwind CSS",
  Backend: "Python · Django · Django REST Framework · REST APIs",
  Data: "PostgreSQL · MySQL · Redis · Supabase",
  Tools: "Git · Docker · Postman · Swagger · CI/CD",
};
export const titles = {
  about: "About",
  projects: "Projects",
  skills: "Skills",
  experience: "Experience",
  achievements: "Achievements",
  contact: "Contact",
};

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href="https://github.com/MrNihalT">
        <GithubIcon />
      </a>
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/nihal-t-8863b3293">
        <LinkedinIcon />
      </a>
      <a aria-label="Instagram" href="https://www.instagram.com/_nihaal_t">
        <InstagramIcon />
      </a>
      <a aria-label="X" href="https://x.com/_nihaal_t">
        <XIcon />
      </a>
      <a aria-label="Email Nihal" href={"mailto:" + email}>
        <Mail />
      </a>
    </div>
  );
}

export function projectName(title) {
  if (title === title.toUpperCase())
    return title.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
  return title;
}

export function slug(project) {
  return (
    project.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || project.id
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.source_url && (
        <a href={project.source_url} target="_blank" rel="noreferrer">
          Source <ArrowUpRight />
        </a>
      )}
      {project.demo_url && (
        <a href={project.demo_url} target="_blank" rel="noreferrer">
          Live demo <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

export function CaseStudy({ project, event, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      className="case-study"
      aria-labelledby="study-title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <button className="close-study" aria-label="Close project" onClick={close}>
          <X />
        </button>
        <div className="eyebrow">Project overview</div>
        <h2 id="study-title">{projectName(project.title)}</h2>
        <p>{project.description}</p>
        {project.contribution && (
          <>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </>
        )}
        {event && (
          <p className="result">
            <Trophy size={18} /> {event.title} · {event.result} as a team
          </p>
        )}
        <h3>Tech stack</h3>
        <p>{project.tech_stack.join(" · ")}</p>
        <ProjectLinks project={project} />
      </article>
    </dialog>
  );
}

function Contact({ cv }) {
  const [copy, setCopy] = useState("Copy email");
  return (
    <div className="reach">
      <h3>Let’s work together.</h3>
      <p>Have a project in mind or a role to discuss?</p>
      <div className="actions">
        <a className="primary" href={"mailto:" + email}>
          {email} <ArrowUpRight />
        </a>
        <button
          className="secondary"
          aria-live="polite"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              setCopy("Copied");
            } catch {
              setCopy("Select the email to copy");
            }
          }}
        >
          {copy === "Copied" ? <Check /> : <Copy />} {copy}
        </button>
      </div>
      <div className="project-links">
        <a href={cv.fileUrl} target="_blank" rel="noreferrer">
          View résumé <ArrowUpRight />
        </a>
        <a href="/api/resume/download" download>
          Download PDF <Download />
        </a>
      </div>
      <Socials />
    </div>
  );
}

export function SectionBody({ id, projects, achievements, openProject, cv }) {
  switch (id) {
    case "about":
      return (
        <div className="profile">
          <img src="/taj.jpg" alt="Nihal T at the Taj Mahal" loading="lazy" width="240" height="240" />
          <div>
            <h3>I’m Nihal, a full-stack developer based in Kerala, India.</h3>
            <p>
              I like working on both sides of a feature. For a college arts festival, that meant building
              the screens judges use to enter scores and caching the leaderboard in Redis so the audience
              could follow the results.
            </p>
            <p>I also contribute to open source and build projects with friends at hackathons.</p>
            <Socials />
          </div>
        </div>
      );
    case "projects":
      return (
        <div className="work-grid">
          {projects.map((project, i) => (
            <article className="work" key={project.id}>
              <span className="work-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                <button onClick={() => openProject(project)}>
                  {projectName(project.title)} <ArrowUpRight />
                </button>
              </h3>
              <p>{project.description.split("\n")[0]}</p>
              <div className="stack">{project.tech_stack.join(" · ")}</div>
              <div className="work-actions">
                <button
                  onClick={() => openProject(project)}
                  aria-label={"Case study for " + project.title}
                >
                  Case study <ArrowRight />
                </button>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      );
    case "skills":
      return (
        <div className="rows">
          {Object.entries(skills).map(([key, value]) => (
            <article key={key}>
              <h3>{key}</h3>
              <p>{value}</p>
            </article>
          ))}
        </div>
      );
    case "experience":
      return (
        <div className="rows">
          <article>
            <div>
              <span className="eyebrow">From May 2026</span>
              <h3>Open source contributor</h3>
            </div>
            <div>
              <strong>Kerala Toddy Finder</strong>
              <p>
                I worked on map navigation and profile pages, built the favourite shops API and connected
                it to the Next.js interface.
              </p>
            </div>
          </article>
          <article>
            <div>
              <span className="eyebrow">Aug 2023 – May 2026</span>
              <h3>Education</h3>
            </div>
            <div>
              <strong>Bachelor of Computer Applications</strong>
              <p>WMO Imam Gazzali Arts and Science College, Wayanad</p>
            </div>
          </article>
        </div>
      );
    case "achievements":
      return (
        <div className="rows awards">
          {achievements.map((event) => {
            const project = projects.find((p) => p.id === event.project_id);
            return (
              <article key={event.id}>
                <div>
                  <span className="eyebrow">{event.event_dates}</span>
                  <h3>{event.title}</h3>
                  <p>{event.venue}</p>
                </div>
                <div>
                  <strong className="result">
                    <Trophy size={18} />
                    {event.result}
                  </strong>
                  <p>{event.description}</p>
                  <div className="project-links">
                    {project && (
                      <button onClick={() => openProject(project)}>
                        {project.title} <ArrowRight />
                      </button>
                    )}
                    {event.certificate_url && (
                      <a href={event.certificate_url} target="_blank" rel="noreferrer">
                        Certificate <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      );
    case "contact":
      return <Contact cv={cv} />;
  }
}

export function Sections(props) {
  return (
    <div className="sections wrap">
      {props.sections.map((id, index) => (
        <section id={id} key={id}>
          <h2>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {titles[id]}
          </h2>
          <SectionBody id={id} {...props} />
        </section>
      ))}
      <footer>
        © {new Date().getFullYear()} Nihal T{" "}
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
