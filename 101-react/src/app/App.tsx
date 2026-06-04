import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  Instagram,
  Youtube,
  Music2,
  Radio,
  Mic,
  Sliders,
  Disc3,
  Send,
  Headphones,
  Megaphone,
  Briefcase,
  Sparkles,
  X,
  MapPin,
  Music,
  GraduationCap,
  Mail,
  Info,
  Wrench,
  SkipBack,
  SkipForward,
} from "lucide-react";

/* ============================== */
/* 101 CAPITAL — LABEL HUB v1.1   */
/* ============================== */

const NAV = ["Music", "Services", "Class", "About", "Contact"] as const;
type NavKey = (typeof NAV)[number];

type Release = {
  id: string;
  title: string;
  artist: string;
  year: string;
  duration: string;
  plays: string;
  pattern: 0 | 1 | 2 | 3 | 4 | 5;
};

const RELEASES: Release[] = [
  { id: "001", title: "NIGHT SHIFT", artist: "K.RAW", year: "2025", duration: "03:42", plays: "284K", pattern: 0 },
  { id: "002", title: "808 GOSPEL", artist: "MONO SAINT", year: "2025", duration: "04:11", plays: "192K", pattern: 1 },
  { id: "003", title: "STATIC LOVE", artist: "VHS BOY", year: "2025", duration: "02:58", plays: "521K", pattern: 2 },
  { id: "004", title: "RAW SIGNAL", artist: "LOWFI", year: "2024", duration: "03:24", plays: "108K", pattern: 3 },
  { id: "005", title: "DOPAMINE", artist: "ALTA", year: "2024", duration: "03:55", plays: "342K", pattern: 4 },
  { id: "006", title: "BLACK MARKET", artist: "RIDDM", year: "2024", duration: "04:33", plays: "76K", pattern: 5 },
  { id: "007", title: "CONCRETE LUNG", artist: "K.RAW", year: "2024", duration: "03:09", plays: "215K", pattern: 1 },
  { id: "008", title: "OFFLINE", artist: "ALTA", year: "2023", duration: "02:47", plays: "412K", pattern: 3 },
];

const SERVICES = [
  { code: "S01", name: "Recording", icon: Mic, tag: "STUDIO" },
  { code: "S02", name: "Mixing", icon: Sliders, tag: "POST" },
  { code: "S03", name: "Mastering", icon: Disc3, tag: "POST" },
  { code: "S04", name: "Distribution", icon: Radio, tag: "RELEASE" },
  { code: "S05", name: "Artist Dev.", icon: Sparkles, tag: "GROWTH" },
  { code: "S06", name: "Publishing", icon: Briefcase, tag: "ROYALTY" },
  { code: "S07", name: "Brand Jingles", icon: Megaphone, tag: "B2B" },
  { code: "S08", name: "Artist Portfolio", icon: Headphones, tag: "BRAND" },
];

const CLASS_TOPICS = [
  { n: "01", t: "DAW Setup", d: "Logic / FL / Ableton" },
  { n: "02", t: "Recording", d: "Vocal capture" },
  { n: "03", t: "Gain Staging", d: "Signal levels" },
  { n: "04", t: "Mixing", d: "Balance & space" },
  { n: "05", t: "Mastering", d: "Loudness & polish" },
  { n: "06", t: "Distribution", d: "Release pipeline" },
];

const WAVE = Array.from({ length: 96 }, (_, i) =>
  Math.round(22 + Math.abs(Math.sin(i * 0.38) * 60) + ((i * 13) % 19))
);

/* ---- Barcode ---- */
function Barcode({ small = false }: { small?: boolean }) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1, 2];
  return (
    <div className={`flex items-end gap-[2px] ${small ? "h-5" : "h-7"}`}>
      {widths.map((w, i) => (
        <div key={i} style={{ width: w }} className="bg-current h-full" />
      ))}
    </div>
  );
}

/* ---- Release cover SVG patterns ---- */
function CoverPattern({ p, inverted = false }: { p: number; inverted?: boolean }) {
  const fg = inverted ? "#fff" : "#111";
  const bg = inverted ? "#111" : "#eeece4";
  const stroke = fg;
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="100" fill={bg} />
      {p === 0 && (
        <g fill="none" stroke={stroke} strokeWidth="1.2">
          {Array.from({ length: 7 }).map((_, i) => (
            <circle key={i} cx="50" cy="50" r={6 + i * 7} />
          ))}
          <circle cx="50" cy="50" r="3" fill={fg} />
        </g>
      )}
      {p === 1 && (
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={6 + i * 6.4}
              y={50 - (10 + ((i * 17) % 30))}
              width="3.5"
              height={20 + ((i * 17) % 30) * 2}
              fill={fg}
            />
          ))}
        </g>
      )}
      {p === 2 && (
        <g fill="none" stroke={stroke} strokeWidth="1.2">
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M 0 ${10 + i * 9} Q 50 ${i * 9} 100 ${10 + i * 9}`} />
          ))}
        </g>
      )}
      {p === 3 && (
        <g>
          <rect x="20" y="20" width="60" height="60" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="32" y="32" width="36" height="36" fill={fg} />
          <rect x="44" y="44" width="12" height="12" fill={bg} />
        </g>
      )}
      {p === 4 && (
        <g fill="none" stroke={stroke} strokeWidth="1.2">
          <path d="M50 8 L92 80 L8 80 Z" />
          <path d="M50 28 L78 76 L22 76 Z" />
          <path d="M50 48 L64 72 L36 72 Z" />
          <circle cx="50" cy="60" r="3" fill={fg} />
        </g>
      )}
      {p === 5 && (
        <g>
          {Array.from({ length: 10 }).map((_, r) =>
            Array.from({ length: 10 }).map((_, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 10}
                y={r * 10}
                width="10"
                height="10"
                fill={(r * 7 + c * 3) % 5 === 0 ? fg : "transparent"}
              />
            ))
          )}
        </g>
      )}
    </svg>
  );
}

/* ---- Instrument SVGs ---- */
function MicSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 160" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      {/* shock mount */}
      <ellipse cx="40" cy="50" rx="32" ry="38" />
      <path d="M8 50 L20 50 M60 50 L72 50" />
      <path d="M14 22 L26 36 M66 22 L54 36 M14 78 L26 64 M66 78 L54 64" />
      {/* capsule body */}
      <rect x="24" y="14" width="32" height="72" rx="14" fill="currentColor" stroke="none" />
      {/* mesh grille */}
      <g stroke="#faf8f2" strokeWidth="0.9">
        <path d="M24 26 H56 M24 34 H56 M24 42 H56 M24 50 H56 M24 58 H56" />
        <path d="M32 14 V86 M40 14 V86 M48 14 V86" />
      </g>
      <rect x="24" y="68" width="32" height="18" rx="2" fill="#faf8f2" stroke="currentColor" />
      <circle cx="32" cy="77" r="1.6" fill="currentColor" />
      <circle cx="40" cy="77" r="1.6" fill="currentColor" />
      <circle cx="48" cy="77" r="1.6" fill="currentColor" />
      {/* yoke */}
      <path d="M20 50 Q20 96 40 96 Q60 96 60 50" strokeWidth="2" />
      {/* stand */}
      <path d="M40 96 V134" strokeWidth="2.4" />
      <ellipse cx="40" cy="146" rx="22" ry="6" fill="currentColor" stroke="none" />
      <ellipse cx="40" cy="144" rx="22" ry="4" fill="#faf8f2" />
    </svg>
  );
}

function MixerSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      {/* chassis */}
      <rect x="2" y="2" width="196" height="96" fill="currentColor" stroke="none" rx="3" />
      <rect x="6" y="6" width="188" height="88" fill="#faf8f2" stroke="currentColor" rx="2" />
      {/* channel strips */}
      {[18, 36, 54, 72, 90, 108, 126, 144, 162, 180].map((x, i) => (
        <g key={x}>
          {/* top knobs */}
          <circle cx={x} cy="16" r="4" fill="currentColor" />
          <line x1={x} y1="12" x2={x} y2="16" stroke="#faf8f2" strokeWidth="1.4" />
          <circle cx={x} cy="28" r="3" />
          <circle cx={x} cy="38" r="3" />
          {/* EQ pots */}
          <rect x={x - 5} y="46" width="10" height="2" fill="currentColor" />
          <rect x={x - 5} y="52" width="10" height="2" fill="currentColor" />
          {/* fader track */}
          <rect x={x - 1} y="60" width="2" height="30" fill="currentColor" />
          {/* fader cap */}
          <rect x={x - 6} y={66 + ((i * 11) % 20)} width="12" height="6" fill="currentColor" />
          <line x1={x - 5} y1={69 + ((i * 11) % 20)} x2={x + 5} y2={69 + ((i * 11) % 20)} stroke="#faf8f2" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

function KeyboardSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 80" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      {/* chassis */}
      <rect x="1" y="1" width="238" height="78" fill="currentColor" stroke="none" rx="2" />
      {/* control panel */}
      <rect x="4" y="4" width="232" height="18" fill="#faf8f2" stroke="currentColor" />
      <circle cx="14" cy="13" r="3" fill="currentColor" />
      <circle cx="24" cy="13" r="3" fill="currentColor" />
      <rect x="34" y="9" width="14" height="8" fill="currentColor" />
      <rect x="52" y="9" width="14" height="8" fill="currentColor" />
      {/* tiny screen */}
      <rect x="72" y="8" width="46" height="10" fill="currentColor" />
      <rect x="74" y="10" width="42" height="6" fill="#faf8f2" />
      {/* sliders */}
      {[126, 138, 150, 162, 174, 186, 198, 210, 222].map((x, i) => (
        <g key={x}>
          <rect x={x - 1} y="6" width="2" height="14" fill="currentColor" />
          <rect x={x - 4} y={8 + ((i * 5) % 8)} width="8" height="3" fill="#faf8f2" stroke="currentColor" strokeWidth="0.8" />
        </g>
      ))}
      {/* white keys */}
      <rect x="4" y="22" width="232" height="56" fill="#faf8f2" stroke="currentColor" />
      {Array.from({ length: 23 }).map((_, i) => (
        <line key={i} x1={4 + (i + 1) * (232 / 23)} y1="22" x2={4 + (i + 1) * (232 / 23)} y2="78" stroke="currentColor" />
      ))}
      {/* black keys */}
      {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15, 17, 18, 19, 21].map((i) => (
        <rect key={i} x={4 + (i + 1) * (232 / 23) - 4} y="22" width="8" height="32" fill="currentColor" />
      ))}
    </svg>
  );
}

function MonitorSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 140" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* cabinet */}
      <rect x="4" y="4" width="82" height="132" fill="currentColor" stroke="none" rx="3" />
      <rect x="8" y="8" width="74" height="124" fill="#faf8f2" stroke="currentColor" />
      {/* tweeter */}
      <circle cx="45" cy="36" r="14" fill="currentColor" />
      <circle cx="45" cy="36" r="9" fill="#faf8f2" stroke="currentColor" />
      <circle cx="45" cy="36" r="3" fill="currentColor" />
      {/* waveguide */}
      <circle cx="45" cy="36" r="17" stroke="currentColor" />
      {/* woofer */}
      <circle cx="45" cy="86" r="26" fill="currentColor" />
      <circle cx="45" cy="86" r="20" fill="#faf8f2" stroke="currentColor" />
      <circle cx="45" cy="86" r="12" fill="currentColor" />
      <circle cx="45" cy="86" r="5" fill="#faf8f2" />
      {/* port */}
      <rect x="22" y="118" width="46" height="6" fill="currentColor" rx="2" />
      <circle cx="76" cy="124" r="2" fill="currentColor" />
    </svg>
  );
}

function GuitarSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* headstock */}
      <path d="M4 38 L16 30 L20 30 L20 46 L16 46 Z" fill="currentColor" />
      <circle cx="9" cy="34" r="1" fill="#faf8f2" />
      <circle cx="9" cy="42" r="1" fill="#faf8f2" />
      {/* neck */}
      <rect x="20" y="34" width="68" height="10" fill="currentColor" />
      {/* frets */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={28 + i * 8} y1="34" x2={28 + i * 8} y2="44" stroke="#faf8f2" strokeWidth="0.8" />
      ))}
      {/* inlays */}
      <circle cx="44" cy="39" r="1" fill="#faf8f2" />
      <circle cx="68" cy="39" r="1" fill="#faf8f2" />
      {/* body — strat shape */}
      <path
        d="M88 22 Q80 30 84 40 Q80 50 88 58 Q108 72 138 70 Q172 68 188 50 Q196 40 188 30 Q172 12 138 10 Q108 8 88 22 Z"
        fill="currentColor"
      />
      {/* pickguard */}
      <path
        d="M100 28 Q96 40 100 52 Q120 62 142 58 Q160 54 162 40 Q160 26 142 22 Q120 18 100 28 Z"
        fill="#faf8f2"
      />
      {/* pickups */}
      <rect x="116" y="32" width="22" height="4" fill="currentColor" />
      <rect x="116" y="42" width="22" height="4" fill="currentColor" />
      {/* knobs */}
      <circle cx="152" cy="44" r="2.5" fill="currentColor" />
      <circle cx="158" cy="38" r="2.5" fill="currentColor" />
      {/* bridge */}
      <rect x="142" y="34" width="6" height="12" fill="currentColor" />
      {/* strings */}
      <g stroke="#faf8f2" strokeWidth="0.5">
        <line x1="20" y1="36" x2="148" y2="36" />
        <line x1="20" y1="38" x2="148" y2="38" />
        <line x1="20" y1="40" x2="148" y2="40" />
        <line x1="20" y1="42" x2="148" y2="42" />
      </g>
    </svg>
  );
}

function CableSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="10" cy="20" r="6" />
      <circle cx="10" cy="20" r="2" fill="currentColor" />
      <path d="M16 20 C40 20 50 4 80 20 S140 36 160 20" />
      <circle cx="190" cy="20" r="6" />
      <circle cx="190" cy="20" r="2" fill="currentColor" />
      <path d="M184 20 L160 20" />
    </svg>
  );
}

/* ---- Mini map SVG ---- */
function MiniMap() {
  return (
    <svg viewBox="0 0 200 110" className="w-full h-full block">
      <rect width="200" height="110" fill="#f4f3ee" />
      <g stroke="#111" strokeWidth="0.5" fill="none" opacity="0.4">
        {Array.from({ length: 11 }).map((_, i) => (
          <path key={`v${i}`} d={`M ${i * 20} 0 L ${i * 20} 110`} />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={`h${i}`} d={`M 0 ${i * 18} L 200 ${i * 18}`} />
        ))}
      </g>
      <g stroke="#111" strokeWidth="1.1" fill="none">
        <path d="M0 36 L200 36" />
        <path d="M0 74 L200 74" />
        <path d="M48 0 L48 110" />
        <path d="M132 0 L132 110" />
        <path d="M0 55 L200 55" strokeDasharray="2 3" />
      </g>
      <rect x="50" y="38" width="80" height="34" fill="#111" opacity="0.06" />
      <rect x="134" y="38" width="64" height="34" fill="#111" opacity="0.08" />
      <rect x="2" y="76" width="44" height="32" fill="#111" opacity="0.05" />
      <g transform="translate(86 38)">
        <path
          d="M0 0 C0 -10 14 -10 14 0 C14 8 7 16 7 16 C7 16 0 8 0 0 Z"
          fill="#000"
        />
        <circle cx="7" cy="0" r="3" fill="#fff" />
      </g>
      <text x="92" y="64" fontSize="6" fill="#111" fontFamily="monospace" letterSpacing="1">
        101.STUDIO
      </text>
    </svg>
  );
}

/* ---- Routing lines overlay (decorative) ---- */
function RoutingLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full hidden lg:block"
      preserveAspectRatio="none"
      viewBox="0 0 1440 900"
    >
      <defs>
        <marker id="dot" markerWidth="6" markerHeight="6" refX="3" refY="3">
          <circle cx="3" cy="3" r="2" fill="#111" />
        </marker>
      </defs>
      <g stroke="#111" strokeWidth="0.8" fill="none" opacity="0.5">
        <path d="M 720 132 L 720 150" markerEnd="url(#dot)" markerStart="url(#dot)" />
      </g>
    </svg>
  );
}

/* ---- Panel ---- */
function Panel({
  label,
  status,
  children,
  className = "",
  pad = true,
  bare = false,
}: {
  label: string;
  code?: string;
  status?: string;
  children: React.ReactNode;
  className?: string;
  pad?: boolean;
  bare?: boolean;
}) {
  return (
    <div
      className={`relative border border-black bg-[#faf8f2] flex flex-col overflow-hidden ${className}`}
    >
      {!bare && (
        <div className="flex items-center justify-between border-b border-black px-3 py-2 bg-black text-white shrink-0">
          <span className="font-mono text-[12px] tracking-[0.25em] font-bold">{label}</span>
          {status && (
            <span className="font-mono text-[11px] tracking-[0.22em] opacity-90">
              {status}
            </span>
          )}
        </div>
      )}
      <div className={`flex-1 min-h-0 ${pad ? "p-4" : ""}`}>{children}</div>
    </div>
  );
}

/* ============================== */
/* APP                            */
/* ============================== */

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [releaseStart, setReleaseStart] = useState(0);
  const [serviceIdx, setServiceIdx] = useState(0);
  const [modal, setModal] = useState<null | NavKey>(null);
  const [mobileTab, setMobileTab] = useState<NavKey>("Music");
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setTime((t) => (t + 1) % 2200), 80);
    return () => clearInterval(id);
  }, [playing]);

  const track = RELEASES[trackIdx];
  const isMobile = useMediaQuery("(max-width: 900px)");

  return (
    <div
      className="w-full h-screen bg-[#eeece4] text-black overflow-hidden select-none"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <style>{`
        .mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        .hatch {
          background-image: repeating-linear-gradient(45deg, #111 0 1px, transparent 1px 6px);
        }
      `}</style>

      {isMobile ? (
        <MobileLayout
          tab={mobileTab}
          setTab={setMobileTab}
          playing={playing}
          setPlaying={setPlaying}
          track={track}
          trackIdx={trackIdx}
          setTrackIdx={setTrackIdx}
          serviceIdx={serviceIdx}
          setServiceIdx={setServiceIdx}
          time={time}
        />
      ) : (
        <DesktopLayout
          playing={playing}
          setPlaying={setPlaying}
          track={track}
          trackIdx={trackIdx}
          setTrackIdx={setTrackIdx}
          releaseStart={releaseStart}
          setReleaseStart={setReleaseStart}
          serviceIdx={serviceIdx}
          setServiceIdx={setServiceIdx}
          setModal={setModal}
          time={time}
        />
      )}

      {modal && <ModalView what={modal} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ============================== */
/* DESKTOP                        */
/* ============================== */

function DesktopLayout(props: any) {
  const {
    playing,
    setPlaying,
    track,
    trackIdx,
    setTrackIdx,
    serviceIdx,
    setServiceIdx,
    setModal,
    time,
  } = props;

  return (
    <div className="w-full h-screen p-3 flex flex-col gap-2 relative">

      {/* HEADER */}
      <header className="flex items-stretch gap-2 h-[64px] shrink-0">
        <div className="flex-1 border border-black bg-black text-white flex items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <div className="border border-white px-2.5 py-1 mono text-[14px] tracking-[0.25em] font-bold">
              101
            </div>
            <div
              className="font-bold tracking-[0.03em]"
              style={{ fontSize: "28px", lineHeight: 1 }}
            >
              CAPITAL RECORDS
            </div>
          </div>
          <nav className="flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n}
                onClick={() => setModal(n)}
                className="text-[14px] tracking-[0.18em] font-bold px-4 py-2 border border-white/0 hover:bg-white hover:text-black transition-colors"
              >
                {n.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
        <div className="border border-black bg-[#faf8f2] px-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-black animate-pulse rounded-full" />
          <div className="font-bold tracking-[0.2em]" style={{ fontSize: 16 }}>ON AIR</div>
        </div>
      </header>

      {/* HERO STRIP */}
      <div className="border border-black bg-[#faf8f2] px-5 py-3 flex items-center justify-between shrink-0">
        <h1
          className="tracking-[-0.015em]"
          style={{ fontSize: "36px", fontWeight: 700, lineHeight: 1 }}
        >
          FROM STUDIO <span className="opacity-30">→</span> TO BUSINESS.
        </h1>
        <div className="text-right" style={{ fontSize: 14, lineHeight: 1.4 }}>
          A full-service music company helping artists
          <br />
          <span className="opacity-70">create · release · grow.</span>
        </div>
      </div>

      {/* BODY GRID */}
      <div
        className="flex-1 min-h-0 grid gap-2"
        style={{
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gridTemplateRows: "1.25fr 1.25fr 0.85fr",
        }}
      >
        {/* ============= LATEST MUSIC ============= */}
        <Panel
          label="LATEST MUSIC"
          status={playing ? "PLAYING" : "PAUSED"}
          className="col-span-5 row-span-1"
        >
          <div className="h-full flex flex-col gap-3">
            <div className="flex items-stretch gap-3">
              <div className="w-[92px] h-[92px] border border-black shrink-0 relative overflow-hidden">
                <CoverPattern p={track.pattern} />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="text-[12px] tracking-[0.2em] opacity-70 font-bold">
                  NOW PLAYING
                </div>
                <div
                  className="truncate"
                  style={{ fontSize: "30px", fontWeight: 700, lineHeight: 1.05 }}
                >
                  {track.title}
                </div>
                <div className="text-[15px] tracking-[0.05em] font-bold mt-0.5">
                  {track.artist} <span className="opacity-50 font-normal">· {track.year}</span>
                </div>
              </div>
            </div>

            {/* Waveform */}
            <div className="relative flex-1 min-h-0 border border-black bg-[#f4f3ee] flex items-center gap-[2px] px-2">
              {WAVE.slice(0, 72).map((h, i) => {
                const prog = i / 72 < (time % 1000) / 1000;
                return (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 ${prog ? "bg-black" : "bg-black/25"}`}
                  />
                );
              })}
              <div className="absolute bottom-1.5 right-2 text-[13px] tracking-[0.1em] font-bold bg-[#f4f3ee] px-1.5">
                {fmtTime(time)} <span className="opacity-50">/ {track.duration}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border border-black">
                <button className="w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white border-r border-black"
                  onClick={() => setTrackIdx((trackIdx - 1 + RELEASES.length) % RELEASES.length)}>
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="w-14 h-10 flex items-center justify-center bg-black text-white hover:bg-white hover:text-black border-r border-black"
                >
                  {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 translate-x-[1px]" />}
                </button>
                <button className="w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white"
                  onClick={() => setTrackIdx((trackIdx + 1) % RELEASES.length)}>
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1" />
              {[
                { l: "Spotify", i: Music },
                { l: "YouTube", i: Youtube },
                { l: "SoundCloud", i: Radio },
              ].map(({ l, i: Icon }) => (
                <button
                  key={l}
                  className="text-[13px] tracking-[0.05em] font-bold px-3 h-10 border border-black flex items-center gap-1.5 hover:bg-black hover:text-white"
                >
                  <Icon className="w-4 h-4" />
                  {l}
                </button>
              ))}
            </div>
          </div>
        </Panel>

        {/* ============= ARTIST RELEASES — FEATURED ============= */}
        <Panel
          label="ARTIST RELEASES"
          className="col-span-4 row-span-1"
          pad={false}
        >
          <div className="h-full flex">
            {/* Featured cover */}
            <div className="relative h-full aspect-square border-r border-black shrink-0">
              <CoverPattern p={track.pattern} />
              <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
                <div className="bg-[#faf8f2]/95 border border-black px-2.5 py-1.5">
                  <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1, opacity: 0.7 }}>
                    {track.artist}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>
                    {track.title}
                  </div>
                </div>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="w-11 h-11 bg-black text-white border border-black flex items-center justify-center hover:bg-white hover:text-black"
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[1px]" />}
                </button>
              </div>
            </div>
            {/* Supporting list */}
            <div className="flex-1 min-w-0 flex flex-col">
              <div className="flex-1 min-h-0 flex flex-col">
                {[1, 2, 3, 4].map((offset) => {
                  const idx = (trackIdx + offset) % RELEASES.length;
                  const r = RELEASES[idx];
                  return (
                    <button
                      key={r.id}
                      onClick={() => setTrackIdx(idx)}
                      className="flex-1 min-h-0 border-b last:border-b-0 border-black/20 flex items-center gap-3 px-3 hover:bg-black hover:text-white text-left"
                    >
                      <div className="w-10 h-10 border border-current shrink-0 relative overflow-hidden">
                        <CoverPattern p={r.pattern} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className="truncate"
                          style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}
                        >
                          {r.title}
                        </div>
                        <div className="truncate" style={{ fontSize: 11, opacity: 0.65 }}>
                          {r.artist}
                        </div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.6 }} className="shrink-0">
                        {r.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Panel>

        {/* ============= ABOUT ============= */}
        <Panel label="ABOUT" className="col-span-3 row-span-1">
          <div className="h-full flex flex-col">
            <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.05 }}>
              ONE LABEL.
              <br />
              THREE FUNCTIONS.
            </div>
            <p className="mt-3" style={{ fontSize: 13, lineHeight: 1.5 }}>
              Label, studio &amp; school — built for the independent artist.
            </p>
            <div className="mt-auto flex flex-col gap-1.5">
              {[
                ["LABEL", "Release"],
                ["STUDIO", "Record"],
                ["SCHOOL", "Educate"],
              ].map(([a, b]) => (
                <div
                  key={a}
                  className="border border-black px-3 py-2 flex items-center justify-between"
                >
                  <span style={{ fontSize: 14, fontWeight: 700 }} className="tracking-wider">
                    {a}
                  </span>
                  <span style={{ fontSize: 12, opacity: 0.65 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        {/* ============= STUDIO HARDWARE ============= */}
        <Panel label="STUDIO" className="col-span-4 row-span-1" pad={false}>
          <div className="h-full grid grid-cols-6 grid-rows-2">
            {/* big mic */}
            <div className="col-span-2 row-span-2 border-r border-black relative flex items-center justify-center bg-[#f4f3ee]">
              <MicSVG className="h-[92%] w-auto text-black" />
            </div>
            {/* mixer */}
            <div className="col-span-4 border-b border-black relative flex items-center justify-center bg-[#faf8f2] px-3">
              <MixerSVG className="w-[96%] h-[88%] text-black" />
            </div>
            {/* keyboard */}
            <div className="col-span-2 relative flex items-center justify-center bg-[#faf8f2] px-2 border-r border-black">
              <KeyboardSVG className="w-[96%] h-[78%] text-black" />
            </div>
            {/* monitor */}
            <div className="col-span-1 relative flex items-center justify-center bg-[#f4f3ee] border-r border-black">
              <MonitorSVG className="h-[88%] w-auto text-black" />
            </div>
            {/* guitar */}
            <div className="col-span-1 relative flex items-center justify-center bg-[#faf8f2]">
              <GuitarSVG className="w-[96%] h-auto text-black rotate-[-12deg]" />
            </div>
          </div>
        </Panel>

        {/* ============= SERVICES ============= */}
        <Panel label="SERVICES" className="col-span-4 row-span-1">
          <div className="grid grid-cols-4 grid-rows-2 gap-1.5 h-full">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              const active = serviceIdx === i;
              return (
                <button
                  key={s.code}
                  onClick={() => setServiceIdx(i)}
                  className={`relative border border-black flex flex-col items-start justify-end p-2 transition-colors ${
                    active ? "bg-black text-white" : "bg-[#faf8f2] hover:bg-black hover:text-white"
                  }`}
                >
                  <Icon className="w-7 h-7 mb-auto" strokeWidth={1.5} />
                  <span
                    className="text-left font-bold"
                    style={{ fontSize: 13, lineHeight: 1.1 }}
                  >
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* ============= CLASS ============= */}
        <Panel label="MUSIC PRODUCTION CLASS" className="col-span-4 row-span-1">
          <div className="h-full flex flex-col gap-2 min-h-0">
            <div className="flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.05 }}>
                  12-DAY BEGINNER
                  <br />
                  CLASS
                </div>
                <div style={{ fontSize: 12, opacity: 0.7 }} className="mt-1">
                  For artists &amp; singers — not producers.
                </div>
              </div>
              <div className="text-right shrink-0">
                <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 0.85 }}>
                  12
                </div>
                <div style={{ fontSize: 11, opacity: 0.7 }} className="tracking-wider">
                  DAYS
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 flex-1 min-h-0">
              {CLASS_TOPICS.map((c) => (
                <div
                  key={c.n}
                  className="border border-black px-3 flex items-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 700, lineHeight: 1 }}
                  >
                    {c.t}
                  </span>
                </div>
              ))}
            </div>
            <button className="shrink-0 border border-black bg-black text-white py-2.5 font-bold hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2" style={{ fontSize: 13, letterSpacing: "0.15em" }}>
              <Instagram className="w-4 h-4" />
              DM "CLASS" TO JOIN
            </button>
          </div>
        </Panel>

        {/* ============= CONTACT ============= */}
        <Panel label="CONTACT" className="col-span-7 row-span-1">
          <div className="h-full grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <input
                className="w-full border border-black bg-transparent px-3 py-2 outline-none focus:bg-white"
                style={{ fontSize: 13 }}
                placeholder="Your name"
              />
              <textarea
                className="w-full flex-1 border border-black bg-transparent px-3 py-2 outline-none focus:bg-white resize-none"
                style={{ fontSize: 13 }}
                placeholder="Your message"
              />
            </div>
            <div className="flex flex-col gap-2 justify-between">
              <div>
                <div style={{ fontSize: 12, opacity: 0.6 }}>EMAIL</div>
                <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>
                  hello@101capital.in
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <button className="border border-black bg-black text-white py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-black" style={{ fontSize: 13, letterSpacing: "0.12em" }}>
                  <Send className="w-4 h-4" /> SEND MESSAGE
                </button>
                <button className="border border-black py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-black hover:text-white" style={{ fontSize: 13, letterSpacing: "0.12em" }}>
                  <Instagram className="w-4 h-4" /> DM @101CAPITAL
                </button>
              </div>
            </div>
          </div>
        </Panel>

        {/* ============= LOCATION ============= */}
        <Panel label="STUDIO" className="col-span-5 row-span-1" pad={false}>
          <div className="h-full flex">
            <div className="flex-1 min-h-0 border-r border-black overflow-hidden relative">
              <MiniMap />
            </div>
            <div className="w-[44%] p-4 flex flex-col">
              <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>
                101.STUDIO
              </div>
              <div style={{ fontSize: 12, opacity: 0.65 }} className="mt-1">
                By appointment · 11:00 — 23:00
              </div>
              <button className="mt-auto border border-black bg-black text-white py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-black" style={{ fontSize: 12, letterSpacing: "0.15em" }}>
                <MapPin className="w-4 h-4" /> GET DIRECTIONS
              </button>
            </div>
          </div>
        </Panel>
      </div>

      {/* FOOTER STRIP */}
      <footer className="flex items-center justify-between shrink-0 text-[12px] tracking-[0.15em] font-bold opacity-80 px-1">
        <span>© 2020–2026 101 CAPITAL RECORDS</span>
        <span className="opacity-70">A FULL-SERVICE MUSIC COMPANY</span>
      </footer>
    </div>
  );
}

/* ============================== */
/* MOBILE                         */
/* ============================== */

function MobileLayout(props: any) {
  const {
    tab,
    setTab,
    playing,
    setPlaying,
    track,
    trackIdx,
    setTrackIdx,
    serviceIdx,
    setServiceIdx,
    time,
  } = props;

  return (
    <div className="w-full h-screen flex flex-col p-2.5 gap-2">
      {/* TOP BAR */}
      <header className="border border-black bg-black text-white flex items-center justify-between px-3 py-3 shrink-0">
        <div className="flex items-center gap-2">
          <div className="border border-white px-2 py-0.5 mono font-bold" style={{ fontSize: 12, letterSpacing: "0.2em" }}>
            101
          </div>
          <div
            className="font-bold"
            style={{ fontSize: 18, lineHeight: 1, letterSpacing: "0.04em" }}
          >
            CAPITAL RECORDS
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="font-bold" style={{ fontSize: 11, letterSpacing: "0.2em" }}>ON AIR</span>
        </div>
      </header>

      {/* TAB HEADER */}
      <div className="border border-black bg-[#faf8f2] px-3 py-2.5 shrink-0">
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>
          {tab.toUpperCase()}
        </div>
      </div>

      {/* PANEL */}
      <div className="flex-1 min-h-0 border border-black bg-[#faf8f2] overflow-hidden flex flex-col">
        {tab === "Music" && (
          <MobileMusic
            playing={playing}
            setPlaying={setPlaying}
            track={track}
            trackIdx={trackIdx}
            setTrackIdx={setTrackIdx}
            time={time}
          />
        )}
        {tab === "Services" && (
          <MobileServices serviceIdx={serviceIdx} setServiceIdx={setServiceIdx} />
        )}
        {tab === "Class" && <MobileClass />}
        {tab === "About" && <MobileAbout />}
        {tab === "Contact" && <MobileContact />}
      </div>

      {/* BOTTOM NAV */}
      <nav className="grid grid-cols-5 gap-1 shrink-0">
        {(
          [
            ["Music", Music2],
            ["Services", Wrench],
            ["Class", GraduationCap],
            ["About", Info],
            ["Contact", Mail],
          ] as [NavKey, any][]
        ).map(([n, Icon]) => (
          <button
            key={n}
            onClick={() => setTab(n)}
            className={`border border-black flex flex-col items-center justify-center py-2 gap-1 transition-colors ${
              tab === n ? "bg-black text-white" : "bg-[#faf8f2]"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-bold" style={{ fontSize: 10, letterSpacing: "0.1em" }}>
              {n.toUpperCase()}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function MobileMusic({
  playing,
  setPlaying,
  track,
  trackIdx,
  setTrackIdx,
  time,
}: any) {
  return (
    <div className="flex flex-col h-full p-3 gap-3">
      {/* Large featured cover */}
      <div className="border border-black relative overflow-hidden shrink-0" style={{ aspectRatio: "1 / 1", maxHeight: "44%" }}>
        <CoverPattern p={track.pattern} />
        <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between gap-2">
          <div className="bg-[#faf8f2]/95 border border-black px-2.5 py-1.5 min-w-0">
            <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, lineHeight: 1 }}>
              {track.artist}
            </div>
            <div className="truncate" style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>
              {track.title}
            </div>
          </div>
          <button
            onClick={() => setPlaying(!playing)}
            className="w-12 h-12 bg-black text-white border border-black flex items-center justify-center shrink-0"
          >
            {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 translate-x-[1px]" />}
          </button>
        </div>
      </div>

      {/* Waveform */}
      <div className="relative border border-black bg-[#f4f3ee] h-12 flex items-center gap-[2px] px-2 shrink-0">
        {WAVE.slice(0, 48).map((h, i) => {
          const prog = i / 48 < (time % 1000) / 1000;
          return (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 ${prog ? "bg-black" : "bg-black/25"}`}
            />
          );
        })}
        <div className="absolute bottom-0.5 right-1.5 font-bold bg-[#f4f3ee] px-1" style={{ fontSize: 11 }}>
          {fmtTime(time)} <span className="opacity-50">/ {track.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center border border-black shrink-0">
        <button
          onClick={() => setTrackIdx((trackIdx - 1 + RELEASES.length) % RELEASES.length)}
          className="flex-1 h-10 flex items-center justify-center border-r border-black"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={() => setPlaying(!playing)}
          className="flex-[2] h-10 flex items-center justify-center bg-black text-white border-r border-black"
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 translate-x-[1px]" />}
        </button>
        <button
          onClick={() => setTrackIdx((trackIdx + 1) % RELEASES.length)}
          className="flex-1 h-10 flex items-center justify-center"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Up Next carousel */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="font-bold mb-1.5" style={{ fontSize: 13, letterSpacing: "0.15em" }}>
          UP NEXT
        </div>
        <div className="flex-1 min-h-0 overflow-x-auto flex gap-2">
          {RELEASES.map((r, i) => {
            const active = trackIdx === i;
            return (
              <button
                key={r.id}
                onClick={() => setTrackIdx(i)}
                className={`shrink-0 w-24 border border-black flex flex-col text-left overflow-hidden ${
                  active ? "bg-black text-white" : "bg-[#faf8f2]"
                }`}
              >
                <div className="aspect-square">
                  <CoverPattern p={r.pattern} inverted={active} />
                </div>
                <div className="px-1.5 py-1">
                  <div className="truncate" style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.1 }}>
                    {r.title}
                  </div>
                  <div className="truncate" style={{ fontSize: 10, opacity: 0.7 }}>
                    {r.artist}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MobileServices({ serviceIdx, setServiceIdx }: any) {
  return (
    <div className="flex flex-col h-full p-3 gap-2">
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        {SERVICES.map((sv, i) => {
          const I = sv.icon;
          const active = serviceIdx === i;
          return (
            <button
              key={sv.code}
              onClick={() => setServiceIdx(i)}
              className={`border border-black flex flex-col items-start justify-end p-3 ${
                active ? "bg-black text-white" : "bg-[#faf8f2]"
              }`}
            >
              <I className="w-8 h-8 mb-auto" strokeWidth={1.5} />
              <span className="text-left font-bold" style={{ fontSize: 14, lineHeight: 1.1 }}>
                {sv.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MobileClass() {
  return (
    <div className="flex flex-col h-full p-3 gap-3">
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.05 }}>
            12-DAY BEGINNER
            <br />CLASS
          </div>
          <div style={{ fontSize: 12, opacity: 0.7 }} className="mt-1">
            For artists &amp; singers — not producers.
          </div>
        </div>
        <div className="text-right shrink-0">
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 0.85 }}>12</div>
          <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: "0.15em" }}>DAYS</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        {CLASS_TOPICS.map((c) => (
          <div
            key={c.n}
            className="border border-black px-3 flex items-center"
          >
            <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>
              {c.t}
            </span>
          </div>
        ))}
      </div>
      <button className="border border-black bg-black text-white py-3 font-bold flex items-center justify-center gap-2 shrink-0" style={{ fontSize: 13, letterSpacing: "0.15em" }}>
        <Instagram className="w-4 h-4" /> DM "CLASS" TO JOIN
      </button>
    </div>
  );
}

function MobileAbout() {
  return (
    <div className="flex flex-col h-full p-3 gap-3">
      <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.05 }}>
        ONE LABEL.
        <br />THREE FUNCTIONS.
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.5 }}>
        101 Capital is a record label, recording studio and music education
        platform. We help artists create, release and grow.
      </p>
      <div className="grid grid-cols-3 gap-2">
        {["LABEL", "STUDIO", "SCHOOL"].map((a) => (
          <div key={a} className="border border-black px-2 py-3 text-center">
            <div style={{ fontSize: 14, fontWeight: 700 }}>{a}</div>
          </div>
        ))}
      </div>
      <div className="flex-1 min-h-0 border border-black overflow-hidden">
        <MiniMap />
      </div>
    </div>
  );
}

function MobileContact() {
  return (
    <div className="flex flex-col h-full p-3 gap-2">
      <input
        className="w-full border border-black bg-transparent px-3 py-2.5 outline-none"
        style={{ fontSize: 14 }}
        placeholder="Your name"
      />
      <textarea
        className="w-full flex-1 border border-black bg-transparent px-3 py-2.5 outline-none resize-none"
        style={{ fontSize: 14 }}
        placeholder="Your message"
      />
      <div className="shrink-0" style={{ fontSize: 12, opacity: 0.65 }}>
        hello@101capital.in
      </div>
      <button className="border border-black bg-black text-white py-3 font-bold flex items-center justify-center gap-2 shrink-0" style={{ fontSize: 13, letterSpacing: "0.15em" }}>
        <Send className="w-4 h-4" /> SEND MESSAGE
      </button>
      <button className="border border-black py-3 font-bold flex items-center justify-center gap-2 shrink-0" style={{ fontSize: 13, letterSpacing: "0.15em" }}>
        <Instagram className="w-4 h-4" /> DM @101CAPITAL
      </button>
    </div>
  );
}

/* ============================== */
/* MODAL                          */
/* ============================== */

function ModalView({
  what,
  onClose,
}: {
  what: NavKey;
  onClose: () => void;
}) {
  const content = {
    Music: {
      title: "MUSIC // CATALOG",
      body: "Browse the 101 Capital catalog. Stream on Spotify, YouTube and SoundCloud, or preview directly from the player on the hub.",
    },
    Services: {
      title: "SERVICES // FULL STACK",
      body: "Recording, mixing, mastering, distribution, artist development, publishing, brand jingles and artist portfolio production — all under one roof.",
    },
    Class: {
      title: "CLASS // 12 DAYS",
      body: 'A 12-day beginner-friendly music production class for artists & singers. Learn DAW setup, recording, gain staging, mixing, mastering and distribution. DM "CLASS" to join. Limited seats.',
    },
    About: {
      title: "ABOUT // 101 CAPITAL",
      body: "101 Capital is a comprehensive music company — record label, recording studio and music education platform. We help artists create, release and grow.",
    },
    Contact: {
      title: "CONTACT // TRANSMIT",
      body: "Use the contact panel on the hub, or DM @101CAPITAL on Instagram. We respond within 48h.",
    },
  }[what];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg border border-black bg-[#eeece4] relative"
      >
        <span className="absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-l border-t border-black" />
        <span className="absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-r border-t border-black" />
        <span className="absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-l border-b border-black" />
        <span className="absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-r border-b border-black" />
        <div className="border-b border-black bg-black text-white flex items-center justify-between px-3 py-2">
          <span className="mono text-[10px] tracking-[0.3em]">
            {content.title}
          </span>
          <button onClick={onClose} className="hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">
          <p style={{ fontSize: 14, lineHeight: 1.5 }}>{content.body}</p>
          <button
            onClick={onClose}
            className="mt-4 border border-black bg-black text-white px-4 py-2 mono text-[10px] tracking-[0.3em] hover:bg-white hover:text-black"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================== */
/* UTILS                          */
/* ============================== */

function fmtTime(t: number) {
  const totalSec = Math.floor(t / 12);
  const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}
