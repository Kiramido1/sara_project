import React, { useEffect, useRef } from "react";

// Ensure GSAP is available
// You must install gsap: npm install gsap
import { TweenMax, Power3 } from "gsap";

const CURSOR_AMOUNT = 20;
const SINE_DOTS = Math.floor(CURSOR_AMOUNT * 0.3);
const CURSOR_WIDTH = 26;
const IDLE_TIMEOUT = 150;

export const GooeyCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<any[]>([]);
  const idleRef = useRef(false);
  const timeoutID = useRef<any>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const lastFrame = useRef(performance.now());

  // Helper classes
  class Dot {
    index: number;
    anglespeed: number;
    x: number;
    y: number;
    scale: number;
    range: number;
    limit: number;
    element: HTMLSpanElement;
    lockX?: number;
    lockY?: number;
    angleX?: number;
    angleY?: number;
    constructor(index = 0) {
      this.index = index;
      this.anglespeed = 0.05;
      this.x = 0;
      this.y = 0;
      this.scale = 1 - 0.05 * index;
      this.range = CURSOR_WIDTH / 2 - (CURSOR_WIDTH / 2) * this.scale + 2;
      this.limit = CURSOR_WIDTH * 0.75 * this.scale;
      this.element = document.createElement("span");
      TweenMax.set(this.element, { scale: this.scale });
      cursorRef.current?.appendChild(this.element);
    }
    lock() {
      this.lockX = this.x;
      this.lockY = this.y;
      this.angleX = Math.PI * 2 * Math.random();
      this.angleY = Math.PI * 2 * Math.random();
    }
    draw(delta: number) {
      if (!idleRef.current || this.index <= SINE_DOTS) {
        TweenMax.set(this.element, { x: this.x, y: this.y });
      } else {
        this.angleX! += this.anglespeed;
        this.angleY! += this.anglespeed;
        this.y = this.lockY! + Math.sin(this.angleY!) * this.range;
        this.x = this.lockX! + Math.sin(this.angleX!) * this.range;
        TweenMax.set(this.element, { x: this.x, y: this.y });
      }
    }
  }

  // Idle logic
  function startIdleTimer() {
    timeoutID.current = setTimeout(goInactive, IDLE_TIMEOUT);
    idleRef.current = false;
  }
  function resetIdleTimer() {
    clearTimeout(timeoutID.current);
    startIdleTimer();
  }
  function goInactive() {
    idleRef.current = true;
    for (let dot of dotsRef.current) {
      dot.lock();
    }
  }

  // Build dots
  function buildDots() {
    dotsRef.current = [];
    if (!cursorRef.current) return;
    cursorRef.current.innerHTML = "";
    for (let i = 0; i < CURSOR_AMOUNT; i++) {
      let dot = new Dot(i);
      dotsRef.current.push(dot);
    }
  }

  // Mouse move
  function onMouseMove(event: MouseEvent) {
    mousePosition.current.x = event.clientX - CURSOR_WIDTH / 2;
    mousePosition.current.y = event.clientY - CURSOR_WIDTH / 2;
    resetIdleTimer();
  }
  function onTouchMove(event: TouchEvent) {
    mousePosition.current.x = event.touches[0].clientX - CURSOR_WIDTH / 2;
    mousePosition.current.y = event.touches[0].clientY - CURSOR_WIDTH / 2;
    resetIdleTimer();
  }

  // Animation
  function renderCursor(timestamp: number) {
    const delta = timestamp - lastFrame.current;
    positionCursor(delta);
    lastFrame.current = timestamp;
    requestAnimationFrame(renderCursor);
  }
  function positionCursor(delta: number) {
    let x = mousePosition.current.x;
    let y = mousePosition.current.y;
    const dots = dotsRef.current;
    dots.forEach((dot, index) => {
      let nextDot = dots[index + 1] || dots[0];
      dot.x = x;
      dot.y = y;
      dot.draw(delta);
      if (!idleRef.current || index <= SINE_DOTS) {
        const dx = (nextDot.x - dot.x) * 0.35;
        const dy = (nextDot.y - dot.y) * 0.35;
        x += dx;
        y += dy;
      }
    });
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    buildDots();
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove);
    startIdleTimer();
    requestAnimationFrame(renderCursor);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      clearTimeout(timeoutID.current);
    };
    // eslint-disable-next-line
  }, []);

  // SVG filter for goo effect
  return (
    <>
      <svg style={{ display: "none" }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 35 -15" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div ref={cursorRef} id="cursor" className="Cursor" />
    </>
  );
}; 