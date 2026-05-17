import { useEffect, useState } from "react";

/**
 * Site-wide lightweight content protection.
 * Deterrents only — not real security.
 *
 * - Disables right-click, drag, copy, and common save/devtools shortcuts.
 * - Disables text selection globally (form fields stay selectable).
 * - Use [data-protected] on wrappers to layer a transparent overlay over images.
 * - Use [data-watermark="TEXT"] (combined with data-protected) for a subtle watermark.
 * - Use [data-sensitive] on sections that should blur when tab/window loses focus.
 */
const STYLE = `
  html, body {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }
  input, textarea, [contenteditable='true'] {
    -webkit-user-select: text;
    -moz-user-select: text;
    -ms-user-select: text;
    user-select: text;
  }
  img { -webkit-user-drag: none; user-drag: none; }
  [data-protected] { position: relative; }
  [data-protected] img { pointer-events: none; }
  [data-protected]::after {
    content: "";
    position: absolute; inset: 0;
    background: transparent;
    pointer-events: auto;
    z-index: 2;
  }
  [data-protected] a, [data-protected] button, [data-protected] [role='button'] {
    position: relative; z-index: 3;
  }
  [data-watermark]::before {
    content: attr(data-watermark);
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: clamp(14px, 2vw, 22px);
    font-weight: 600;
    letter-spacing: .2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.08);
    mix-blend-mode: overlay;
    transform: rotate(-18deg);
    pointer-events: none;
    z-index: 4;
    white-space: nowrap;
  }
  .ce-hidden-blur [data-sensitive],
  .ce-hidden-blur [data-protected] {
    filter: blur(14px) saturate(.85);
    transition: filter .25s ease;
  }
`;

export function ContentProtection() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const inField = (el: EventTarget | null) =>
      !!(el instanceof HTMLElement && el.closest("input, textarea, [contenteditable='true']"));

    const onContext = (e: MouseEvent) => { if (!inField(e.target)) e.preventDefault(); };
    const onDrag = (e: DragEvent) => {
      if (e.target instanceof HTMLElement && e.target.tagName === "IMG") e.preventDefault();
    };
    const onCopy = (e: ClipboardEvent) => { if (!inField(e.target)) e.preventDefault(); };
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      if (k === "F12") { e.preventDefault(); return; }
      if (k === "PrintScreen") {
        try { navigator.clipboard?.writeText(""); } catch { /* noop */ }
        e.preventDefault();
        return;
      }
      if (e.ctrlKey || e.metaKey) {
        const key = k.toLowerCase();
        if (e.shiftKey && ["i", "j", "c"].includes(key)) { e.preventDefault(); return; }
        if (["s", "u", "p"].includes(key)) { e.preventDefault(); return; }
        if (key === "c" && !inField(e.target)) { e.preventDefault(); return; }
      }
    };

    const onVisibility = () => setHidden(document.hidden);
    const onBlur = () => setHidden(true);
    const onFocus = () => setHidden(false);

    document.addEventListener("contextmenu", onContext);
    document.addEventListener("dragstart", onDrag);
    document.addEventListener("copy", onCopy);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("dragstart", onDrag);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  useEffect(() => {
    const cls = "ce-hidden-blur";
    if (hidden) document.documentElement.classList.add(cls);
    else document.documentElement.classList.remove(cls);
    return () => document.documentElement.classList.remove(cls);
  }, [hidden]);

  return <style dangerouslySetInnerHTML={{ __html: STYLE }} />;
}