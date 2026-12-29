"use client";

import { useEffect, useId, useRef, useState } from "react";

type SimPhase = "idle" | "running" | "full" | "draining" | "resetting";

const BUTTON_LABELS: Record<SimPhase, string> = {
  idle: "Start the motor",
  running: "Filling the tank",
  full: "Tank full",
  draining: "Draining the tank",
  resetting: "Resetting switch",
};

function buildWavePath(y: number, amplitude: number, phaseOffset = 0) {
  const period = 92;
  const half = period / 2;
  const quarter = period / 4;
  const startX = 96 - phaseOffset;
  let d = `M ${startX} ${y}`;

  for (let i = 0; i < 6; i++) {
    const x0 = startX + i * period;
    d += ` Q ${x0 + quarter} ${y - amplitude}, ${x0 + half} ${y}`;
    d += ` Q ${x0 + quarter * 3} ${y + amplitude}, ${x0 + period} ${y}`;
  }

  d += ` L ${startX + 6 * period} 316 L ${startX} 316 Z`;
  return d;
}

const TOTAL_CYCLES = 5;

const HERO_HIGHLIGHTS = [
  "No sensors in water",
  "Purely mechanical switch",
  "Energy saving",
] as const;

export function TankSimulator() {
  const tankClipId = useId();
  const [level, setLevel] = useState(0);
  const [tripK, setTripK] = useState(0);
  const [phase, setPhase] = useState<SimPhase>("idle");
  const levelRef = useRef(0);
  const tripKRef = useRef(0);
  const cyclesRemainingRef = useRef(0);

  useEffect(() => {
    if (phase === "idle") return;

    let rafId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let lastTime = performance.now();

    if (phase === "running") {
      const step = (now: number) => {
        const delta = Math.min(now - lastTime, 50);
        lastTime = now;

        const next = Math.min(1, levelRef.current + delta / 5000);
        levelRef.current = next;
        setLevel(next);

        if (next >= 1) {
          setPhase("full");
          return;
        }
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    } else if (phase === "full") {
      const stepTrip = () => {
        const next = Math.min(1, tripKRef.current + 0.08);
        tripKRef.current = next;
        setTripK(next);

        if (next < 1) {
          rafId = requestAnimationFrame(stepTrip);
        } else {
          timerId = setTimeout(() => {
            setPhase("draining");
          }, 1400);
        }
      };
      rafId = requestAnimationFrame(stepTrip);
    } else if (phase === "draining") {
      const stepDrain = (now: number) => {
        const delta = Math.min(now - lastTime, 50);
        lastTime = now;

        const next = Math.max(0, levelRef.current - delta / 2500);
        levelRef.current = next;
        setLevel(next);

        if (next <= 0) {
          setPhase("resetting");
          return;
        }
        rafId = requestAnimationFrame(stepDrain);
      };
      rafId = requestAnimationFrame(stepDrain);
    } else if (phase === "resetting") {
      const stepReset = () => {
        const next = Math.max(0, tripKRef.current - 0.08);
        tripKRef.current = next;
        setTripK(next);

        if (next > 0) {
          rafId = requestAnimationFrame(stepReset);
        } else {
          cyclesRemainingRef.current -= 1;
          if (cyclesRemainingRef.current > 0) {
            timerId = setTimeout(() => {
              setPhase("running");
            }, 400);
          } else {
            setPhase("idle");
          }
        }
      };
      rafId = requestAnimationFrame(stepReset);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, [phase]);

  const handleStart = () => {
    if (phase !== "idle") return;
    cyclesRemainingRef.current = TOTAL_CYCLES;
    levelRef.current = 0;
    tripKRef.current = 0;
    setLevel(0);
    setTripK(0);
    setPhase("running");
  };

  const y = 275 - level * 110;
  const x = 160 + Math.sqrt(200 * 200 - (y - 150) ** 2);
  const isRunning = phase === "running";
  const isMoving = phase === "running" || phase === "draining";
  const streamHeight = Math.max(0, y - 118);
  const backWavePath = buildWavePath(y - 2, isMoving ? 5 : 3.5, 46);
  const frontWavePath = buildWavePath(y, isMoving ? 6 : 4, 0);

  return (
    <section className="hero-section">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-bg" />
        <div className="hero-rings" />
        <svg
          className="hero-wave-bg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0 56C240 18 480 96 720 62C960 28 1200 18 1440 58V120H0Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="w hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">Mechanical water-tank cut-off</span>
          <h1>
            Tank full.
            <br />
            <span className="hero-title-accent">Motor off.</span>
          </h1>
          <p className="hero-lead">
            BMNP is developing a mechanical float system that automatically
            switches your water motor off when the overhead tank is full and
            back on when the water drops to a low level—with no electronic
            sensors in the tank.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn hero-primary-btn" onClick={handleStart}>
              {BUTTON_LABELS[phase]}
            </button>
            <a href="#product" className="btn btn-secondary">
              Explore our product
            </a>
          </div>
          <ul className="hero-highlights">
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-stage">
        <svg
          className="tank-diagram"
          viewBox="0 0 540 450"
          role="img"
          aria-label="Cutaway tank: a blue float rises to switch the motor off when full and lowers to switch the motor back on when water drops"
        >
          <defs>
            <clipPath id={tankClipId}>
              <rect x={96} y={84} width={376} height={224} rx={20} />
            </clipPath>
          </defs>
          <rect width={540} height={450} rx={10} fill="#dcedfa" />
          <circle cx={478} cy={42} r={22} fill="#ffd166" />
          <path
            d="M64 46a14 14 0 0 1 26-6 12 12 0 0 1 20 10H66Z"
            fill="#ffffff"
          />
          <rect y={332} width={540} height={14} fill="#8fa3b5" />
          <rect x={24} y={346} width={382} height={104} fill="#f2e3cf" />
          <path
            d="M48 368h38v44H48ZM122 368h38v44H122ZM196 368h38v44H196ZM270 368h38v44H270ZM344 368h38v44H344Z"
            fill="#35658c"
          />
          <rect x={220} y={34} width={128} height={30} rx={8} fill="#efe8d6" />
          <rect x={70} y={54} width={428} height={278} rx={30} fill="#f2ecdc" />
          <path
            d="M70 280H498V302Q498 332 468 332H100Q70 332 70 302Z"
            fill="#1d5fb8"
          />
          <rect
            x={96}
            y={84}
            width={376}
            height={224}
            rx={20}
            fill="#a9b0b8"
          />
          <path
            d="M512 402V100H445V118"
            fill="none"
            stroke="#1d5fb8"
            strokeWidth={10}
          />
          <rect
            x={441}
            y={118}
            width={8}
            height={streamHeight}
            fill="#2a92e0"
            opacity={isRunning ? 0.8 : 0}
          />
          <g clipPath={`url(#${tankClipId})`}>
            <path
              d={backWavePath}
              className={`water-wave water-wave-back${isMoving ? " is-active" : ""}`}
              fill="#3da3ea"
              opacity={0.55}
            />
            <path
              d={frontWavePath}
              className={`water-wave water-wave-front${isMoving ? " is-active" : ""}`}
              fill="#1583d8"
              opacity={0.92}
            />
          </g>
          <line
            x1={160}
            y1={150}
            x2={x}
            y2={y}
            stroke="#f7f4ea"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle
            cx={x}
            cy={y}
            r={30}
            fill="#1667c9"
            stroke="#0d478f"
            strokeWidth={3}
          />
          <rect
            x={26 - 20 * tripK}
            y={149}
            width={46}
            height={11}
            rx={2}
            fill="#d9dde1"
            stroke="#68727d"
            strokeWidth={2}
          />
          <g stroke="#68727d" strokeWidth={1.5} fill="#d9dde1">
            <rect x={50} y={134} width={78} height={32} rx={3} />
            <path
              d="M56 134v32M62 134v32M68 134v32M112 134v32M118 134v32M124 134v32"
              fill="none"
            />
            <path d="M76 128L84 122H104V178H84L76 172Z" />
            <path d="M128 132L172 143V157L128 168Z" />
            <circle cx={160} cy={150} r={5} fill="#333b44" />
          </g>
          <line
            x1={34}
            y1={134}
            x2={44 - 22 * tripK}
            y2={170}
            stroke="#0b2a4a"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <rect
            x={12}
            y={104}
            width={44}
            height={30}
            rx={3}
            fill="#d9dde1"
            stroke="#68727d"
            strokeWidth={2}
          />
          <path
            d="M12 118Q2 120 4 180V428H450"
            fill="none"
            stroke="#123f7a"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle
            cx={24}
            cy={115}
            r={5}
            fill={isRunning ? "#1fae63" : "#7b8b99"}
          />
          <text x={10} y={92} fontSize={14} fontWeight={600} fill="#0b2a4a">
            {tripK > 0.5 ? "Switch off" : "Switch on"}
          </text>
          <g>
            <rect
              x={448}
              y={396}
              width={56}
              height={40}
              rx={9}
              fill="#1f7a4d"
            />
            <path
              d="M456 396v40M464 396v40M472 396v40"
              stroke="#145c39"
              strokeWidth={3}
            />
            <rect
              x={502}
              y={402}
              width={18}
              height={28}
              rx={4}
              fill="#68727d"
            />
            <rect x={442} y={436} width={84} height={8} fill="#333b44" />
            <circle
              cx={489}
              cy={408}
              r={5}
              fill={isRunning ? "#7dff9b" : "#d9dde1"}
            />
            <text
              x={476}
              y={390}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill="#0b2a4a"
            >
              {tripK > 0.5 ? "Motor off" : "Motor on"}
            </text>
          </g>
        </svg>
      </div>
    </div>
    </section>
  );
}
