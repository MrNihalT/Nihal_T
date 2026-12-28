import { freelanceShowcase, githubCard } from "../../../lib/template/render-helpers";
import { caseStudies } from "../../../lib/caseStudies";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../lib/template/case-base.css";
import { getContent } from "../../../lib/content";
import DesignShell from "../../DesignShell";
import ContactForm from "../ContactForm";

const pages = {
  about: [
    "About",
    "About Nihal T",
    "Full Stack Developer · MCA Student at St. Joseph’s College (Autonomous), Devagiri.",
  ],
  achievements: [
    "Achievements",
    "Hackathons & Achievements",
    "The hackathons I’ve entered, what our teams built and how we placed.",
  ],
  projects: [
    "Projects",
    "Project Contributions",
    "A look at how each project works, the technologies behind it and my contributions.",
  ],
  contact: [
    "Contact",
    "Contact & Inquiries",
    "Get in touch about engineering roles, freelance projects or technical collaboration.",
  ],
};

async function details(params) {
  const { path } = await params;
  const [key, slug] = path;
  if (!Object.hasOwn(pages, key) || path.length > 2 || (slug && key !== "projects")) notFound();
  const content = await getContent();
  const project = slug && content.projects.find((p) => p.slug === slug);
  if (slug && !project) notFound();
  const [label, title, description] = project
    ? [project.name, project.name, caseStudies.get(project.slug)?.subtitle ?? project.kicker]
    : pages[key];
  return { key, project, content, label, title, description, url: "/" + path.join("/") };
}

export async function generateMetadata({ params }) {
  const { title, description, project, url } = await details(params);
  const summary = project?.summary || description;
  return {
    title: title + " | Nihal T",
    description: summary,
    alternates: { canonical: url },
    openGraph: { title, description: summary, url, images: ["/taj.jpg"] },
  };
}

function Table({ rows }) {
  return (
    <table className="info-table">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <td>{label}</td>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Section({ heading, id, children }) {
  return (
    <section className="content-section" id={id}>
      <h2 className="section-heading">{heading}</h2>
      {children}
    </section>
  );
}

function Widget({ title, children }) {
  return (
    <div className="sidebar-widget">
      <h2 className="widget-title">{title}</h2>
      <div className="stack">{children}</div>
    </div>
  );
}

function Action({ href, icon, children, primary = false }) {
  return (
    <a className={"link-btn link-btn--block" + (primary ? " primary" : "")} href={href}>
      {icon && <i className={"bi bi-" + icon} aria-hidden="true" />}
      {children}
    </a>
  );
}

function StudySection({ heading, children }) {
  return (
    <>
      <hr className="section-divider" />
      <Section heading={heading}>{children}</Section>
    </>
  );
}

function StudyDetails({ study }) {
  return (
    <>
      <StudySection heading="How the Project Works">
        <div className="flow-steps">
          {study.steps.map(([label, text], i) => (
            <div key={label} className="flow-step">
              <div className="step-num">{i + 1}</div>
              <div className="step-text">
                <strong>{label}</strong> — {text}
              </div>
            </div>
          ))}
        </div>
      </StudySection>
      <StudySection heading="Tools & Technologies">
        <Table rows={study.tools} />
        <div>
          <p className="lang-title">Language Breakdown</p>
          <div className="lang-bar" aria-hidden="true">
            {study.languages.map(([label, value]) => (
              <div className="lang-seg" key={label} style={{ width: value + "%" }} />
            ))}
          </div>
          <div className="lang-legend">
            {study.languages.map(([label, value]) => (
              <span key={label}>
                <span className="lang-swatch" />
                {label} {value}%
              </span>
            ))}
          </div>
        </div>
      </StudySection>
      <StudySection heading="Skills Achieved">
        <div className="skills-grid">
          {study.skills.map(([name, desc]) => (
            <div className="skill-card" key={name}>
              <h3 className="skill-name">{name}</h3>
              <p className="skill-desc">{desc}</p>
            </div>
          ))}
        </div>
      </StudySection>
      <StudySection heading="Key Features">
        <ul className="feature-list">
          {study.features.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </StudySection>
    </>
  );
}

function StudyArchitecture({ study }) {
  return (
    <>
      <StudySection heading="Folder Structure">
        <div className="code-block" tabIndex={0} role="region" aria-label="Folder structure">
          <pre>
            <code>{study.folders}</code>
          </pre>
        </div>
      </StudySection>
      <StudySection heading="System Architecture">
        <div className="arch-diagram">
          {study.architecture.map(([title, items], i) => (
            <Fragment key={title}>
              {i > 0 && (
                <div className="arch-arrow" aria-hidden="true">
                  ↕
                </div>
              )}
              <div className="arch-layer">
                <h3 className="arch-layer-title">{title}</h3>
                <div className="arch-items">
                  {items.map((item) => (
                    <span key={item} className="arch-item">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </StudySection>
      <StudySection heading="Collaborators">
        {study.team.map(([name, handle, role]) => (
          <div key={handle} className="collab-card collab-card--stacked">
            <div className="row-center">
              <div className="collab-avatar" aria-hidden="true">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </div>
              <div className="collab-info">
                <h3 className="collab-name">
                  {name} {handle === "shamil-tp" && <span className="role-badge">Repository owner</span>}
                </h3>
                <p className="collab-role">{role}</p>
              </div>
            </div>
            <div className="row-wrap">
              <a className="collab-link" href={"https://github.com/" + handle}>
                <i className="bi bi-github" /> {handle}
              </a>
              {handle === "shamil-tp" && (
                <a className="collab-link" href={study.reference}>
                  Shamil’s case study ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </StudySection>
    </>
  );
}

function StudySidebar({ study }) {
  return (
    <>
      <Widget title="Project Metrics">
        <div className="metric-grid">
          {study.metrics.map(([value, label]) => (
            <div className="metric-item" key={label}>
              <span className="m-val">{value}</span>
              <span className="m-label">{label}</span>
            </div>
          ))}
        </div>
        <p className="meta">
          Figures from our <a href={study.reference}>2026 project snapshot</a>.
        </p>
      </Widget>
      <Widget title="CI/CD Pipeline">
        {study.pipeline.map(([label, text]) => (
          <div key={label} className="custom-metric-row">
            <div>
              <div className="cm-label">{label}</div>
              <div className="cm-note">{text}</div>
            </div>
          </div>
        ))}
      </Widget>
    </>
  );
}

function CaseStudy({ p, content }) {
  const event = content.achievements.find((a) => a.project === p.slug);
  const study = caseStudies.get(p.slug);
  const github = p.source?.startsWith("https://github.com/") ? p.source.replace(/\/$/, "") : null;
  return (
    <>
      <div className="main-column">
        <Section heading="Project Overview">
          <div className="prose">
            {p.description.split(/\n\n+/).map((s, i) => (
              <p style={{ whiteSpace: "pre-line" }} key={i}>
                {s}
              </p>
            ))}
            {study && <p>{study.overview}</p>}
          </div>
          <Table
            rows={[
              ["Project type", p.kicker],
              ...(event
                ? [
                    [
                      "Hackathon",
                      <a href={"/achievements#event-" + event.id}>
                        {event.event} · {event.org}
                      </a>,
                    ],
                    ["Team result", event.result],
                  ]
                : []),
              ...(study
                ? [
                    ["My role", study.role],
                    ["Team", study.team.length + " developers"],
                  ]
                : [["Technologies", p.stack.join(", ")]]),
              ...(github
                ? [
                    [
                      "Repository",
                      <a className="mono-link" href={github}>
                        {github.replace("https://github.com/", "")}
                      </a>,
                    ],
                  ]
                : []),
              ...(p.live
                ? [
                    [
                      "Live project",
                      <a className="mono-link" href={p.live.href}>
                        {new URL(p.live.href).hostname}
                      </a>,
                    ],
                  ]
                : []),
            ]}
          />
        </Section>
        {study && <StudyDetails study={study} />}
        {(p.contribution || study) && (
          <StudySection heading="My Contribution">
            {p.contribution && (
              <div className="prose">
                <p>{p.contribution}</p>
              </div>
            )}
            {study && (
              <ul className="feature-list">
                {study.commits.map(([label, sha]) => (
                  <li key={sha}>
                    {label}{" "}
                    {github && (
                      <a href={github + "/commit/" + sha} className="mono-link">
                        {sha.slice(0, 7)} ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {github && (
              <div className="row-wrap">
                <a className="link-btn primary" href={github + "/commits?author=MrNihalT"}>
                  <i className="bi bi-git" />
                  View my commits
                </a>
                <a className="link-btn" href={github}>
                  Full repository
                </a>
              </div>
            )}
          </StudySection>
        )}
        {study && <StudyArchitecture study={study} />}
      </div>
      <aside className="sidebar-column">
        {study && <StudySidebar study={study} />}
        <Widget title="Tech Stack">
          <div className="prose">
            <ul>
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </Widget>
        <Widget title="Quick Links">
          {p.source && (
            <Action icon="github" href={p.source}>
              GitHub Repo
            </Action>
          )}
          {p.live && (
            <Action primary icon="box-arrow-up-right" href={p.live.href}>
              Live Demo
            </Action>
          )}
          {event && (
            <Action icon="trophy" href={"/achievements#event-" + event.id}>
              {event.event}
            </Action>
          )}
          <Action icon="grid" href="/projects">
            All projects
          </Action>
        </Widget>
      </aside>
    </>
  );
}

function Subpage({ section, content: c }) {
  if (section === "projects")
    return (
      <>
        <div className="project-grid">
          {c.projects.map((p) => (
            <a className="project-card" key={p.id} href={p.caseStudy}>
              <div className="card-icon">
                <i className={"bi bi-" + p.icon} />
              </div>
              <div className="card-content">
                <h2 className="card-title">{p.name}</h2>
                <p className="card-desc">{p.kicker}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="nt-extras" dangerouslySetInnerHTML={{ __html: freelanceShowcase(c) }} />
      </>
    );
  if (section === "achievements")
    return (
      <>
        <div className="main-column">
          {!c.achievements.length && <p>No events published yet.</p>}
          {c.achievements.map((a, i) => {
            const p = c.projects.find((p) => p.slug === a.project);
            return (
              <Fragment key={a.id}>
                {i > 0 && <hr className="section-divider" />}
                <Section id={"event-" + a.id} heading={a.title}>
                  <div className="prose">
                    <p>{a.meta[1]}</p>
                    {p?.contribution && <p>{p.contribution}</p>}
                  </div>
                  <Table
                    rows={[
                      ["Venue", a.org],
                      ["When", a.date.label],
                      ["Team result", a.result],
                      ...(p ? [["Project", <a href={p.caseStudy}>{p.name} case study</a>]] : []),
                    ]}
                  />
                  {a.certificate && (
                    <a className="link-btn" href={a.certificate}>
                      View certificate
                    </a>
                  )}
                </Section>
              </Fragment>
            );
          })}
        </div>
        <aside className="sidebar-column">
          <Widget title="At a glance">
            <Table rows={c.achievements.map((a) => [a.event, a.result])} />
          </Widget>
          <Widget title="Jump to">
            {c.achievements.map((a) => (
              <Action key={a.id} href={"#event-" + a.id}>
                {a.event}
              </Action>
            ))}
          </Widget>
          <Widget title="More about me">
            <Action href="/about" primary>
              About Nihal T
            </Action>
            <Action href="/projects">All projects</Action>
          </Widget>
        </aside>
      </>
    );
  return (
    <>
      <div className="main-column">
        {section === "contact" ? (
          <>
            <Section heading="Send a direct message">
              <ContactForm email={c.contact.email} />
            </Section>
            <hr className="section-divider" />
            <Section heading="Contact details">
              <Table
                rows={[
                  ["Email", <a href={"mailto:" + c.contact.email}>{c.contact.email}</a>],
                  ["Location", c.contact.location],
                  ["Website", <a href="/">nihalt.in</a>],
                ]}
              />
            </Section>
          </>
        ) : (
          <>
            <Section heading="Background">
              <div className="prose">
                {c.person.about.map((s) => (
                  <p key={s}>{s}</p>
                ))}
              </div>
              <p className="page-links">
                <a className="link-btn primary" href="/projects">
                  All projects
                </a>
                <a className="link-btn" href="/achievements">
                  Achievements
                </a>
                <a className="link-btn" href={c.person.resume.href}>
                  Resume (PDF)
                </a>
              </p>
            </Section>
            <hr className="section-divider" />
            <div dangerouslySetInnerHTML={{ __html: githubCard() }} />
            <Section heading="Education">
              <Table rows={c.education.map((e) => [e.title, e.org + " · " + e.meta.join(" ")])} />
            </Section>
            <hr className="section-divider" />
            <Section heading="Experience">
              {c.experience.map((e) => (
                <div className="prose" key={e.org}>
                  <h3>
                    {e.role} · {e.org}
                  </h3>
                  {e.bullets.map(([text]) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              ))}
            </Section>
            <hr className="section-divider" />
            <Section heading="What I use">
              <Table rows={c.skills.map((g) => [g.group, g.items.join(", ")])} />
            </Section>
          </>
        )}
      </div>
      <aside className="sidebar-column">
        <Widget title="Direct channels">
          <Action href={"mailto:" + c.contact.email} icon="envelope-fill" primary>
            {c.contact.email}
          </Action>
          {c.socials.map((s) => (
            <Action key={s.id} href={s.href} icon={s.id}>
              {s.label}
            </Action>
          ))}
        </Widget>
        <Widget title="Live project demos">
          {c.projects
            .filter((p) => p.live)
            .map((p) => (
              <Action key={p.id} href={p.live.href} icon={p.icon}>
                {p.name}
              </Action>
            ))}
        </Widget>
        <Widget title="Resume">
          <Action href={c.person.resume.href}>View PDF</Action>
          <Action primary href="/api/resume/download" icon="download">
            Download PDF
          </Action>
        </Widget>
      </aside>
    </>
  );
}

export default async function Details({ params }) {
  const { key, project, content, label, title, description } = await details(params);
  return (
    <DesignShell>
      <nav className="navbar" aria-label="Site">
        <div className="container nav-container">
          {project ? (
            <a href="/projects" className="back-link">
              <i className="bi bi-arrow-left" /> Back to Projects
            </a>
          ) : (
            <a href="/" className="logo">
              nihalt<span className="highlight">.in</span>
            </a>
          )}
          <ul className="nav-links">
            <li>
              <a href="/">Home</a>
            </li>
            {Object.keys(pages)
              .filter((k) => (project ? k === "contact" : true))
              .map((k) => (
                <li key={k}>
                  <a href={"/" + k} aria-current={key === k ? "page" : undefined}>
                    {pages[k][0]}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </nav>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <div className="container">
          <ol>
            <li>
              <a href="/">Home</a>
            </li>
            {project && (
              <li>
                <a href="/projects">Projects</a>
              </li>
            )}
            <li>
              <span aria-current="page">{label}</span>
            </li>
          </ol>
        </div>
      </nav>
      {project ? (
        <header className="project-header">
          <div className="container header-container">
            <div className="header-icon">
              <i className={"bi bi-" + project.icon} />
            </div>
            <div className="header-info">
              <h1 className="project-title">{title}</h1>
              <p className="project-subtitle">{description}</p>
            </div>
          </div>
        </header>
      ) : (
        <header className="page-header">
          <div className="container">
            <h1 className="page-title">{title}</h1>
            <p className="page-subtitle">{description}</p>
          </div>
        </header>
      )}
      <main id="main" className="main-content">
        <div className={key === "projects" && !project ? "container" : "container content-grid"}>
          {project ? (
            <CaseStudy p={project} content={content} />
          ) : (
            <Subpage section={key} content={content} />
          )}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Nihal T · <a href="/">nihalt.in</a>
            {Object.keys(pages).map((k) => (
              <Fragment key={k}>
                {" "}
                · <a href={"/" + k}>{pages[k][0]}</a>
              </Fragment>
            ))}
          </p>
        </div>
      </footer>
    </DesignShell>
  );
}
