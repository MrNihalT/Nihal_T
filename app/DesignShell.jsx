import { registry } from "../lib/template/design-registry";
import KeralaClock from "./KeralaClock";
import Portfolio from "./Portfolio";
import { sprite } from "../lib/template/sprite";

export default function DesignShell({ content, children }) {
  return (
    <>
      <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: sprite }} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {children}
      <aside className="design-dock" aria-label="Site design">
        <KeralaClock />
        <details className="choose-design">
          <summary className="design-dock__label" aria-label="Choose a design">
            <span className="design-dock__kicker">Design</span>
            <span className="design-dock__name" id="design-name">
              Default
            </span>
            <span className="design-dock__index" id="design-index" aria-hidden="true" />
          </summary>
          <nav className="design-options" aria-label="Design choices">
            {registry.designs.map(({ id, name }) => (
              <a key={id} href={"?design=" + id}>
                {name}
              </a>
            ))}
          </nav>
        </details>
        <button type="button" className="design-dock__button" id="surprise-me" aria-label="Surprise me">
          <svg className="icon" aria-hidden="true" focusable="false">
            <use href="#i-shuffle" />
          </svg>
          <span>Surprise me</span>
        </button>
      </aside>
      <Portfolio content={content} />
    </>
  );
}
