"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { heroTechnologies, technologyLogo } from "@/lib/technology";
import { useHeroAudio } from "./HeroAudio";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroVisual() {
  const { setAnimationRunning } = useHeroAudio();
  const stage = useRef<HTMLDivElement>(null);
  const logos = useRef<(HTMLButtonElement | null)[]>([]);
  const [entered, setEntered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [scene, setScene] = useState<"pending" | "active" | "static">("pending");

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
    });
    observer.observe(node);
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  const still = paused || reduced;
  const running = visible && !still;
  const canToss = ready && running && scene === "active";

  useEffect(() => {
    setAnimationRunning(running);
  }, [running, setAnimationRunning]);

  return <div className="hero-visual">
    <div className="portrait-stage" ref={stage}>
      <Image className="hero-portrait" src="/profile-transparent.png" alt="Pamod Dhananjana"
        width={1016} height={1547} preload sizes="(max-width: 690px) 58vw, 335px" />
      <div className="hero-logo-field" data-scene={reduced ? "static" : scene} aria-hidden={!ready || reduced || scene !== "active"}>
        {heroTechnologies.map((name, index) => {
          const upper = index >= 10;
          const column = upper ? index - 10 : index;
          return <button type="button" className="hero-tech-chip" key={name} title={name}
            aria-label={`Toss ${name} logo`} aria-disabled={!canToss} tabIndex={canToss ? 0 : -1}
            ref={element => { logos.current[index] = element; }}
            style={{ "--rest-x": `${(upper ? 18 : 14) + column * 8}%`, "--rest-y": upper ? "87%" : "94%" } as CSSProperties}>
            <Image src={technologyLogo(name)!} width={25} height={25} alt="" draggable={false} />
          </button>;
        })}
      </div>
      {entered && !reduced && scene !== "static" && <SceneBoundary onFailure={() => setScene("static")}>
        <HeroScene stage={stage} logos={logos} running={running} setScene={setScene} setReady={setReady} />
      </SceneBoundary>}
    </div>
    <button type="button" className="orbit-control" disabled={reduced} aria-pressed={still}
      onClick={() => setPaused(value => !value)}>
      {still ? <FiPlay /> : <FiPause />} {reduced ? "Reduced motion" : paused ? "Play animation" : "Pause animation"}
    </button>
  </div>;
}
