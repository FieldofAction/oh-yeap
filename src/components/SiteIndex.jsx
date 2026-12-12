import React from "react";

// Everything that is not in the main menu, by name. Views keep their own
// hashes, so every entry is a real link that can be copied or opened in a tab.
const GROUPS = [
  { title: "Projects", items: [
    { key: "patiobeach", hash: "patio-beach", label: "Patio Beach" },
    { key: "superconscious", hash: "share-location", label: "Share Location" },
    { key: "flowers", hash: "bloom", label: "Bloom" },
    { key: "galaxy", hash: "galaxy", label: "Galaxy" },
    { key: "hotelnest", hash: "hotel/nest", label: "Nest" },
  ]},
  { title: "Reference", items: [
    { key: "models", hash: "mental-models", label: "Mental Models" },
    { key: "patterns", hash: "pattern-language", label: "Pattern Language" },
    { key: "colophon", hash: "colophon", label: "Colophon" },
  ]},
  { title: "Elsewhere", items: [
    { href: "https://daniel-dickson.org/", label: "Archive" },
    { href: "https://substack.com/@adickson", label: "Substack" },
    { href: "https://linkedin.com/in/alfred-daniel-dickson-ii-5803423", label: "LinkedIn" },
  ]},
];

export default function SiteIndex({ navigateTo }) {
  const follow = (event, key) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateTo(key);
  };

  return (
    <div className="ab en">
      <div className="ab-header en d1">
        <h1 className="ab-h">Index</h1>
      </div>
      {GROUPS.map(group => (
        <section key={group.title} className="si-group en d2">
          <h2 className="si-h">{group.title}</h2>
          <ul className="si-list">
            {group.items.map(item => (
              <li key={item.label}>
                {item.href
                  ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                  : <a href={`#${item.hash}`} onClick={(event) => follow(event, item.key)}>{item.label}</a>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
