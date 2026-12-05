import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/2027/giveaway.css";

/**
 * The festival-night look for the 2027 by 2027 giveaway: one stage photograph
 * (public/images/giveaway/stage-*.webp) with moving stars, lasers and
 * fireworks drawn over it in code, plus the poster title, ticket and rows.
 */

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["italic"],
  variable: "--font-g27",
  display: "swap",
});

/** Put this on the root element of anything that uses the .g27-it type style. */
export const g27FontClass = poppins.variable;

/* Small repeatable random-number source so the scenery is the same on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const r1 = (n: number) => Math.round(n * 10) / 10;

/* ── fireworks that launch, burst and fade, over and over ── */
type FireworkSpec = {
  left: string; top: string; size: string; a: string; b: string; seed: number; rays: number; dur: number; delay: number;
};

function Firework({ f }: { f: FireworkSpec }) {
  const rnd = seeded(f.seed);
  const lines = Array.from({ length: f.rays }, (_, i) => {
    const ang = (i / f.rays) * Math.PI * 2 + rnd() * 0.1;
    return { c: Math.cos(ang), s: Math.sin(ang), len: 66 + rnd() * 28, mid: 30 + rnd() * 14 };
  });
  return (
    <div
      className="g27-fwk"
      style={{
        left: f.left,
        top: f.top,
        width: f.size,
        ["--fw-d" as string]: `${f.dur}s`,
        ["--fw-delay" as string]: `${f.delay}s`,
        ["--fw-a" as string]: f.a,
      }}
    >
      <span className="g27-fwk__trail" />
      <span className="g27-fwk__flash" />
      <svg className="g27-fwk__burst" viewBox="-100 -100 200 200">
        {lines.map((l, i) => (
          <g key={i}>
            <line x1={r1(l.c * 8)} y1={r1(l.s * 8)} x2={r1(l.c * l.mid)} y2={r1(l.s * l.mid)} stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            <line x1={r1(l.c * (l.mid + 4))} y1={r1(l.s * (l.mid + 4))} x2={r1(l.c * l.len)} y2={r1(l.s * l.len)} stroke={i % 2 ? f.a : f.b} strokeWidth="2.1" strokeLinecap="round" strokeDasharray="8 5" />
            <circle cx={r1(l.c * (l.len + 5))} cy={r1(l.s * (l.len + 5))} r="2.2" fill={i % 2 ? f.b : f.a} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/*
 * Moving lights drawn over the stage photograph. Every position is a percentage
 * of the photograph, so the effects stay glued to the picture at any size.
 */
const PHOTO_FIREWORKS: FireworkSpec[] = [
  { left: "13%", top: "24%", size: "17%", a: "#ff3fd3", b: "#ffd63a", seed: 7, rays: 30, dur: 5.4, delay: 0.4 },
  { left: "29%", top: "13%", size: "11%", a: "#35e8ff", b: "#d23bff", seed: 31, rays: 22, dur: 4.6, delay: 2.6 },
  { left: "34%", top: "41%", size: "8%", a: "#ffd63a", b: "#ff8f2e", seed: 43, rays: 20, dur: 5.0, delay: 4.1 },
  { left: "5%", top: "47%", size: "8%", a: "#7dff55", b: "#35e8ff", seed: 83, rays: 18, dur: 6.2, delay: 1.5 },
  { left: "67%", top: "10%", size: "9%", a: "#ff8f2e", b: "#ff3fd3", seed: 57, rays: 20, dur: 5.8, delay: 3.3 },
];

/* the two spots on the stage where the painted lasers start */
const PHOTO_LASERS = [
  { x: "47.2%", y: "66.7%", color: "#35e8ff", from: "190deg", to: "214deg", dur: "5.2s" },
  { x: "47.2%", y: "66.7%", color: "#ff3fd3", from: "222deg", to: "198deg", dur: "6.4s" },
  { x: "79.7%", y: "66.5%", color: "#ff3fd3", from: "-10deg", to: "-34deg", dur: "5.6s" },
  { x: "79.7%", y: "66.5%", color: "#35e8ff", from: "-42deg", to: "-18deg", dur: "6.8s" },
];

const TWINKLES = (() => {
  const rnd = seeded(2027);
  return Array.from({ length: 26 }, (_, i) => ({
    // most of them in the open sky on the left, a few above the stage
    left: i < 20 ? 1 + rnd() * 42 : 44 + rnd() * 54,
    top: i < 20 ? 3 + rnd() * 52 : 2 + rnd() * 14,
    size: 0.12 + rnd() * 0.16,
    dur: 2.2 + rnd() * 3.2,
    delay: rnd() * 5,
  }));
})();

/** The dark night sky behind the photograph. Put it inside a `relative` element. */
export function NightSky() {
  return (
    <div aria-hidden="true" className="g27-scene pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="stars-layer" />
    </div>
  );
}

/**
 * The stage photograph (Blox on the block stage, crowd, open sky on the left)
 * with the moving effects on top. Its size and position come from CSS
 * (.g27-photo in festival.css).
 */
export function StagePhoto() {
  return (
    <div className="g27-photo" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="g27-photo__img"
        src="/images/giveaway/stage-1920.webp"
        srcSet="/images/giveaway/stage-1280.webp 1280w, /images/giveaway/stage-1920.webp 1920w, /images/giveaway/stage-2752.webp 2752w"
        sizes="(min-width: 900px) and (min-aspect-ratio: 5/4) 110vw, 260vw"
        width={2752}
        height={1536}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <span className="g27-photo__glow" />
      {TWINKLES.map((t, i) => (
        <span
          key={i}
          className="g27-twinkle"
          style={{
            left: `${r1(t.left)}%`,
            top: `${r1(t.top)}%`,
            width: `${Math.round(t.size * 100) / 100}%`,
            animationDuration: `${r1(t.dur)}s`,
            animationDelay: `${r1(t.delay)}s`,
          }}
        />
      ))}
      {PHOTO_LASERS.map((l, i) => (
        <span
          key={i}
          className="g27-plaser"
          style={{
            left: l.x,
            top: l.y,
            color: l.color,
            animationDuration: l.dur,
            ["--lz-from" as string]: l.from,
            ["--lz-to" as string]: l.to,
          }}
        />
      ))}
      {PHOTO_FIREWORKS.map((f) => (
        <Firework key={f.seed} f={f} />
      ))}
      <span className="g27-photo__shade" />
    </div>
  );
}

/** "BLOXIFY / 2027 / BY 2027" in the poster style. Render inside an <h1>. */
export function FestivalTitle({ size = "lg" }: { size?: "lg" | "xl" }) {
  return (
    <span className={`g27-title g27-it ${size === "xl" ? "g27-title--xl" : ""}`}>
      <span className="g27-title__brand" aria-hidden="true">
        BLOXIFY
      </span>
      <span className="sr-only">Bloxify: </span>
      <span className="g27-title__big">2027</span>
      <span className="g27-title__by">
        <span className="g27-title__by-w">BY</span> <span className="g27-title__by-p">2027</span>
      </span>
    </span>
  );
}

function TicketIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 84" aria-hidden="true">
      <g fill="#a3168f" stroke="#ff7fe0" strokeWidth="3" strokeLinejoin="round">
        <path transform="rotate(-14 60 42) translate(4 -6)" d="M10 16 h82 v12 a9 9 0 0 0 0 18 v12 h-82 v-12 a9 9 0 0 0 0 -18 Z" />
        <path transform="rotate(-4 60 42) translate(10 12)" d="M10 16 h82 v12 a9 9 0 0 0 0 18 v12 h-82 v-12 a9 9 0 0 0 0 -18 Z" />
      </g>
      <path transform="rotate(-4 60 42) translate(10 12)" d="M51 26 l4.2 8.6 9.4 1.3 -6.8 6.6 1.6 9.4 -8.4 -4.5 -8.4 4.5 1.6 -9.4 -6.8 -6.6 9.4 -1.3 Z" fill="#ffd63a" />
    </svg>
  );
}

/** The gold ticket banner with the prize. */
export function PrizeTicket({ lead = "Win 2 VIP passes to", children }: { lead?: string; children?: ReactNode }) {
  return (
    <div className="g27-gold">
      <div className="g27-gold__inner g27-it">
        <TicketIcon className="g27-gold__icon" />
        <p className="min-w-0">
          <span className="g27-gold__lead">{lead}</span>
          <span className="g27-gold__main">EDC Las Vegas</span>
          <span className="g27-gold__year">2027</span>
          {children}
        </p>
      </div>
    </div>
  );
}

/* ── icons for the "How it works" rows ── */
export function PhoneIcon() {
  const colors = ["#ff8f2e", "#ffd63a", "#7dff55", "#35e8ff", "#d23bff", "#ff3fd3"];
  // a blocky "B"
  const cells = [
    [0, 0], [1, 0], [2, 0],
    [0, 1], [3, 1],
    [0, 2], [1, 2], [2, 2],
    [0, 3], [3, 3],
    [0, 4], [1, 4], [2, 4],
  ];
  return (
    <svg viewBox="0 0 64 96" aria-hidden="true" className="g27-row__icon">
      <rect x="6" y="4" width="52" height="88" rx="11" fill="#12073a" stroke="#35e8ff" strokeWidth="3.5" />
      <rect x="25" y="9" width="14" height="3" rx="1.5" fill="#35e8ff" />
      {cells.map(([cx, cy], i) => (
        <rect key={i} x={16 + cx * 8.4} y={26 + cy * 9.4} width="7.4" height="8.4" rx="1.5" fill={colors[(cx + cy) % colors.length]} />
      ))}
    </svg>
  );
}
export function GrowthIcon() {
  return (
    <svg viewBox="0 0 120 84" aria-hidden="true" className="g27-row__icon g27-row__icon--wide">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={10 + i * 27} y={64 - i * 14} width="20" height={16 + i * 14} rx="3" fill={["#d23bff", "#c44bff", "#ff3fd3", "#ff5fd8"][i]} />
      ))}
      <path d="M12 46 C 44 44, 74 30, 100 8" fill="none" stroke="#ffd63a" strokeWidth="5" strokeLinecap="round" />
      <path d="M86 6 L104 4 L100 22" fill="none" stroke="#ffd63a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function TicketsIcon() {
  return <TicketIcon className="g27-row__icon g27-row__icon--wide" />;
}
export function FriendsIcon() {
  return (
    <svg viewBox="0 0 120 84" aria-hidden="true" className="g27-row__icon g27-row__icon--wide">
      {[
        { x: 34, c: "#35e8ff" },
        { x: 86, c: "#7dff55" },
        { x: 60, c: "#ffd63a" },
      ].map((p, i) => (
        <g key={i} fill={p.c} transform={i === 2 ? "translate(0 6) scale(1)" : "translate(0 0)"}>
          <circle cx={p.x} cy={i === 2 ? 26 : 24} r={i === 2 ? 14 : 11} />
          <path d={i === 2 ? `M${p.x - 24} 78 a24 26 0 0 1 48 0 Z` : `M${p.x - 19} 70 a19 22 0 0 1 38 0 Z`} />
        </g>
      ))}
    </svg>
  );
}

/** One numbered neon row, like a line on a festival poster. */
export function NeonRow({
  n,
  tone,
  title,
  accent,
  body,
  icon,
}: {
  n: string;
  tone: "pink" | "cyan" | "violet" | "lime";
  title: string;
  accent: string;
  body?: string;
  icon: ReactNode;
}) {
  return (
    <li className={`g27-row g27-row--${tone}`}>
      <span className="g27-row__n g27-it" aria-hidden="true">
        {n}
      </span>
      <span className="g27-row__rule" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="g27-it g27-row__title">
          {title} <span className="g27-row__accent">{accent}</span>
        </h3>
        {body && <p className="g27-row__body">{body}</p>}
      </div>
      {icon}
    </li>
  );
}
