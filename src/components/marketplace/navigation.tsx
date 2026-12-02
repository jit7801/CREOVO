"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  function closeMenu() { setOpen(false); }
  return <div className="market-navigation" onKeyDown={(event) => { if (event.key === "Escape" && open) { closeMenu(); toggle.current?.focus(); } }}>
    <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="market-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "+"}</span></button>
    <nav id="market-menu" className={open ? "market-menu is-open" : "market-menu"} aria-label="Main navigation">
      <Link href="/creatives" onClick={closeMenu}>Find creatives</Link>
      <Link href="/projects" onClick={closeMenu}>Explore projects</Link>
      <Link href="/#how-it-works" onClick={closeMenu}>How it works</Link>
    </nav>
  </div>;
}
