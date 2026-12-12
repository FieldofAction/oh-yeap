import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { THEMES } from "./data/themes";
import { SEED, isHidden } from "./data/seed";
import { DEV_MODE } from "./lib/devMode";
import usePublicSystemCondition from "./hooks/usePublicSystemCondition";
import useSmoothScroll, { scrollTopNow } from "./hooks/useSmoothScroll";
import useDevModeShortcut from "./hooks/useDevModeShortcut";
import useExplorationStore from "./store/useExplorationStore";
import Public from "./components/Public";
import Models from "./components/Models";
import SiteFooter from "./components/SiteFooter";
import PublicSidebar from "./components/PublicSidebar";
import DevModeBar from "./components/DevModeBar";
import About from "./components/About";
import Colophon from "./components/Colophon";
import SiteIndex from "./components/SiteIndex";
import Canon from "./components/Canon";
import MaterialsDetail from "./components/details/MaterialsDetail";
import PatternLanguage from "./components/PatternLanguage";
import PatioBeach from "./components/PatioBeach";
import Superconscious from "./components/Superconscious";
import HotelNest from "./components/HotelNest";
import Flowers from "./components/Flowers";
import Galaxy from "./components/Galaxy";
import Resume from "./components/Resume";
import { DualLensToggle, DualLensBar } from "./components/PatternLens";
import WritingDetail from "./components/details/WritingDetail";
import CaseStudyDetail from "./components/details/CaseStudy";
import SketchbookDetail from "./components/details/Sketchbook";
import SpecSheetDetail from "./components/details/SpecSheet";
import TheoryDetail from "./components/details/TheoryDetail";

// Public bundle — no Studio views, no ASU store, no agent prompts.
// Studio lives at studio.fieldofaction.org behind Vercel auth.

const VIEW_TO_HASH = {
  patiobeach: "patio-beach",
  superconscious: "share-location",
  canon: "relational-design",
  materials: "materials-in-relation",
  about: "about",
  colophon: "colophon",
  models: "mental-models",
  patterns: "pattern-language",
  hotelnest: "hotel/nest",
  flowers: "bloom",
  galaxy: "galaxy",
  resume: "resume",
  siteindex: "index",
};
const HASH_TO_VIEW = Object.fromEntries(
  Object.entries(VIEW_TO_HASH).map(([view, hash]) => [hash, view])
);
const PUBLIC_VIEWS = new Set([
  "public", "patiobeach", "superconscious", "canon", "materials", "about",
  "colophon", "models", "patterns", "hotelnest", "flowers", "galaxy", "resume", "siteindex",
]);
const viewFromHash = () => {
  const hash = typeof window !== "undefined"
    ? window.location.hash.replace(/^#\/?/, "")
    : "";
  const target = HASH_TO_VIEW[hash] || "public";
  return PUBLIC_VIEWS.has(target) ? target : "public";
};

const HASH_ITEM_RE = /^#\/?item\/([^/?#]+)$/;
const hashItemId = () => {
  if (typeof window === "undefined") return null;
  const m = window.location.hash.match(HASH_ITEM_RE);
  return m ? decodeURIComponent(m[1]) : null;
};
// Prefer a stable, human-readable slug so shared links survive reloads.
// (item.id is a random uid() regenerated each load and is not shareable.)
const itemHashKey = (item) => item.slug || item.id;
const findItemByHash = (key) => key ? (SEED.find(c => c.slug === key) || SEED.find(c => c.id === key) || null) : null;
const pushHashForItem = (item) => {
  const target = `#item/${encodeURIComponent(itemHashKey(item))}`;
  if (window.location.hash !== target) {
    window.history.pushState({ itemId: item.id }, "", target);
  }
};

const WORK_VIEWS = new Set(["public", "superconscious", "patiobeach", "flowers", "galaxy"]);
const CANON_VIEWS = new Set(["canon", "materials"]);
const INFO_VIEWS = new Set(["about", "colophon", "siteindex"]);
// Work views honor a visitor-controllable light preference (daylight) over the default dark (threshold).
const readWorkLight = () =>
  typeof window !== "undefined" && localStorage.getItem("foa-work-light") === "1";
const themeForView = (v, workLight = readWorkLight()) =>
  WORK_VIEWS.has(v) ? (workLight ? "daylight" : "threshold") :
  CANON_VIEWS.has(v) ? "canon" :
  INFO_VIEWS.has(v) ? "info" : "light";

function cv(t) {
  return {
    "--bg": t.bg, "--fg": t.fg, "--fm": t.fm, "--ff": t.ff,
    "--bd": t.bd, "--sf": t.sf, "--sfh": t.sfh, "--cbg": t.cbg, "--ch": t.ch,
    "--ac1": t.ac1, "--ac2": t.ac2,
  };
}

export default function PublicApp() {
  const [view, setView] = useState(() => viewFromHash());
  const [workLight, setWorkLight] = useState(readWorkLight);
  const [themeKey, setThemeKey] = useState(() => themeForView(viewFromHash(), readWorkLight()));
  const [filter, setFilter] = useState("All");
  const [relFilter, setRelFilter] = useState(null);
  const [egg, setEgg] = useState(false);
  const [lens, setLens] = useState(false);
  const [patternLens, setPatternLens] = useState(false);
  const [showGraph, setShowGraph] = useState(false);
  const [activeItem, setActiveItem] = useState(() => findItemByHash(hashItemId()));
  const [closing, setClosing] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const navigationTimer = useRef(null);
  useEffect(() => () => clearTimeout(navigationTimer.current), []);
  const explorationStore = useExplorationStore();
  const nowState = usePublicSystemCondition();
  useSmoothScroll();
  useDevModeShortcut();

  const enrichedActiveItem = useMemo(() => {
    if (!activeItem?.sketch) return activeItem;
    const merged = explorationStore.getExploration(activeItem.title);
    return merged || activeItem;
  }, [activeItem, explorationStore]);

  // Deep-link Back fix: when the app loads directly on an #item/<slug> URL (a shared
  // link), there's no listing entry behind it in history, so the browser Back button
  // would leave the site. Synthesize a home entry behind the item so Back returns to
  // the listing instead. Runs once on mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const itemHash = window.location.hash;
    if (HASH_ITEM_RE.test(itemHash) && !window.history.state?.itemId) {
      const base = window.location.pathname + window.location.search;
      window.history.replaceState(null, "", base);              // current entry → home (listing)
      window.history.pushState({ itemId: true }, "", itemHash); // re-push the item on top
    }
  }, []);

  const theme = THEMES[themeKey];
  const toggleLens = useCallback(() => setLens(p => !p), []);
  const togglePatternLens = useCallback(() => setPatternLens(p => !p), []);

  const navigateTo = useCallback((target) => {
    clearTimeout(navigationTimer.current);
    if (target === view && !transitioning) return;
    setTransitioning(true);
    setThemeKey(themeForView(target, workLight));
    navigationTimer.current = setTimeout(() => {
      navigationTimer.current = null;
      setView(target);
      scrollTopNow();
      setTransitioning(false);
      const hash = VIEW_TO_HASH[target] || "";
      const desired = hash ? `#${hash}` : "";
      if (window.location.hash !== desired) {
        const url = hash ? desired : window.location.pathname + window.location.search;
        window.history.pushState(null, "", url);
      }
    }, 200);
  }, [view, transitioning, workLight]);

  // Visitor light/dark toggle for the work views. Persists per-visitor; applies live when on a work view.
  const isLight = themeKey === "daylight";
  const toggleWorkLight = useCallback(() => {
    setWorkLight(prev => {
      const next = !prev;
      try { localStorage.setItem("foa-work-light", next ? "1" : "0"); } catch { /* ignore */ }
      if (WORK_VIEWS.has(view)) setThemeKey(next ? "daylight" : "threshold");
      return next;
    });
  }, [view]);

  useEffect(() => {
    const handler = () => {
      // Back/Forward and hash links supersede an unfinished menu transition.
      clearTimeout(navigationTimer.current);
      setTransitioning(false);
      const target = viewFromHash();
      setThemeKey(themeForView(target, workLight));
      setView(target);
      scrollTopNow();
    };
    window.addEventListener("popstate", handler);
    window.addEventListener("hashchange", handler);
    return () => {
      window.removeEventListener("popstate", handler);
      window.removeEventListener("hashchange", handler);
    };
  }, [view, workLight]);

  useEffect(() => {
    const handler = () => {
      const id = hashItemId();
      if (id) {
        const item = findItemByHash(id);
        if (item && item.id !== activeItem?.id) {
          setClosing(false);
          setActiveItem(item);
          scrollTopNow();
        }
      } else if (activeItem) {
        setClosing(true);
        setTimeout(() => { setActiveItem(null); setClosing(false); }, 200);
      }
    };
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, [activeItem]);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    const timer = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.revealed)").forEach(el => obs.observe(el));
    }, 100);
    return () => { clearTimeout(timer); obs.disconnect(); };
  }, [view, filter, relFilter]);

  const openItem = useCallback((item) => {
    if (item.body || item.caseStudy || item.sketch || item.spec || item.theory) {
      setActiveItem(item);
      scrollTopNow();
      pushHashForItem(item);
    }
  }, []);
  const closeItem = useCallback(() => {
    if (hashItemId()) {
      window.history.back();
    } else {
      setClosing(true);
      setTimeout(() => { setActiveItem(null); setClosing(false); }, 200);
    }
  }, []);

  React.useEffect(() => {
    const handler = (e) => {
      const tag = e.target.tagName;
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target.isContentEditable;
      if (e.key === "?" && !e.ctrlKey && !e.metaKey) setEgg(p => !p);
      if ((e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey && !isInput) setLens(p => !p);
      if ((e.key === "p" || e.key === "P") && !e.ctrlKey && !e.metaKey && !isInput) setPatternLens(p => !p);
      if ((e.key === "g" || e.key === "G") && !e.ctrlKey && !e.metaKey && !isInput) setShowGraph(p => !p);
      if (e.key === "Escape") {
        setEgg(false);
        setShowGraph(false);
        setRelFilter(null);
        if (activeItem) closeItem();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeItem, closeItem]);

  // Hidden-from-public items (Wave-1 practice + per-item `hidden: true`) are excluded for visitors.
  // Dev mode (`npm run dev`, or `?dev` on the deployed site) shows everything so unfinished pages can be
  // reviewed in place; visual indicators distinguish hidden material. See src/lib/devMode.js and HIDDEN-ITEMS.md.
  const publicContent = useMemo(
    () => SEED.filter(c => DEV_MODE || !isHidden(c)),
    []
  );

  // The hidden material dev mode is revealing, for the dev bar's list. Empty for visitors.
  const hiddenItems = useMemo(
    () => (DEV_MODE ? SEED.filter(isHidden) : []),
    []
  );

  // Per-section counts of hidden items, used to drive the dev-mode nav + section-header indicators.
  // Empty object for visitors (no indicators rendered).
  const hiddenCounts = useMemo(() => {
    return hiddenItems.reduce((acc, c) => {
      acc[c.section] = (acc[c.section] || 0) + 1;
      return acc;
    }, {});
  }, [hiddenItems]);

  const filtered = useMemo(() => {
    let items = publicContent.filter(c => c.status !== "draft");
    if (relFilter) {
      items = items.filter(c =>
        c.title === relFilter || c.relations?.includes(relFilter) ||
        c.tags?.includes(relFilter)
      );
    } else if (filter !== "All") {
      items = items.filter(c => c.section.toLowerCase() === filter.toLowerCase());
    }
    return items;
  }, [publicContent, filter, relFilter]);

  const handleRelation = useCallback((name) => {
    setFilter("All");
    setRelFilter(prev => prev === name ? null : name);
  }, []);
  const handleFilter = useCallback((f) => {
    setRelFilter(null);
    setFilter(f);
  }, []);
  return (
    <div style={cv(theme)} className={`app-layout${isLight ? " theme-daylight" : ""}`}>
      <PublicSidebar view={view} navigateTo={navigateTo} filter={filter} setFilter={handleFilter} hiddenCounts={hiddenCounts} />
      <div className="app-content">
        <DualLensBar modelActive={lens} patternActive={patternLens} onToggleModel={toggleLens} onTogglePattern={togglePatternLens} onOpenModels={() => navigateTo("models")} onOpenPatterns={() => navigateTo("patterns")} />
        <main className={`view-wrap${transitioning ? " view-leaving" : ""}`}>
          {view === "public" && <Public items={filtered} allItems={publicContent} filter={filter} setFilter={handleFilter} relFilter={relFilter} onRelation={handleRelation} theme={theme} nowState={nowState} onOpen={openItem} lens={lens} patternLens={patternLens} showGraph={showGraph} hiddenCounts={hiddenCounts} isLight={isLight} />}
          {view === "models" && <Models content={publicContent} onOpen={openItem} fg={theme.fg} />}
          {view === "about" && <About theme={theme} />}
          {view === "colophon" && <Colophon />}
          {view === "siteindex" && <SiteIndex navigateTo={navigateTo} />}
          {view === "canon" && <Canon />}
          {view === "materials" && <MaterialsDetail />}
          {view === "patterns" && <PatternLanguage content={publicContent} onOpen={openItem} fg={theme.fg} />}
          {view === "patiobeach" && <PatioBeach />}
          {view === "superconscious" && <Superconscious />}
          {view === "hotelnest" && <HotelNest />}
          {view === "flowers" && <Flowers />}
          {view === "galaxy" && <Galaxy />}
          {view === "resume" && <Resume />}
        </main>

        <SiteFooter />
      </div>

      {activeItem && activeItem.body && !activeItem.caseStudy && !activeItem.sketch && <WritingDetail item={activeItem} allItems={publicContent} closing={closing} onClose={closeItem} onRelation={handleRelation} onOpen={openItem} fg={theme.fg} lens={lens} patternLens={patternLens} />}
      {activeItem && activeItem.caseStudy && <CaseStudyDetail item={activeItem} closing={closing} onClose={closeItem} fg={theme.fg} lens={lens} patternLens={patternLens} />}
      {activeItem && activeItem.sketch && <SketchbookDetail item={enrichedActiveItem} allItems={publicContent} closing={closing} onClose={closeItem} onOpen={openItem} fg={theme.fg} lens={lens} patternLens={patternLens} />}
      {activeItem && activeItem.theory && <TheoryDetail item={activeItem} allItems={publicContent} closing={closing} onClose={closeItem} onOpen={openItem} onRelation={handleRelation} fg={theme.fg} lens={lens} patternLens={patternLens} />}
      {activeItem && activeItem.spec && !activeItem.sketch && !activeItem.theory && <SpecSheetDetail item={activeItem} allItems={publicContent} closing={closing} onClose={closeItem} onOpen={openItem} fg={theme.fg} lens={lens} patternLens={patternLens} />}

      {/* Light/dark toggle — floating, only on work views (home / Superconscious / Patio Beach / Flowers) */}
      {WORK_VIEWS.has(view) && (
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleWorkLight}
          title={isLight ? "Switch to dark" : "Switch to light"}
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
        >
          {isLight ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>
      )}

      <DevModeBar items={hiddenItems} onOpen={openItem} />

      {view !== "models" && view !== "patterns" && <DualLensToggle modelActive={lens} patternActive={patternLens} onToggleModel={toggleLens} onTogglePattern={togglePatternLens} />}

      {egg && (
        <div className="egg-overlay" style={{ position: "fixed", bottom: 20, left: 20, right: 20, zIndex: 200, background: "var(--sf)", border: "1px solid var(--bd)", padding: 20, fontFamily: "var(--sans)", fontSize: 11, color: "var(--fm)", lineHeight: 1.8, maxWidth: 480, animation: "en .3s ease" }}>
          <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ff)", marginBottom: 8 }}>System Condition</div>
          <div><strong style={{ color: "var(--fg)" }}>{nowState.condition}</strong> · Reading {nowState.reading} · Building {nowState.building} · At {nowState.working}</div>
          <div style={{ marginTop: 12, fontSize: 10, color: "var(--ff)" }}>11 agents · {publicContent.length} artifacts · {publicContent.filter(c => c.status === "live").length} live · {lens ? "Model Lens on" : "Model Lens off"} · {patternLens ? "Pattern Lens on" : "Pattern Lens off"}</div>
          <div style={{ marginTop: 8, fontSize: 9, color: "var(--ff)", fontWeight: 300 }}>Press ? to close · M for model lens · P for pattern lens · G for connections · Esc to clear{DEV_MODE ? " · type dev to leave dev mode" : ""}</div>
        </div>
      )}
    </div>
  );
}
