"use client";

import { Body, Box, Sphere, Vec3, World } from "cannon-es";
import { useEffect, useState, type RefObject } from "react";
import { heroTechnologies } from "@/lib/technology";

const timeStep = 1 / 120;
const stageSize = 10;
const pushRadius = 1.2;
const pushDuration = 65;
const tapSlop = 8;
const tossSpeed = 14;
const flipTime = 0.62;

type PointerSample = { id: number; x: number; y: number; time: number };
type PointerSweep = {
  start: PointerSample;
  directionX: number;
  directionY: number;
  distance: number;
  strength: number;
  expires: number;
};
type CoinPress = { id: number; index: number; x: number; y: number; moved: boolean };

function createDrop() {
  const world = new World({ gravity: new Vec3(0, -24, 0), allowSleep: true });
  world.defaultContactMaterial.friction = 0.36;
  world.defaultContactMaterial.restitution = 0.38;

  function wall(x: number, y: number, z: number, halfWidth: number, halfHeight: number, halfDepth: number) {
    world.addBody(new Body({
      position: new Vec3(x, y, z),
      shape: new Box(new Vec3(halfWidth, halfHeight, halfDepth)),
    }));
  }

  wall(0, -0.3, 0, 5, 0.55, 1);
  wall(-5.1, 6, 0, 0.3, 7, 1);
  wall(5.1, 6, 0, 0.3, 7, 1);
  wall(0, 6, -0.77, 5, 7, 0.25);
  wall(0, 6, 0.77, 5, 7, 0.25);
  // Keep the falling chips outside the portrait's face and let them meet below it.
  wall(0, 9.5, 0, 1.78, 4.1, 1);

  const chips = heroTechnologies.map((_, index) => {
    const side = index % 2 === 0 ? -1 : 1;
    const lane = (Math.floor(index / 2) * 3) % 5;
    return new Body({
      mass: 0.75 + (index % 4) * 0.08,
      shape: new Sphere(0.36),
      position: new Vec3(side * (2.48 + lane * 0.43), 10.65 + (index % 3) * 0.22, side * 0.09),
      velocity: new Vec3(-side * (0.47 + (index % 3) * 0.26), 0, side * 0.16),
      angularVelocity: new Vec3(2.2 - (index % 4), side * 3.1, -side * (1.8 + index % 3)),
      linearDamping: 0.27,
      angularDamping: 0.5,
      sleepSpeedLimit: 0.25,
      sleepTimeLimit: 0.5,
    });
  });

  return {
    world, chips, elapsed: 0, released: 0, interactive: false, angles: new Vec3(),
    flips: new Map<Body, number>(),
    pendingTosses: new Set<Body>(),
    // The original drop starts above the stage, so add the ceiling after it finishes.
    closeCeiling: () => wall(0, 10.3, 0, 5, 0.55, 1),
  };
}

export default function HeroScene({ stage, logos, running, setScene, setReady }: {
  stage: RefObject<HTMLDivElement | null>;
  logos: RefObject<(HTMLButtonElement | null)[]>;
  running: boolean;
  setScene: (scene: "active") => void;
  setReady: (ready: boolean) => void;
}) {
  const [drop] = useState(createDrop);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const stageNode = node;
    let frame = 0;
    let previous: number | undefined;
    let pointer: PointerSample | undefined;
    let sweep: PointerSweep | undefined;
    let press: CoinPress | undefined;
    const force = new Vec3();
    const contact = new Vec3();
    const upward = new Vec3();

    function sample(event: PointerEvent): PointerSample | undefined {
      const bounds = stageNode.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      return {
        id: event.pointerId,
        x: ((event.clientX - bounds.left) / bounds.width - 0.5) * stageSize,
        y: (1 - (event.clientY - bounds.top) / bounds.height) * stageSize,
        time: event.timeStamp,
      };
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function coinIndex(target: EventTarget | null) {
      if (!(target instanceof Element)) return -1;
      const logo = target.closest<HTMLButtonElement>(".hero-tech-chip");
      return logo ? logos.current.indexOf(logo) : -1;
    }

    function toss(index: number) {
      const chip = drop.chips[index];
      if (!drop.interactive || !chip || chip.position.y >= 2.4 || drop.flips.has(chip)) return;
      drop.flips.set(chip, drop.elapsed);
      drop.pendingTosses.add(chip);
      schedule();
    }

    function click(event: MouseEvent) {
      // A keyboard or other non-pointer activation still uses the button's click event.
      if (event.detail === 0) toss(coinIndex(event.target));
    }

    function startPress(event: PointerEvent) {
      if (!drop.interactive || event.button !== 0 || press) return;
      const index = coinIndex(event.target);
      if (index < 0) return;
      press = { id: event.pointerId, index, x: event.clientX, y: event.clientY, moved: false };
      if (event.pointerType === "touch") {
        pointer = sample(event);
        stageNode.setPointerCapture(event.pointerId);
      }
    }

    function move(event: PointerEvent) {
      if (!drop.interactive) return;
      if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) >= tapSlop) {
        press.moved = true;
      }
      if (event.pointerType === "touch" && (press?.id !== event.pointerId || !press.moved)) return;
      const next = sample(event);
      if (!next) return;
      const start = pointer;
      pointer = next;
      if (start?.id !== next.id) return;

      const dx = next.x - start.x;
      const dy = next.y - start.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.015) return;
      const left = Math.min(start.x, next.x) - pushRadius;
      const right = Math.max(start.x, next.x) + pushRadius;
      const bottom = Math.min(start.y, next.y) - pushRadius;
      const top = Math.max(start.y, next.y) + pushRadius;
      if (!drop.chips.some(({ position: { x, y } }) => x >= left && x <= right && y >= bottom && y <= top)) return;
      const directionX = dx / distance;
      const directionY = dy / distance;
      const elapsed = Math.max(12, next.time - start.time) / 1000;
      const speed = distance / (elapsed * 16);
      // A deliberate touch drag should overcome floor friction even at a slow speed.
      const strength = Math.min(1, event.pointerType === "touch" ? Math.max(0.72, speed) : speed);
      sweep = { start, directionX, directionY, distance, strength, expires: performance.now() + pushDuration };
      schedule();
    }

    function end(event: PointerEvent) {
      if (pointer?.id === event.pointerId) pointer = undefined;
      if (press?.id === event.pointerId) press = undefined;
    }

    function finish(event: PointerEvent) {
      if (press?.id === event.pointerId && !press.moved &&
          Math.hypot(event.clientX - press.x, event.clientY - press.y) < tapSlop) {
        toss(press.index);
      }
      end(event);
    }

    function leave(event: PointerEvent) {
      if (event.pointerType !== "touch") end(event);
    }

    function lostCapture(event: PointerEvent) {
      if (event.target === stageNode) end(event);
    }

    function applyInteraction() {
      for (const chip of drop.pendingTosses) {
        upward.set(0, chip.mass * Math.max(0, tossSpeed - chip.velocity.y), 0);
        chip.applyImpulse(upward);
      }
      drop.pendingTosses.clear();
      if (!sweep) return;
      const { start, directionX, directionY, distance, strength, expires } = sweep;
      const fade = Math.max(0, (expires - performance.now()) / pushDuration);
      for (const chip of drop.chips) {
        const dx = chip.position.x - start.x;
        const dy = chip.position.y - start.y;
        const along = Math.max(0, Math.min(distance, dx * directionX + dy * directionY));
        const proximity = Math.hypot(dx - along * directionX, dy - along * directionY);
        if (proximity >= pushRadius) continue;
        const weight = (1 - proximity / pushRadius) ** 2 * strength * fade * chip.mass;
        if (weight < 0.015) continue;
        force.set(directionX * weight * 62, (52 + directionY * 46) * weight, 0);
        contact.set(-directionX * 0.14, -0.2, 0.11);
        chip.applyForce(force, contact);
      }
    }

    function draw() {
      drop.chips.forEach((chip, index) => {
        const logo = logos.current[index];
        if (!logo) return;
        const { x, y, z } = chip.position;
        chip.quaternion.toEuler(drop.angles);
        const yaw = Math.sin(drop.angles.y) * 0.68;
        const flipStart = drop.flips.get(chip);
        let flip = 0;
        if (flipStart !== undefined) {
          // Use the simulation clock so a paused toss also freezes the flip.
          const progress = (drop.elapsed - flipStart) / flipTime;
          if (progress >= 1) drop.flips.delete(chip);
          else flip = Math.PI * 2 * progress * (2 - progress);
        }
        const pitch = flip - Math.sin(drop.angles.x) * 0.68;
        const roll = -drop.angles.z;
        logo.style.setProperty("--drop-x", `${(50 + x / stageSize * 100).toFixed(3)}%`);
        logo.style.setProperty("--drop-y", `${(100 - y / stageSize * 100).toFixed(3)}%`);
        logo.style.setProperty("--drop-turn", `rotateY(${yaw}rad) rotateX(${pitch}rad) rotateZ(${roll}rad) scale(${1 + z * 0.16})`);
        logo.style.zIndex = String(Math.round((z + 0.6) * 100));
      });
    }

    function animate(now: number) {
      frame = 0;
      const delta = Math.min((now - (previous ?? now)) / 1000, 0.05);
      previous = now;
      if (sweep && now >= sweep.expires) sweep = undefined;
      drop.elapsed += delta;
      while (drop.released < drop.chips.length && drop.elapsed >= drop.released * 0.115) {
        drop.world.addBody(drop.chips[drop.released]);
        drop.released++;
      }
      drop.world.step(timeStep, delta, 6);
      draw();
      const allReleased = drop.released === drop.chips.length;
      if (!drop.interactive && allReleased && drop.chips.every(chip => chip.position.y < 2.4)) {
        drop.interactive = true;
        drop.closeCeiling();
        setReady(true);
        stageNode.setAttribute("data-logo-interaction", "");
      }
      if (sweep || drop.flips.size || !allReleased || drop.chips.some(chip => chip.sleepState !== Body.SLEEPING)) {
        schedule();
      } else {
        previous = undefined;
      }
    }

    draw();
    setScene("active");
    if (!drop.interactive) setReady(false);
    if (!running) return;
    stageNode.toggleAttribute("data-logo-interaction", drop.interactive);
    stageNode.addEventListener("click", click);
    stageNode.addEventListener("pointerdown", startPress);
    stageNode.addEventListener("pointermove", move);
    stageNode.addEventListener("pointerleave", leave);
    stageNode.addEventListener("pointerup", finish);
    stageNode.addEventListener("pointercancel", end);
    stageNode.addEventListener("lostpointercapture", lostCapture);
    drop.world.addEventListener("preStep", applyInteraction);
    if (!drop.interactive || drop.flips.size || drop.chips.some(chip => chip.sleepState !== Body.SLEEPING)) schedule();

    return () => {
      cancelAnimationFrame(frame);
      if (press && stageNode.hasPointerCapture(press.id)) {
        stageNode.releasePointerCapture(press.id);
      }
      stageNode.removeAttribute("data-logo-interaction");
      stageNode.removeEventListener("click", click);
      stageNode.removeEventListener("pointerdown", startPress);
      stageNode.removeEventListener("pointermove", move);
      stageNode.removeEventListener("pointerleave", leave);
      stageNode.removeEventListener("pointerup", finish);
      stageNode.removeEventListener("pointercancel", end);
      stageNode.removeEventListener("lostpointercapture", lostCapture);
      drop.world.removeEventListener("preStep", applyInteraction);
    };
  }, [drop, logos, running, setScene, setReady, stage]);

  return null;
}
