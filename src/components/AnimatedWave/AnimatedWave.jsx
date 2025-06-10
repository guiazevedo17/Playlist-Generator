import React, { useRef, useEffect, useState } from "react";
import "./AnimatedWave.css";

const POINTS = 64;
const AMPLITUDE = 200;
const SPEED = 0.015;
const INTERVAL_MS = 1000;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Gera path com curvas suaves usando Bezier Cubic
function generateSmoothPath(points, height, width) {
  const step = width / (points.length - 1);
  const middle = height / 2;

  let d = `M 0 ${middle - points[0]}`;

  for (let i = 1; i < points.length; i++) {
    const prevX = (i - 1) * step;
    const currX = i * step;

    const prevY = middle - points[i - 1];
    const currY = middle - points[i];

    const cpx = (prevX + currX) / 2;

    d += ` C ${cpx} ${prevY}, ${cpx} ${currY}, ${currX} ${currY}`;
  }

  for (let i = points.length - 1; i > 0; i--) {
    const prevX = i * step;
    const currX = (i - 1) * step;

    const prevY = middle + points[i];
    const currY = middle + points[i - 1];

    const cpx = (prevX + currX) / 2;

    d += ` C ${cpx} ${prevY}, ${cpx} ${currY}, ${currX} ${currY}`;
  }

  d += " Z";
  return d;
}

const AnimatedWave = () => {
  const svgRef = useRef(null);
  const [width, setWidth] = useState(800);
  const [height] = useState(200);
  const [path, setPath] = useState("");
  const currentPoints = useRef(new Array(POINTS).fill(0));
  const targetPoints = useRef(new Array(POINTS).fill(0));

  // Novo alvo aleatório a cada INTERVAL_MS
  useEffect(() => {
    const interval = setInterval(() => {
      targetPoints.current = targetPoints.current.map(
        () => (Math.random() - 0.5) * AMPLITUDE * 2
      );
    }, INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  // Animação suave contínua
  useEffect(() => {
    if (svgRef.current) {
      setWidth(svgRef.current.clientWidth);
    }

    let animationId;

    const animate = () => {
      const newPoints = currentPoints.current.map((p, i) =>
        lerp(p, targetPoints.current[i], SPEED)
      );

      currentPoints.current = newPoints;
      setPath(generateSmoothPath(newPoints, height, width));

      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [height, width]);

  return (
    <div className="wave-wrapper" ref={svgRef}>
      <svg viewBox={`0 0 ${width} ${height}`} className="wave-svg">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-support)" />
            <stop offset="100%" stopColor="var(--color-action)" />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#waveGradient)" opacity="0.7" />
      </svg>
    </div>
  );
};

export default AnimatedWave;
