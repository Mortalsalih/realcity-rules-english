import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import modules from "../content/modules.json";

type ModuleData = {
  number: number;
  slug: string;
  label: string;
  html: string;
};

const allModules = modules as ModuleData[];

function getHeadings(source: string) {
  const found = Array.from(
    source.matchAll(/<h([23])[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g),
  );
  return found.map((match) => ({
    level: Number(match[1]),
    id: match[2],
    title: match[3].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"'),
  }));
}

export function RulesPage({ slug }: { slug: string }) {
  const current = allModules.find((item) => item.slug === slug) ?? allModules[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const headings = useMemo(() => getHeadings(current.html), [current.html]);
  const topHeadings = headings.filter((heading) => heading.level === 2);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [current.slug]);

  return (
    <div className="rc-site">
      <header className="rc-header">
        <div className="rc-header__inner">
          <Link to="/rules/$module" params={{ module: "general" }} className="rc-brand" aria-label="Real City English rules home">
            <span className="rc-brand__mark">RC</span>
            <span className="rc-brand__words">
              <strong>REAL CITY</strong>
              <small>RULES REFERENCE</small>
            </span>
          </Link>
          <div className="rc-header__right">
            <span className="rc-translation-tag">Unofficial English translation</span>
            <a className="rc-source-link" href="https://realcity.site/rules" target="_blank" rel="noreferrer">Portuguese original <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>

      <main className="rules">
        <div className="rules__layout">
          <aside className="rules-side">
            <p className="rules-side__title">Rules</p>
            <button className="rules-side__toggle" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              <span><small>Module {String(current.number).padStart(2, "0")} of 08</small><strong>{current.label}</strong></span>
              <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
            </button>
            <div className={`rules-side__panel${menuOpen ? " is-open" : ""}`}>
              <nav aria-label="Rules modules">
                <ol className="rules-nav">
                  {allModules.map((item) => (
                    <li key={item.slug}>
                      <Link to="/rules/$module" params={{ module: item.slug }} className={`rules-nav__link${item.slug === current.slug ? " is-active" : ""}`} aria-current={item.slug === current.slug ? "page" : undefined}>
                        <span className="rules-nav__num">{String(item.number).padStart(2, "0")}</span>
                        <span>{item.label}</span>
                      </Link>
                      {item.slug === current.slug && topHeadings.length > 0 && (
                        <ol className="rules-toc">
                          {topHeadings.map((heading) => (
                            <li key={heading.id}><a href={`#${heading.id}`}>{heading.title}</a></li>
                          ))}
                        </ol>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="rules-article">
            <aside className="translation-notice">
              <span className="translation-notice__icon" aria-hidden="true">EN</span>
              <p><strong>Unofficial English translation.</strong> This reference translates the Portuguese rules published by Real City. The original Portuguese text remains authoritative if any wording differs.</p>
            </aside>
            <div dangerouslySetInnerHTML={{ __html: current.html }} />
            <div className="translation-source">
              <span>Source: Real City official rules</span>
              <a href="https://realcity.site/rules" target="_blank" rel="noreferrer">View the original Portuguese rules ↗</a>
            </div>
            <nav className="rc-module-pager" aria-label="Module navigation">
              {current.number > 1 && (
                <Link to="/rules/$module" params={{ module: allModules[current.number - 2].slug }}>
                  <small>Previous module</small><strong>{allModules[current.number - 2].label}</strong>
                </Link>
              )}
              {current.number < 8 && (
                <Link to="/rules/$module" params={{ module: allModules[current.number].slug }} className="rc-module-pager__next">
                  <small>Next module</small><strong>{allModules[current.number].label}</strong>
                </Link>
              )}
            </nav>
          </article>
        </div>
      </main>

      <footer className="rc-footer">
        <div className="rc-footer__inner">
          <div><strong>REAL CITY · ENGLISH RULES</strong><p>Independent, unofficial translation for reference and accessibility.</p></div>
          <a href="https://realcity.site/rules" target="_blank" rel="noreferrer">Original source <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
