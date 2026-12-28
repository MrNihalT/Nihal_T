import KeralaClock from "../KeralaClock";

const places = [
  ["/", "Home", "house"],
  ["/projects", "Projects", "folder"],
  ["/about", "About", "person-circle"],
  ["/achievements", "Achievements", "trophy"],
  ["/contact", "Contact", "envelope"],
];
function Icon({ name }) {
  return <i className={"bi bi-" + name} aria-hidden="true" />;
}
function Menu({ label, children }) {
  return (
    <details className="finder-menu">
      <summary>{label}</summary>
      <div>{children}</div>
    </details>
  );
}
function Command({ action, label, icon }) {
  return (
    <button type="button" title={label} aria-label={label} data-command={action}>
      <Icon name={icon} />
    </button>
  );
}
export default function DesktopFrame({ children, content, project, section, label }) {
  const { person, projects } = content;
  const links = places.map(([href, name, icon]) => (
    <a key={href} href={href} aria-current={!project && href === "/" + section ? "page" : undefined}>
      <Icon name={icon} />
      {name}
    </a>
  ));
  const title = project?.name || label;
  const close = (
    <a href="/?design=os">
      <Icon name="x-lg" /> Close window
    </a>
  );
  const windowItems = (
    <>
      <button data-command="minimize">
        <Icon name="dash-lg" />
        Minimize
      </button>
      <button data-command="zoom">
        <Icon name="arrows-fullscreen" />
        Toggle full screen
      </button>
      <button data-command="center">
        <Icon name="bounding-box" />
        Center window
      </button>
      {close}
    </>
  );
  return (
    <div className="finder">
      <nav className="finder-ui finder-bar" aria-label="Desktop menu">
        <a href="/?design=os" className="finder-brand">
          <img src={person.photo} alt="" width="22" height="22" />
          {person.name}
        </a>
        <Menu label="File">
          <a href="/projects">
            <Icon name="folder2-open" />
            Open projects
          </a>
          <a href={person.resume.href} target="_blank" rel="noopener">
            <Icon name="file-pdf" />
            Open résumé
          </a>
          <button data-command="print">
            <Icon name="printer" />
            Print
          </button>
          {close}
        </Menu>
        <Menu label="Go">{links}</Menu>
        <Menu label="Window">{windowItems}</Menu>
        <div className="finder-right">
          <a href="/">Home</a>
          <a href="/contact">Contact</a>
          <KeralaClock location={person.location} timeZone={person.timeZone} zoneLabel={person.zoneLabel} />
        </div>
      </nav>
      <div className="finder-ui finder-shortcuts">
        <a href="/projects">
          <Icon name="folder-fill" />
          Projects
        </a>
        <a href="/about">
          <Icon name="file-earmark-person-fill" />
          About
        </a>
        <a href="/contact">
          <Icon name="envelope-fill" />
          Contact
        </a>
      </div>
      <button className="finder-ui finder-restore" data-command="restore">
        <Icon name="window" />
        Restore {title}
      </button>
      <div className="finder-frame">
        <div className="finder-ui finder-toolbar">
          <div className="finder-lights">
            <a aria-label="Close window" title="Close window" href="/?design=os">
              <Icon name="x" />
            </a>
            <Command label="Minimize window" icon="dash" action="minimize" />
            <Command label="Toggle full screen" icon="arrows-angle-expand" action="zoom" />
          </div>
          <Command label="Toggle sidebar" action="sidebar" icon="layout-sidebar" />
          <span className="finder-line" />
          <Command label="Back" action="back" icon="chevron-left" />
          <Command label="Forward" action="forward" icon="chevron-right" />
          <strong>{title}</strong>
          <a className="finder-folder" title="All projects" aria-label="All projects" href="/projects">
            <Icon name="folder2-open" />
          </a>
          <Menu
            label={
              <>
                <Icon name="three-dots" />
                <span className="visually-hidden">More actions</span>
              </>
            }
          >
            {links}
            <hr />
            {windowItems}
          </Menu>
        </div>
        <nav className="finder-ui finder-sidebar" aria-label="Finder sidebar">
          <small>Favorites</small>
          {links}
          {projects.length > 0 && <small>Projects</small>}
          {projects.map((p) => (
            <a href={p.caseStudy} key={p.id} aria-current={p.id === project?.id ? "page" : undefined}>
              <Icon name={p.icon} />
              {p.name}
            </a>
          ))}
        </nav>
        <div className="finder-page">{children}</div>
        <div className="finder-ui finder-path">
          <a href="/">
            <Icon name="display" />
            Desktop
          </a>
          <Icon name="chevron-right" />
          {project && (
            <>
              <a href="/projects">
                <Icon name="folder-fill" />
                Projects
              </a>
              <Icon name="chevron-right" />
            </>
          )}
          <span>
            <Icon name="file-earmark-text" />
            {title}
          </span>
        </div>
      </div>
    </div>
  );
}
