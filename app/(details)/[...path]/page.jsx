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
    "Full stack developer from Kerala, India. I work with React, Django and PostgreSQL.",
  ],
  achievements: [
    "Achievements",
    "Achievements and certificates",
    "Hackathons and events I’ve taken part in, with team results and links to what we built.",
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
    ? [project.name, project.name, project.kicker]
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

function CaseStudy({ p, content }) {
  const event = content.achievements.find((a) => a.project === p.slug);
  const team = p.slug === "opspilot" || p.slug === "regretmap";
  const steps = {
    opspilot: [
      [
        "Detect",
        "Health checks flag a failing service. The incident timeline puts those failures next to recent deployments.",
      ],
      [
        "Investigate",
        "OpsPilot gathers service logs and changes from GitHub. The assistant uses that evidence to suggest a cause and a possible fix.",
      ],
      [
        "Review",
        "An operator can inspect the evidence and approve or reject the proposed action. After approval, the system runs the action and checks the service again.",
      ],
    ],
    regretmap: [
      [
        "Explore",
        "Select a place on the map to see what travellers wish they had known before visiting.",
      ],
      [
        "Contribute",
        "Travellers can add a story at a location and comment on other people’s experiences.",
      ],
      [
        "Ask",
        "The assistant uses the stories to answer questions about a destination while the map stays available.",
      ],
    ],
  }[p.slug];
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
          </div>
          <Table
            rows={[
              ["Type", p.kicker],
              ["Technologies", p.stack.join(", ")],
              ...(event
                ? [
                    ["Event", <a href="/achievements">{event.event}</a>],
                    ["Team result", event.result],
                  ]
                : []),
            ]}
          />
        </Section>
        {steps && (
          <>
            <hr className="section-divider" />
            <Section heading="How the Project Works">
              <div className="flow-steps">
                {steps.map(([label, text], i) => (
                  <div className="flow-step" key={label}>
                    <div className="step-num">{i + 1}</div>
                    <div className="step-text">
                      <strong>{label}</strong> — {text}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}
        {p.contribution && (
          <>
            <hr className="section-divider" />
            <Section heading="My Contribution">
              <div className="prose">
                <p>{p.contribution}</p>
              </div>
              {p.source?.startsWith("https://github.com/") && (
                <a className="link-btn primary" href={p.source + "/commits?author=MrNihalT"}>
                  <i className="bi bi-git" />
                  View my commits
                </a>
              )}
            </Section>
          </>
        )}
        {team && (
          <>
            <hr className="section-divider" />
            <Section heading="Collaborators">
              <div className="prose">
                <p>
                  Built with <a href="https://shamiltp.me/">Shamil TP</a>
                  {p.slug === "opspilot" && (
                    <>
                      , <a href="https://github.com/GiftyMerin">GiftyMerin</a> and{" "}
                      <a href="https://github.com/ekthavijayesh">ekthavijayesh</a>
                    </>
                  )}
                  .
                </p>
              </div>
            </Section>
          </>
        )}
      </div>
      <aside className="sidebar-column">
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
