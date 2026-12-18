import React, { useMemo, useCallback, useRef, useState, useEffect } from "react";
import { VIS } from "../../data/seed";
import { HiddenStrip } from "../HiddenIndicators";
import { PatternChipsDetail, AlexanderChipsDetail } from "../PatternLens";
import VideoEmbed from "../VideoEmbed";

const LISTEN_RATES = [1, 1.25, 1.5, 2, 0.75];
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// One narration per piece. `button` sits in the meta row; `bar` is the player
// that stays at the foot of the page while the piece is read.
function useListen(item) {
  const src = item.audioSrc;
  const ref = useRef(null);
  const lastSaved = useRef(0);
  const pending = useRef(0);
  const storageKey = `audio-pos-${item.title}`;
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rateIdx, setRateIdx] = useState(0);

  const save = useCallback(() => {
    const a = ref.current;
    if (a && a.currentTime > 0 && !a.ended) sessionStorage.setItem(storageKey, String(a.currentTime));
  }, [storageKey]);

  const start = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    setOpen(true);
    if (a.currentTime === 0) {
      const saved = parseFloat(sessionStorage.getItem(storageKey));
      if (saved > 0) {
        if (a.readyState >= 1) a.currentTime = saved;
        else pending.current = saved;
      }
    }
    a.play().catch(() => {});
  }, [storageKey]);

  const toggle = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  const close = useCallback(() => {
    const a = ref.current;
    if (a) a.pause();
    save();
    setOpen(false);
  }, [save]);

  const cycleRate = () => {
    const next = (rateIdx + 1) % LISTEN_RATES.length;
    setRateIdx(next);
    if (ref.current) ref.current.playbackRate = LISTEN_RATES[next];
  };

  const onLoaded = () => {
    const a = ref.current;
    if (!a) return;
    if (a.duration) setDuration(a.duration);
    if (pending.current > 0) { a.currentTime = pending.current; pending.current = 0; }
    a.playbackRate = LISTEN_RATES[rateIdx];
  };

  const onTime = () => {
    const a = ref.current;
    if (!a) return;
    setCurrent(a.currentTime);
    const now = Date.now();
    if (now - lastSaved.current >= 5000) { lastSaved.current = now; save(); }
  };

  const seek = (e) => {
    const a = ref.current;
    if (!a) return;
    a.currentTime = Number(e.target.value);
    setCurrent(a.currentTime);
  };

  // L opens the player; P or the space bar pauses and resumes it.
  useEffect(() => {
    if (!src) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(TEXTAREA|SELECT)$/.test(t.tagName) || (t.tagName === "INPUT" && t.type !== "range"))) return;
      const k = e.key.toLowerCase();
      const onControl = t && /^(BUTTON|A|INPUT)$/.test(t.tagName);
      if (k === "l") { if (open) toggle(); else start(); }
      else if (open && k === "p") toggle();
      else if (open && k === " " && !onControl) { e.preventDefault(); toggle(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, open, start, toggle]);

  useEffect(() => save, [save]);

  if (!src) return { button: null, bar: null };

  const total = duration > 0 ? fmtTime(duration) : (item.audioDur || "");
  const button = (
    <button type="button" className="rd-listen-open" onClick={open ? toggle : start} aria-pressed={open && playing}>
      {open && playing ? "Pause" : "Listen"}
    </button>
  );
  const bar = (
    <>
      <audio ref={ref} src={src} preload="none" onLoadedMetadata={onLoaded} onTimeUpdate={onTime} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); sessionStorage.removeItem(storageKey); }} />
      {open && (
        <div className="rd-listen" role="region" aria-label={`Audio: ${item.title}`}>
          <button type="button" className="rd-listen-btn" onClick={close} aria-label="Close player">
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" /></svg>
          </button>
          <button type="button" className="rd-listen-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing
              ? <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2v8M8 2v8" /></svg>
              : <svg viewBox="0 0 12 12" aria-hidden="true"><path className="fill" d="M3 1.5l7 4.5-7 4.5z" /></svg>}
          </button>
          <input className="rd-listen-seek" type="range" min="0" max={Math.max(1, Math.floor(duration))} step="1" value={Math.floor(current)} onChange={seek} aria-label="Position" style={{ "--p": `${duration ? (current / duration) * 100 : 0}%` }} />
          <span className="rd-listen-time">{fmtTime(current)}{total ? ` / ${total}` : ""}</span>
          <button type="button" className="rd-listen-rate" onClick={cycleRate} aria-label={`Playback speed ${LISTEN_RATES[rateIdx]} times`}>{LISTEN_RATES[rateIdx]}×</button>
        </div>
      )}
    </>
  );
  return { button, bar };
}

export default function WritingDetail({ item, allItems, closing, onClose, onRelation, onOpen, fg, lens, patternLens }) {
  const overlayRef = useRef(null);
  useEffect(() => {
    if (overlayRef.current) overlayRef.current.scrollTo(0, 0);
  }, [item.id]);

  const writings = useMemo(() => allItems.filter(c => c.body && c.status !== "draft"), [allItems]);
  const idx = writings.findIndex(w => w.id === item.id);
  const prev = idx > 0 ? writings[idx - 1] : null;
  const next = idx < writings.length - 1 ? writings[idx + 1] : null;

  const related = useMemo(() => {
    return allItems.filter(c => {
      if (c.id === item.id || c.status === "draft") return false;
      if (item.relations?.some(r => c.title === r || c.relations?.includes(r))) return true;
      if (item.tags?.some(t => c.tags?.includes(t))) return true;
      return false;
    }).slice(0, 4);
  }, [item, allItems]);

  const heroVi = useMemo(() => VIS[Math.abs(item.title.charCodeAt(0)) % VIS.length](fg), [item.title, fg]);
  const artworkVi = useCallback((i) => {
    return VIS[(Math.abs(item.title.charCodeAt(0)) + i + 1) % VIS.length](fg);
  }, [item.title, fg]);

  const isMemo = item.writeType === "memo";
  const listen = useListen(item);
  const fn = !isMemo ? " fn" : "";

  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyText = useCallback(() => {
    const text = item.body?.filter(b => b.type === "text").map(b => b.content).join("\n\n") || "";
    navigator.clipboard?.writeText(text).then(() => { setCopiedText(true); setTimeout(() => setCopiedText(false), 2000); });
  }, [item]);

  const handleShareLink = useCallback(() => {
    if (navigator.share) {
      navigator.share({ title: item.title, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href).then(() => { setCopiedLink(true); setTimeout(() => setCopiedLink(false), 2000); });
    }
  }, [item.title]);

  return (
    <div ref={overlayRef} data-lenis-prevent className={`rd-overlay ${closing ? "closing" : ""}`}>
      <button className="rd-back" onClick={onClose}>Back</button>
      <div className="rd-inner">
        <HiddenStrip item={item} />
        <h1 className={`rd-title${fn} dc dc1`}>{item.title}</h1>
        {item.subtitle && <div className={`rd-subtitle${fn} dc dc2`}>{item.subtitle}</div>}
        <div className="rd-byline dc dc2">
          <span className="rd-byline-name">Alfred (Daniel) Dickson II</span>
          {item.publishDate && <span className="rd-byline-date">{new Date(item.publishDate + "T00:00:00").toLocaleDateString("en-US", { month:"long", day:"numeric", year:"numeric" })}</span>}
        </div>
        <div className="rd-meta dc dc2">
          {isMemo && item.memoNum && <span>Memo {item.memoNum}</span>}
          {isMemo && item.memoNum && item.readMin && <div className="rd-meta-sep" />}
          {item.readMin && <span>{item.readMin} min read</span>}
          {listen.button && (item.readMin || (isMemo && item.memoNum)) && <div className="rd-meta-sep" />}
          {listen.button}
        </div>
        <p className={`rd-desc${fn} dc dc3`}>{item.desc}</p>
        {!item.audioSrc && item.audioDur && item.substackUrl && (
          <a href={item.substackUrl} target="_blank" rel="noopener noreferrer" className="rd-audio-bar dc dc3" style={{textDecoration:"none",color:"inherit",cursor:"pointer"}}>
            <div className="rd-audio-dot" />
            <div className="rd-audio-wave">
              {[4,7,10,6,9,5,8,11,7,4,6,9,5,8,10,6].map((h,i) => <span key={i} style={{height:h}} />)}
            </div>
            <span>Listen on Substack · {item.audioDur}</span>
          </a>
        )}
        <div className="rd-hr dc dc4" />
        <div className="rd-hero-art dc dc4 img-reveal">
          {item.coverImg ? (
            <img src={item.coverImg} alt={item.title} />
          ) : (
            <div dangerouslySetInnerHTML={{ __html: heroVi }} style={{ width:"100%", aspectRatio:"16/9" }} />
          )}
          <div className="rd-hero-art-glow" />
        </div>
        {(() => { const dRe = /^(Meta[- ]Diagram|Meta Caption|Wave-Diagram|Glass-Emotion)/; const fb = item.body?.[0]; const dl = fb?.type === "text" && dRe.test(fb.content.split("\n\n")[0]?.trim()) ? fb.content.split("\n\n")[0].trim() : null;
        return <div className={`${dl ? "rd-diagram-label" : "rd-caption"} dc dc5`}>{dl || `${item.subtitle || item.section}: ${item.title}`}</div>; })()}
        {item.body?.map((block, i) => {
          const diagRe = /^(Meta[- ]Diagram|Meta Caption|Wave-Diagram|Glass-Emotion)/;
          if (block.type === "text") {
            const paras = block.content.split("\n\n");
            const prevIsArt = i > 0 && item.body[i - 1]?.type === "artwork";
            return (
              <div key={i} className={`rd-body-text${fn} dc`} style={{animationDelay:`${0.5 + i * 0.06}s`}}>
                {(() => { let firstPara = (i === 0); return paras.map((para, j) => {
                  const trimmed = para.trim();
                  const isDiagramLabel = j === 0 && diagRe.test(trimmed);
                  if (isDiagramLabel && (prevIsArt || i === 0)) return null;
                  const isHeader = j === 0 && !isDiagramLabel && trimmed.length < 60 && trimmed.length > 2 && !/[.,;:!?)"]$/.test(trimmed);
                  const isPullQuote = !isHeader && !isDiagramLabel && trimmed.length >= 20 && trimmed.length <= 140 && /\.$/.test(trimmed) && (trimmed.match(/\./g) || []).length <= 2 && j > 0 && j < paras.length - 1 && paras[j - 1]?.trim().length > 140;
                  if (isDiagramLabel) return <div key={j} className="rd-diagram-label">{trimmed}</div>;
                  if (isHeader) return <h3 key={j} className="rd-section-heading">{trimmed}</h3>;
                  if (isPullQuote) return <blockquote key={j} className="rd-pullquote">{trimmed}</blockquote>;
                  if (firstPara && !isHeader) { firstPara = false; }
                  return <p key={j}>{para}</p>;
                }); })()}
              </div>
            );
          }
          if (block.type === "artwork") {
            const nextBlock = item.body[i + 1];
            const nextDiagLabel = nextBlock?.type === "text" && diagRe.test(nextBlock.content.split("\n\n")[0]?.trim()) ? nextBlock.content.split("\n\n")[0].trim() : null;
            const cap = nextDiagLabel || block.caption;
            return (
              <div key={i} className="rd-artwork dc img-reveal" style={{animationDelay:`${0.5 + i * 0.06}s`}}>
                <div className="rd-artwork-frame">
                  {block.src ? (
                    <img src={block.src} alt={block.alt || block.caption || ""} />
                  ) : (
                    <div dangerouslySetInnerHTML={{ __html: artworkVi(i) }} style={{ width:"100%", aspectRatio:"16/9" }} />
                  )}
                  <div className="rd-artwork-glow" />
                  {!block.src && <div className="rd-artwork-label">Artwork {i}</div>}
                </div>
                {cap && <div className={nextDiagLabel ? "rd-diagram-label" : "rd-artwork-cap"}>{cap}</div>}
              </div>
            );
          }
          if (block.type === "video") {
            return (
              <div key={i} className="dc" style={{animationDelay:`${0.5 + i * 0.06}s`}}>
                <VideoEmbed url={block.url} poster={block.poster} caption={block.caption} />
              </div>
            );
          }
          if (block.type === "credit") {
            const autoLines = block.lines || [
              `From <em>${isMemo ? "Art of Memos" : "Field Notes"}</em> <strong>${item.title}</strong> by Daniel Dickson`,
              `Published via <em>Field of Action</em> / Action Systems Universal`,
              `© ${item.year} Daniel Dickson · Distributed by Cache`
            ];
            return (
              <div key={i} className="rd-credit dc dc7">
                {block.thesis && <div className="rd-credit-thesis">{block.thesis}</div>}
                {autoLines.map((ln, j) => <div key={j} className="rd-credit-line" dangerouslySetInnerHTML={{ __html: ln }} />)}
              </div>
            );
          }
          if (block.type === "citations") {
            return (
              <div key={i} className="rd-citations dc dc7">
                <div className="rd-citations-h">Works Cited</div>
                <div className="rd-citations-list">
                  {block.items?.map((c, j) => <div key={j} className="rd-cite" dangerouslySetInnerHTML={{ __html: c }} />)}
                </div>
              </div>
            );
          }
          return null;
        })}
        <div className="rd-share-toolbar dc dc7">
          <button className="rd-share-btn" onClick={handleCopyText}>{copiedText ? "Copied" : "Copy Text"}</button>
          <button className="rd-share-btn" onClick={handleShareLink}>{copiedLink ? "Copied" : "Share Link"}</button>
          {item.substackUrl && <a href={item.substackUrl} target="_blank" rel="noopener noreferrer" className="rd-share-btn">Read on Substack</a>}
        </div>
        <PatternChipsDetail itemTitle={item.title} active={lens} />
        <AlexanderChipsDetail itemTitle={item.title} active={patternLens} />
        <div className="rd-tags dc dc7">
          {item.tags?.map(t => <span key={t} className="card-tg">{t}</span>)}
          {item.relations?.map(r => <span key={r} className="card-tg rel" onClick={()=>{onClose();setTimeout(()=>onRelation(r),350)}} style={{cursor:"pointer"}}>→ {r}</span>)}
        </div>
        {related.length > 0 && (
          <div className="rd-related dc dc8">
            <div className="rd-related-h">Connected Work</div>
            {related.map(r => (
              <div key={r.id} className="rd-related-item" onClick={() => { if(r.body){onOpen(r)} else {onClose();setTimeout(()=>onRelation(r.title),350)} }}>
                <div>
                  <div className="rd-related-title">{r.title}</div>
                  <div className="rd-related-sub">{r.subtitle || r.section} · {r.year}</div>
                </div>
                <span style={{color:"var(--ff)",fontSize:16}}>→</span>
              </div>
            ))}
          </div>
        )}
        <div className="rd-nav dc dc8">
          {prev ? (
            <button className="rd-nav-btn" onClick={() => onOpen(prev)}>
              <span className="rd-nav-label">Previous</span>
              <span className="rd-nav-title">{prev.title}</span>
            </button>
          ) : <div />}
          {next ? (
            <button className="rd-nav-btn next" onClick={() => onOpen(next)}>
              <span className="rd-nav-label">Next</span>
              <span className="rd-nav-title">{next.title}</span>
            </button>
          ) : <div />}
        </div>
      </div>
      {listen.bar}
    </div>
  );
}
