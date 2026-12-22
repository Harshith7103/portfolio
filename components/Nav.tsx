"use client";

import { useEffect, useState } from "react";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";
import { profile, sections } from "@/data/portfolio";

function currentSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return "contact";

  const line = Math.min(window.innerHeight * 0.35, 200);
  const passed = sections.filter(({ id }) => {
    const element = document.getElementById(id);
    return element !== null && element.getBoundingClientRect().top <= line;
  });
  return passed.at(-1)?.id ?? "top";
}

export default function Nav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setActive(currentSection());
    const events = ["scroll", "resize"];
    update();
    events.forEach((name) => window.addEventListener(name, update, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, update));
  }, []);

  return (
    <header className="nav" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}><Brand /></a>
        <nav id="nav-links" className={open ? "nav-links open" : "nav-links"} aria-label="Main">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="cv-mobile" href={profile.resume} download onClick={() => setOpen(false)}>Download CV</a>
        </nav>
        <a className="button cv" href={profile.resume} download>Download CV <Icon name="download" /></a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
