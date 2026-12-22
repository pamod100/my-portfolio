"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createAmbientAudio } from "@/lib/ambient-audio";

const HeroAudioContext = createContext<{
  enabled: boolean;
  unavailable: boolean;
  toggleAudio: () => void;
  setAnimationRunning: (running: boolean) => void;
} | null>(null);

export function HeroAudioProvider({ children }: { children: ReactNode }) {
  const audio = useRef<ReturnType<typeof createAmbientAudio> | null>(null);
  const animationRunning = useRef(false);
  const optedIn = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const syncAudio = useCallback(() => {
    const engine = audio.current;
    if (!engine) return;
    const playing = optedIn.current && animationRunning.current && !document.hidden;
    void engine.setPlaying(playing, document.hidden).catch(() => {
      if (!playing || audio.current !== engine || !optedIn.current) return;
      optedIn.current = false;
      setEnabled(false);
      setUnavailable(true);
      engine.close();
      audio.current = null;
    });
  }, []);

  const setAnimationRunning = useCallback((running: boolean) => {
    animationRunning.current = running;
    syncAudio();
  }, [syncAudio]);

  useEffect(() => {
    document.addEventListener("visibilitychange", syncAudio);
    return () => {
      document.removeEventListener("visibilitychange", syncAudio);
      audio.current?.close();
      audio.current = null;
    };
  }, [syncAudio]);

  function toggleAudio() {
    if (!optedIn.current && !audio.current) {
      try {
        // Creating the audio context in the click handler satisfies autoplay policies.
        audio.current = createAmbientAudio();
      } catch {
        setUnavailable(true);
        return;
      }
    }
    optedIn.current = !optedIn.current;
    setEnabled(optedIn.current);
    syncAudio();
  }

  return <HeroAudioContext.Provider value={{ enabled, unavailable, toggleAudio, setAnimationRunning }}>
    {children}
  </HeroAudioContext.Provider>;
}

export function useHeroAudio() {
  const audio = useContext(HeroAudioContext);
  if (!audio) throw new Error("Hero audio requires its provider.");
  return audio;
}
