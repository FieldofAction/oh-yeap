import React, { useEffect, useRef } from "react";
import { CASE_GROUPS, CASE_STUDIES, PATTERNS, PRINCIPLES, SOURCE_DATE, caseStudiesMarkdown } from "../../data/relational-case-studies";
import "../../styles/research-case-studies.css";

const PRINCIPLE_BY_ID = new Map(PRINCIPLES.map(principle => [principle.id, principle]));
const FOCUSABLE = "a[href], button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export default function ResearchCaseStudies({ item, closing, onClose }) {
  const overlayRef = useRef(null);
  const headingRef = useRef(null);
  const principlesRef = useRef(null);
  const groupRefs = useRef(new Map());
  const principleRefs = useRef(new Map());

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const background = [...overlay.parentElement.children]
      .filter(element => element !== overlay)
      .map(element => ({ element, inert: element.inert, hidden: element.getAttribute("aria-hidden") }));

    document.body.style.overflow = "hidden";
    headingRef.current?.focus({ preventScroll: true });
    for (const { element } of background) {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    }

    const onKeyDown = event => {
      if (event.key !== "Tab") return;
      const controls = [...overlay.querySelectorAll(FOCUSABLE)].filter(element =>
        element.getClientRects().length > 0 &&
        getComputedStyle(element).visibility !== "hidden" &&
        !element.closest("[inert]")
      );
      const first = controls[0];
      const last = controls.at(-1);
      const current = document.activeElement;

      if (!first) {
        event.preventDefault();
        headingRef.current?.focus({ preventScroll: true });
      } else if (event.shiftKey && (current === first || !overlay.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !overlay.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };
    overlay.addEventListener("keydown", onKeyDown);

    return () => {
      overlay.removeEventListener("keydown", onKeyDown);
      for (const { element, inert, hidden } of background) {
        element.inert = inert;
        if (hidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", hidden);
      }
      document.body.style.overflow = previousOverflow;
      const trigger = previousFocus instanceof HTMLElement &&
        previousFocus !== document.body && previousFocus.isConnected &&
        !overlay.contains(previousFocus)
        ? previousFocus
        : document.querySelector(`a[href="#item/${item.slug}"]`) || document.querySelector(".sb-toggle");
      trigger?.focus({ preventScroll: true });
    };
  }, [item.slug]);

  const focusSection = element => {
    if (!element) return;
    element.scrollIntoView({ block: "start", behavior: "auto" });
    element.focus({ preventScroll: true });
  };

  const showPrinciple = id => {
    if (principlesRef.current) principlesRef.current.open = true;
    focusSection(principleRefs.current.get(id));
  };

  const setCasesOpen = open => {
    overlayRef.current?.querySelectorAll("details[data-research-case]").forEach(element => {
      element.open = open;
    });
  };

  const downloadMarkdown = () => {
    const url = URL.createObjectURL(new Blob([caseStudiesMarkdown()], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Relational_Design_Case_Studies.md";
    link.hidden = true;
    overlayRef.current.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      ref={overlayRef}
      className={`cs-overlay research-cases${closing ? " closing" : ""}`}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-cases-title"
    >
      <button type="button" className="rd-back" onClick={onClose}>Back</button>
      <article className="research-cases-inner">
        <header className="research-cases-intro">
          <h1 id="research-cases-title" ref={headingRef} tabIndex={-1}>{item.title}</h1>
          <p>{item.desc}</p>
          <p>
            Each study credits the original designers and connects their documented work to
            the principles of Relational Design. The principle mappings are our interpretations.
          </p>
          <p>
            Recent cases cover releases and design changes from 2024–2026.
            Sources checked {SOURCE_DATE}.
          </p>
        </header>

        <div className="research-cases-actions">
          <button type="button" onClick={() => setCasesOpen(true)} aria-controls="research-case-groups">Expand cases</button>
          <button type="button" onClick={() => setCasesOpen(false)} aria-controls="research-case-groups">Collapse cases</button>
          <button type="button" onClick={downloadMarkdown}>Download Markdown</button>
          <a href="/#relational-design" target="_blank" rel="noopener noreferrer">Read Relational Design</a>
        </div>

        <nav className="research-cases-jumps" aria-label="Case study groups">
          {CASE_GROUPS.map(group => (
            <button key={group.id} type="button" onClick={() => focusSection(groupRefs.current.get(group.id))}>
              {group.title}
            </button>
          ))}
        </nav>

        <details ref={principlesRef} className="research-principles">
          <summary><h2>Principles of Relational Design</h2></summary>
          <dl>
            {PRINCIPLES.map(principle => (
              <div key={principle.id}>
                <dt
                  tabIndex={-1}
                  ref={element => {
                    if (element) principleRefs.current.set(principle.id, element);
                    else principleRefs.current.delete(principle.id);
                  }}
                >{principle.title}</dt>
                <dd>{principle.description}</dd>
              </div>
            ))}
          </dl>
        </details>

        <div id="research-case-groups">
          {CASE_GROUPS.map(group => (
            <section key={group.id} className="research-case-group" aria-labelledby={`research-group-${group.id}`}>
              <h2
                id={`research-group-${group.id}`}
                tabIndex={-1}
                ref={element => {
                  if (element) groupRefs.current.set(group.id, element);
                  else groupRefs.current.delete(group.id);
                }}
              >{group.title}</h2>
              {CASE_STUDIES.filter(study => study.group === group.id).map(study => (
                <details key={study.id} className="research-case" data-research-case={study.id}>
                  <summary><h3>{study.title}</h3></summary>
                  <div className="research-case-content">
                    <p className="research-case-summary">{study.summary}</p>
                    <p className="research-case-credit">{study.credit}{study.year ? ` · ${study.year}` : ""}</p>
                    <h4>Documented mechanism</h4>
                    <p>{study.documented}</p>
                    <h4>Relationship</h4>
                    <p>{study.relationship}</p>
                    <h4>Relational reading</h4>
                    <p>{study.reading}</p>
                    <ul className="research-principle-links" aria-label="Related principles">
                      {study.principles.map(id => {
                        const principle = PRINCIPLE_BY_ID.get(id);
                        return principle ? (
                          <li key={id}>
                            <button type="button" onClick={() => showPrinciple(id)} aria-label={`Read principle: ${principle.title}`}>
                              {principle.title}
                            </button>
                          </li>
                        ) : null;
                      })}
                    </ul>
                    <h4>Transferable move</h4>
                    <p>{study.transfer}</p>
                    <h4>Limits</h4>
                    <p>{study.limits}</p>
                    <h4>Sources</h4>
                    <ul className="research-case-sources">
                      {study.sources.map(source => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </section>
          ))}
        </div>

        <section className="research-case-patterns" aria-labelledby="research-patterns-title">
          <h2 id="research-patterns-title">Patterns to carry into practice</h2>
          {PATTERNS.map(pattern => (
            <div key={pattern.title}>
              <h3>{pattern.title}</h3>
              <p>{pattern.body}</p>
              <p>{pattern.question}</p>
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
