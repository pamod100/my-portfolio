"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiArrowUpRight, FiGithub, FiMenu, FiMoon, FiSun, FiVolume2, FiVolumeX, FiX } from "react-icons/fi";
import { getServerTheme, getTheme, setTheme, subscribeToTheme } from "@/lib/theme";

import { useHeroAudio } from "./HeroAudio";

const links = ["About", "Education", "Projects", "Skills", "Certificates", "Contact"];
const sectionIds = links.map(link => link.toLowerCase());

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>();
  const toggle = useRef<HTMLButtonElement>(null);
  const { enabled, unavailable, toggleAudio } = useHeroAudio();
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);

  useEffect(() => {
    const sections = sectionIds.flatMap(id => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;
    function update() {
      frame = 0;
      const marker = Math.min(window.innerHeight * 0.32, 220);
      const current = sections.findLast(section => section.getBoundingClientRect().top <= marker);
      setActive(current?.id);
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <header className="site-header">
    <nav className="container nav" aria-label="Main navigation" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}><span>PD</span> Pamod Dhananjana</a>
      <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map((link, index) => {
          const id = sectionIds[index];
          return <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}
            onClick={event => {
              if (open && event.detail === 0) toggle.current?.focus();
              setOpen(false);
            }}>{link}</a>;
        })}
      </div>
      <div className="nav-actions">
        <a className="nav-github" href="https://github.com/pamod100" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FiGithub className="nav-github-icon" aria-hidden="true" />
          <span>GitHub</span> <FiArrowUpRight className="nav-github-arrow" aria-hidden="true" />
        </a>
        <button type="button" className="icon-button theme-toggle" aria-label="Light mode" aria-pressed={theme === "light"}
          onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}>
          <FiSun className="theme-sun" aria-hidden="true" />
          <FiMoon className="theme-moon" aria-hidden="true" />
        </button>
        <button type="button" className="icon-button audio-toggle" aria-label="Space ambience"
          aria-pressed={enabled} disabled={unavailable}
          title={unavailable ? "Audio unavailable" : enabled ? "Mute space ambience" : "Enable space ambience"}
          onClick={toggleAudio}>
          {enabled ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
        </button>
        <button type="button" ref={toggle} className="icon-button menu-toggle" aria-expanded={open}
          aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={event => {
            setOpen(!open);
            if (!open && event.detail === 0) {
              requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>("#nav-links a")?.focus());
            }
          }}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  </header>;
}
