"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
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

/* Brand icons removed from lucide-react v1.x — inline SVG replacements */
function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Youtube({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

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
  image: string;
};

const RELEASES: Release[] = [
  { id: "001", title: "NIGHT SHIFT", artist: "K.RAW", year: "2025", duration: "03:42", plays: "284K", image: "/album_night_shift.png" },
  { id: "002", title: "808 GOSPEL", artist: "MONO SAINT", year: "2025", duration: "04:11", plays: "192K", image: "/album_gospel_808.png" },
  { id: "003", title: "STATIC LOVE", artist: "VHS BOY", year: "2025", duration: "02:58", plays: "521K", image: "/album_static_love.png" },
  { id: "004", title: "RAW SIGNAL", artist: "LOWFI", year: "2024", duration: "03:24", plays: "108K", image: "/album_raw_signal.png" },
  { id: "005", title: "DOPAMINE", artist: "ALTA", year: "2024", duration: "03:55", plays: "342K", image: "/album_dopamine.png" },
  { id: "006", title: "BLACK MARKET", artist: "RIDDM", year: "2024", duration: "04:33", plays: "76K", image: "/album_black_market.png" },
  { id: "007", title: "CONCRETE LUNG", artist: "K.RAW", year: "2024", duration: "03:09", plays: "215K", image: "/album_concrete_lung.png" },
  { id: "008", title: "OFFLINE", artist: "ALTA", year: "2023", duration: "02:47", plays: "412K", image: "/album_offline.png" },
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
    <svg viewBox="0 0 100 180" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Shockmount outer ring */}
      <circle cx="50" cy="70" r="38" strokeWidth="2.5" />
      <circle cx="50" cy="70" r="35" strokeDasharray="3 3" opacity="0.6" />

      {/* Elastic bands */}
      <line x1="23" y1="43" x2="38" y2="58" strokeWidth="1" />
      <line x1="77" y1="43" x2="62" y2="58" strokeWidth="1" />
      <line x1="23" y1="97" x2="38" y2="82" strokeWidth="1" />
      <line x1="77" y1="97" x2="62" y2="82" strokeWidth="1" />
      <line x1="12" y1="70" x2="32" y2="70" strokeWidth="1" />
      <line x1="88" y1="70" x2="68" y2="70" strokeWidth="1" />

      {/* Shockmount inner clamp */}
      <rect x="32" y="52" width="36" height="36" rx="2" fill="#f4f3ee" strokeWidth="2" />
      <line x1="32" y1="64" x2="68" y2="64" />
      <line x1="32" y1="76" x2="68" y2="76" />

      {/* Microphone body behind shockmount */}
      {/* Head grille */}
      <path d="M35 25 C35 15, 65 15, 65 25 L65 55 L35 55 Z" fill="#f4f3ee" strokeWidth="2" />
      {/* Grille mesh patterns */}
      <g opacity="0.4" strokeWidth="0.8">
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 20 + i * 4;
          return <line key={`h-${i}`} x1="36" y1={y} x2="64" y2={y} />;
        })}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 38 + i * 4;
          return <line key={`v-${i}`} x1={x} y1="18" x2={x} y2="55" />;
        })}
      </g>
      {/* Center strip of grille */}
      <line x1="50" y1="16" x2="50" y2="55" strokeWidth="2.5" />
      <line x1="35" y1="45" x2="65" y2="45" strokeWidth="2" />

      {/* Mic Lower Body */}
      <path d="M35 55 L38 115 C38 120, 62 120, 62 115 L65 55 Z" fill="#f4f3ee" strokeWidth="2" />
      {/* Brand band */}
      <rect x="37.5" y="62" width="25" height="10" fill="currentColor" />
      {/* Brand logo placeholder in white */}
      <polygon points="50,64 47,70 53,70" fill="#f4f3ee" stroke="none" />

      {/* Pattern Switches */}
      <rect x="46" y="80" width="8" height="12" rx="1" strokeWidth="1" />
      <line x1="50" y1="82" x2="50" y2="90" strokeWidth="2" />

      {/* XLR connection base */}
      <path d="M44 118 L44 135 L56 135 L56 118 Z" fill="currentColor" />
      <line x1="50" y1="120" x2="50" y2="135" stroke="#f4f3ee" strokeWidth="1" />

      {/* Stand connector / Yoke */}
      <path d="M50 135 L50 155" strokeWidth="3" />
      <circle cx="50" cy="155" r="5" fill="currentColor" />
      <path d="M42 155 L20 155 L20 170" strokeWidth="2" />
      <path d="M58 155 L80 155 L80 170" strokeWidth="2" />
    </svg>
  );
}

function MixerSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Outer Case / Wood Side Panels */}
      <rect x="1" y="1" width="238" height="108" rx="4" fill="#faf8f2" strokeWidth="2.5" />
      <rect x="6" y="4" width="228" height="102" fill="#faf8f2" strokeWidth="1.5" />

      {/* Channels dividing lines */}
      {[28, 50, 72, 94, 116, 138, 160, 182, 204].map((x) => (
        <line key={x} x1={x} y1="4" x2={x} y2="106" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
      ))}

      {/* Channel strips details (8 channels) */}
      {[17, 39, 61, 83, 105, 127, 149, 171].map((x, idx) => {
        const faderPos = 65 + (idx * 7) % 25;
        return (
          <g key={x}>
            {/* Gain Knob */}
            <circle cx={x} cy="14" r="3" strokeWidth="1.5" />
            <line x1={x} y1="14" x2={x + 2} y2="12" strokeWidth="1" />

            {/* EQ High, Mid, Low Knobs */}
            <circle cx={x} cy="24" r="2.5" />
            <line x1={x} y1="24" x2={x - 1.5} y2="22" strokeWidth="0.8" />
            <circle cx={x} cy="32" r="2.5" />
            <line x1={x} y1="32" x2={x + 1.5} y2="30" strokeWidth="0.8" />
            <circle cx={x} cy="40" r="2.5" />
            <line x1={x} y1="40" x2={x} y2="37" strokeWidth="0.8" />

            {/* Aux / Pan Knob */}
            <circle cx={x} cy="50" r="2.2" />
            <line x1={x} y1="50" x2={x - 1.5} y2="48.5" strokeWidth="0.8" />

            {/* Mute and Solo Buttons */}
            <rect x={x - 3} y="58" width="2.5" height="2.5" fill="currentColor" stroke="none" />
            <rect x={x + 0.5} y="58" width="2.5" height="2.5" rx="0.5" />

            {/* Fader Track */}
            <line x1={x} y1="68" x2={x} y2="98" strokeWidth="1.5" />
            {/* Fader scale ticks */}
            <line x1={x - 3} y1="68" x2={x + 3} y2="68" strokeWidth="0.8" />
            <line x1={x - 2} y1="75.5" x2={x + 2} y2="75.5" strokeWidth="0.8" />
            <line x1={x - 3} y1="83" x2={x + 3} y2="83" strokeWidth="0.8" />
            <line x1={x - 2} y1="90.5" x2={x + 2} y2="90.5" strokeWidth="0.8" />
            <line x1={x - 3} y1="98" x2={x + 3} y2="98" strokeWidth="0.8" />

            {/* Fader Handle */}
            <rect x={x - 5} y={faderPos} width="10" height="5" rx="1" fill="currentColor" />
            <line x1={x - 5} y1={faderPos + 2.5} x2={x + 5} y2={faderPos + 2.5} stroke="#faf8f2" strokeWidth="0.8" />
          </g>
        );
      })}

      {/* Master Section */}
      <g>
        {/* VU Meters */}
        <rect x="195" y="10" width="6" height="32" rx="1" />
        <rect x="205" y="10" width="6" height="32" rx="1" />

        {/* VU Meter LEDs */}
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <rect x="196" y={12 + i * 5} width="4" height="3" fill="currentColor" opacity={i > 1 ? 0.9 : 0.2} stroke="none" />
            <rect x="206" y={12 + i * 5} width="4" height="3" fill="currentColor" opacity={i > 1 ? 0.9 : 0.2} stroke="none" />
          </g>
        ))}

        {/* Master Knobs */}
        <circle cx="218" cy="18" r="4" strokeWidth="1.5" />
        <line x1="218" y1="18" x2="221" y2="15" strokeWidth="1.2" />

        <circle cx="218" cy="32" r="4" strokeWidth="1.5" />
        <line x1="218" y1="32" x2="215" y2="29" strokeWidth="1.2" />

        {/* Master Fader Tracks */}
        <line x1="198" y1="52" x2="198" y2="98" strokeWidth="2" />
        <line x1="208" y1="52" x2="208" y2="98" strokeWidth="2" />

        {/* Master Fader Handles */}
        <rect x="193" y="78" width="10" height="6" rx="1" fill="currentColor" />
        <rect x="203" y="82" width="10" height="6" rx="1" fill="currentColor" />
      </g>
    </svg>
  );
}

function KeyboardSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 90" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Chassis and Wood Cheeks */}
      <rect x="1" y="1" width="238" height="88" rx="2" fill="currentColor" />
      {/* Front Faceplate panel */}
      <rect x="6" y="4" width="228" height="82" fill="#faf8f2" strokeWidth="1.5" />

      {/* Side wooden panels texture */}
      <line x1="3" y1="6" x2="3" y2="84" stroke="#faf8f2" strokeWidth="1.5" />
      <line x1="237" y1="6" x2="237" y2="84" stroke="#faf8f2" strokeWidth="1.5" />

      {/* CONTROL PANEL (Top half) */}
      <g>
        {/* Pitch & Mod Wheels */}
        <rect x="12" y="10" width="6" height="15" rx="1" fill="currentColor" />
        <line x1="12" y1="17.5" x2="18" y2="17.5" stroke="#faf8f2" strokeWidth="0.8" />
        <rect x="22" y="10" width="6" height="15" rx="1" fill="currentColor" />
        <line x1="22" y1="15" x2="28" y2="15" stroke="#faf8f2" strokeWidth="0.8" />

        {/* Parameter Knobs */}
        <circle cx="38" cy="17" r="3.5" strokeWidth="1.5" />
        <line x1="38" y1="17" x2="38" y2="13.5" strokeWidth="1.2" />

        <circle cx="48" cy="17" r="3.5" strokeWidth="1.5" />
        <line x1="48" y1="17" x2="51" y2="19.5" strokeWidth="1.2" />

        {/* Small LCD Screen */}
        <rect x="60" y="10" width="45" height="15" rx="1" fill="currentColor" />
        {/* Waveform graphic inside screen */}
        <path d="M 64 17.5 L 70 14 L 75 21 L 80 12 L 85 20 L 90 16 L 96 19 L 101 17.5" stroke="#faf8f2" strokeWidth="1" strokeLinejoin="miter" />

        {/* Sliders */}
        {[115, 125, 135, 145].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="9" x2={x} y2="25" strokeWidth="1.2" />
            <rect x={x - 3} y={11 + (i * 3) % 10} width="6" height="3" rx="0.5" fill="currentColor" />
          </g>
        ))}

        {/* LFO / Filter Control Knobs */}
        {[162, 174, 186, 198, 210, 222].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="17" r="3" />
            <line x1={x} y1="17" x2={x + (i % 2 === 0 ? 2 : -2)} y2={17 + (i % 3 === 0 ? -2 : 2)} strokeWidth="0.8" />
          </g>
        ))}
      </g>

      {/* KEYBOARD (Bottom half) */}
      <g>
        {/* White Keys base */}
        <rect x="12" y="32" width="216" height="50" fill="#faf8f2" strokeWidth="1.5" />

        {/* Key dividers */}
        {Array.from({ length: 27 }).map((_, i) => {
          const x = 12 + (i + 1) * (216 / 28);
          return <line key={i} x1={x} y1="32" x2={x} y2="82" strokeWidth="1" />;
        })}

        {/* Key Back Shadows */}
        <line x1="12" y1="32" x2="228" y2="32" strokeWidth="2" />

        {/* Black Keys */}
        {[
          0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15, 17, 18, 19, 21, 22, 24, 25, 26
        ].map((i) => {
          const x = 12 + (i + 1) * (216 / 28) - 2.5;
          return (
            <rect key={i} x={x} y="32" width="5" height="30" rx="0.5" fill="currentColor" stroke="none" />
          );
        })}
      </g>
    </svg>
  );
}

function MonitorSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 150" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Speaker Cabinet */}
      <rect x="1.5" y="1.5" width="97" height="147" rx="4" fill="#f4f3ee" strokeWidth="2.5" />
      <rect x="6" y="6" width="88" height="138" rx="2" fill="#f4f3ee" strokeWidth="1.5" />

      {/* Corner mounting screws */}
      {[
        { x: 9, y: 9 },
        { x: 91, y: 9 },
        { x: 9, y: 141 },
        { x: 91, y: 141 }
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="1.5" fill="currentColor" stroke="none" />
      ))}

      {/* Tweeter Waveguide & Dome */}
      <circle cx="50" cy="42" r="24" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="50" cy="42" r="20" strokeWidth="1.2" />
      <circle cx="50" cy="42" r="14" fill="currentColor" opacity="0.1" />
      <circle cx="50" cy="42" r="8" strokeWidth="1.5" />
      <circle cx="50" cy="42" r="4" fill="currentColor" />

      {/* Woofer */}
      <circle cx="50" cy="95" r="34" strokeWidth="1.5" />
      {/* Woofer rubber surround */}
      <circle cx="50" cy="95" r="30" strokeWidth="2.5" />
      <circle cx="50" cy="95" r="26" strokeWidth="1" strokeDasharray="4 2" />

      {/* Cone texture ribs */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 50 + 12 * Math.cos(angle);
        const y1 = 95 + 12 * Math.sin(angle);
        const x2 = 50 + 26 * Math.cos(angle);
        const y2 = 95 + 26 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.8" opacity="0.4" />;
      })}

      {/* Woofer dust cap */}
      <circle cx="50" cy="95" r="10" strokeWidth="1.8" fill="#f4f3ee" />
      <circle cx="50" cy="95" r="6" fill="currentColor" />

      {/* Bass Reflex Port */}
      <rect x="22" y="132" width="56" height="7" rx="1.5" fill="currentColor" />
      <line x1="26" y1="135.5" x2="74" y2="135.5" stroke="#f4f3ee" strokeWidth="1" opacity="0.5" />

      {/* Power Indicator LED */}
      <circle cx="14" cy="135.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function GuitarSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* GUITAR BODY (Right side) */}
      <g>
        {/* Main Body Silhouette */}
        <path
          d="M 120 46 C 112 40, 114 26, 122 24 C 128 22, 134 34, 134 40 C 134 26, 148 14, 172 14 C 188 14, 192 26, 198 26 C 206 26, 214 14, 226 14 C 234 14, 236 30, 236 50 C 236 70, 234 86, 224 86 C 212 86, 204 74, 196 74 C 184 74, 172 86, 158 86 C 146 86, 136 78, 136 70 C 136 62, 126 58, 120 54 Z"
          fill="#faf8f2"
          strokeWidth="2"
        />

        {/* Pickguard outline */}
        <path
          d="M 124 45 C 122 36, 124 28, 130 28 C 134 28, 142 32, 150 32 C 165 32, 180 36, 186 46 C 192 56, 184 74, 172 78 C 160 82, 145 74, 140 68 C 135 62, 130 55, 124 53 Z"
          fill="#faf8f2"
          strokeWidth="1.2"
        />

        {/* Neck Pickup */}
        <rect x="146" y="38" width="4" height="24" rx="1" fill="#faf8f2" stroke="currentColor" strokeWidth="1.2" />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx="148" cy={40 + i * 4} r="0.6" fill="currentColor" stroke="none" />
        ))}

        {/* Middle Pickup */}
        <rect x="158" y="38" width="4" height="24" rx="1" fill="#faf8f2" stroke="currentColor" strokeWidth="1.2" />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx="160" cy={40 + i * 4} r="0.6" fill="currentColor" stroke="none" />
        ))}

        {/* Slanted Bridge Pickup */}
        <g transform="rotate(12 170 50)">
          <rect x="168" y="38" width="4" height="24" rx="1" fill="#faf8f2" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx="170" cy={40 + i * 4} r="0.6" fill="currentColor" stroke="none" />
          ))}
        </g>

        {/* Tremolo Bridge */}
        <rect x="180" y="39" width="10" height="22" rx="0.5" fill="currentColor" stroke="none" />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x="181" y={41 + i * 3.4} width="5" height="1.8" fill="#faf8f2" stroke="none" />
        ))}

        {/* Whammy Bar */}
        <path d="M 184 50 L 188 54 L 174 76 L 158 78" stroke="currentColor" strokeWidth="1.5" fill="none" />

        {/* Control Knobs (Volume, Tone, Tone) */}
        <circle cx="178" cy="68" r="3.5" fill="#faf8f2" stroke="currentColor" strokeWidth="1" />
        <circle cx="178" cy="68" r="1.2" fill="currentColor" stroke="none" />

        <circle cx="186" cy="74" r="3.5" fill="#faf8f2" stroke="currentColor" strokeWidth="1" />
        <circle cx="186" cy="74" r="1.2" fill="currentColor" stroke="none" />

        <circle cx="194" cy="80" r="3.5" fill="#faf8f2" stroke="currentColor" strokeWidth="1" />
        <circle cx="194" cy="80" r="1.2" fill="currentColor" stroke="none" />

        {/* Pickup Selector Switch */}
        <line x1="170" y1="64" x2="178" y2="58" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="173" cy="62" r="1.5" fill="currentColor" stroke="none" />

        {/* Football Output Jack Plate */}
        <path d="M 210 68 C 214 70, 218 76, 214 80 C 210 84, 206 82, 204 78 Z" fill="#faf8f2" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="209" cy="74" rx="1.5" ry="2.5" fill="currentColor" stroke="none" transform="rotate(-30 209 74)" />
      </g>

      {/* GUITAR NECK */}
      <g>
        <path d="M 24 46 L 120 46 L 120 54 L 24 54 Z" fill="#faf8f2" stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 21 }).map((_, i) => {
          const x = 24 + i * 4.5;
          return <line key={i} x1={x} y1="46" x2={x} y2="54" stroke="currentColor" strokeWidth="0.8" />;
        })}
        {[3, 5, 7, 9, 15, 17, 19, 21].map((fret) => (
          <circle key={fret} cx={24 + fret * 4.5 - 2.25} cy="50" r="0.9" fill="currentColor" stroke="none" />
        ))}
        <circle cx={24 + 12 * 4.5 - 2.25} cy="48.5" r="0.7" fill="currentColor" stroke="none" />
        <circle cx={24 + 12 * 4.5 - 2.25} cy="51.5" r="0.7" fill="currentColor" stroke="none" />
      </g>

      {/* HEADSTOCK (Fender 6-in-line style) */}
      <g>
        <path
          d="M 24 46 C 20 42, 16 40, 10 40 C 4 40, 2 44, 2 50 C 2 54, 6 56, 12 52 C 16 50, 20 54, 24 54 Z"
          fill="#faf8f2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line x1="24" y1="46" x2="24" y2="54" stroke="currentColor" strokeWidth="2.5" />

        {/* 6 Tuners along the top */}
        {[21, 18, 15, 12, 9, 6].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="38" r="0.7" fill="currentColor" stroke="none" />
            <line x1={x} y1="37" x2={x} y2="34" stroke="currentColor" strokeWidth="0.8" />
            <circle cx={x} cy="33.5" r="1.0" fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>

      {/* GUITAR STRINGS */}
      <g opacity="0.7" stroke="currentColor" strokeWidth="0.5">
        <line x1="21" y1="47.0" x2="182" y2="47.0" />
        <line x1="18" y1="48.2" x2="182" y2="48.2" />
        <line x1="15" y1="49.4" x2="182" y2="49.4" />
        <line x1="12" y1="50.6" x2="182" y2="50.6" />
        <line x1="9" y1="51.8" x2="182" y2="51.8" />
        <line x1="6" y1="53.0" x2="182" y2="53.0" />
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
          <span className="font-mono text-[14px] tracking-[0.25em] font-bold">{label}</span>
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

export default function Home() {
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
      className="w-full min-h-screen bg-[#eeece4] text-black overflow-y-auto lg:h-screen lg:overflow-hidden select-none"
      style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif" }}
    >
      <style>{`
        .mono { font-family: var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace; }
        .hatch {
          background-image: repeating-linear-gradient(45deg, #111 0 1px, transparent 1px 6px);
        }
        .clip-tr {
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
        }
        .clip-tl {
          clip-path: polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px);
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee-scroll 18s linear infinite;
        }
        @keyframes marquee-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in {
          animation: fadeIn 0.22s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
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
      <header className="border border-black bg-black text-white px-5 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="border border-white px-2 py-0.5 mono text-[12px] tracking-[0.25em] font-bold">
              101
            </div>
            <div
              className="font-bold tracking-[0.03em]"
              style={{ fontSize: "24px", lineHeight: 1 }}
            >
              CAPITAL RECORDS
            </div>
          </div>
          <h1
            className="tracking-[0.05em] font-bold text-white/80"
            style={{ fontSize: "14px", lineHeight: 1 }}
          >
            FROM STUDIO <span className="opacity-40">→</span> TO BUSINESS.
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right text-white/70 hidden md:block" style={{ fontSize: 15, lineHeight: 1.4 }}>
            A full-service music company helping artists
            <br />
            <span className="text-white font-bold">create · release · grow.</span>
          </div>
          <div className="border border-white bg-white text-black px-3.5 py-1.5 flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 bg-black animate-pulse rounded-full" />
            <div className="font-bold tracking-[0.2em] text-[15px]">ON AIR</div>
          </div>
        </div>
      </header>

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
              <div className="w-[92px] h-[92px] border border-black shrink-0 relative overflow-hidden bg-white">
                <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="text-[14px] tracking-[0.2em] opacity-70 font-bold">
                  NOW PLAYING
                </div>
                <div
                  className="truncate"
                  style={{ fontSize: "30px", fontWeight: 700, lineHeight: 1.05 }}
                >
                  {track.title}
                </div>
                <div className="text-[17px] tracking-[0.05em] font-bold mt-0.5">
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
              <div className="absolute bottom-1.5 right-2 text-[15px] tracking-[0.1em] font-bold bg-[#f4f3ee] px-1.5">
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
                  className="text-[15px] tracking-[0.05em] font-bold px-3 h-10 border border-black flex items-center gap-1.5 hover:bg-black hover:text-white"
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
            <div className="relative h-full aspect-square border-r border-black shrink-0 bg-white">
              <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
                <div className="bg-[#faf8f2]/95 border border-black px-2.5 py-1.5">
                  <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1, opacity: 0.7 }}>
                    {track.artist}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>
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
                      <div className="w-10 h-10 border border-black shrink-0 relative overflow-hidden bg-white">
                        <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className="truncate"
                          style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.1 }}
                        >
                          {r.title}
                        </div>
                        <div className="truncate" style={{ fontSize: 13, opacity: 0.65 }}>
                          {r.artist}
                        </div>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.6 }} className="shrink-0">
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
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.05 }}>
              ONE LABEL.
              <br />
              THREE FUNCTIONS.
            </div>
            <p className="mt-3" style={{ fontSize: 15, lineHeight: 1.5 }}>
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
                  <span style={{ fontSize: 16, fontWeight: 700 }} className="tracking-wider">
                    {a}
                  </span>
                  <span style={{ fontSize: 14, opacity: 0.65 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        {/* ============= STUDIO HARDWARE ============= */}
        <Panel label="STUDIO" className="col-span-4 row-span-1" pad={false}>
          <div className="h-full grid grid-cols-6 grid-rows-2">
            {/* big mic */}
            <div className="group col-span-2 row-span-2 border-r border-black relative flex items-center justify-center bg-[#f4f3ee] overflow-hidden cursor-pointer">
              <img src="/mic.png" alt="Condenser Microphone" className="h-[90%] w-auto object-contain transition-all duration-500 group-hover:scale-105" />
              <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase bg-white/90 border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_#000]">
                Condenser Microphone
              </span>
            </div>
            {/* mixer */}
            <div className="group col-span-4 border-b border-black relative flex items-center justify-center bg-[#faf8f2] px-3 overflow-hidden cursor-pointer">
              <MixerSVG className="w-[96%] h-[90%] transition-all duration-500 group-hover:scale-105 text-black" />
              <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase bg-white/90 border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_#000]">
                Mixing Console
              </span>
            </div>
            {/* keyboard */}
            <div className="group col-span-2 relative flex items-center justify-center bg-[#faf8f2] px-2 border-r border-black overflow-hidden cursor-pointer">
              <KeyboardSVG className="w-[96%] h-[85%] transition-all duration-500 group-hover:scale-105 text-black" />
              <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase bg-white/90 border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_#000]">
                MIDI Controller
              </span>
            </div>
            {/* monitor */}
            <div className="group col-span-1 relative flex items-center justify-center bg-[#f4f3ee] border-r border-black overflow-hidden cursor-pointer">
              <MonitorSVG className="h-[90%] w-auto transition-all duration-500 group-hover:scale-105 text-black" />
              <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase bg-white/90 border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_#000] whitespace-nowrap">
                Studio Monitor
              </span>
            </div>
            {/* guitar */}
            <div className="group col-span-1 relative flex items-center justify-center bg-[#faf8f2] overflow-hidden cursor-pointer">
              <img src="/guitar.png" alt="Electric Guitar" className="w-[96%] h-auto object-contain transition-all duration-500 group-hover:scale-105 group-hover:rotate-[-6deg] rotate-[-12deg]" />
              <span className="absolute bottom-2 left-2 text-[9px] font-bold tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase bg-white/90 border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_#000] whitespace-nowrap">
                Electric Guitar
              </span>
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
                  className={`relative border border-black flex flex-col items-start justify-end p-2 transition-colors ${active ? "bg-black text-white" : "bg-[#faf8f2] hover:bg-black hover:text-white"
                    }`}
                >
                  <Icon className="w-7 h-7 mb-auto" strokeWidth={1.5} />
                  <span
                    className="text-left font-bold"
                    style={{ fontSize: 15, lineHeight: 1.1 }}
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
                <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.05 }}>
                  12-DAY BEGINNER
                  <br />
                  CLASS
                </div>
                <div style={{ fontSize: 14, opacity: 0.7 }} className="mt-1">
                  For artists &amp; singers — not producers.
                </div>
              </div>
              <div className="text-right shrink-0">
                <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 0.85 }}>
                  12
                </div>
                <div style={{ fontSize: 13, opacity: 0.7 }} className="tracking-wider">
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
                    style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}
                  >
                    {c.t}
                  </span>
                </div>
              ))}
            </div>
            <button className="shrink-0 border border-black bg-black text-white py-2.5 font-bold hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2" style={{ fontSize: 15, letterSpacing: "0.15em" }}>
              <Instagram className="w-4 h-4" />
              DM &quot;CLASS&quot; TO JOIN
            </button>
          </div>
        </Panel>

        {/* ============= CONTACT ============= */}
        <Panel label="CONTACT" className="col-span-7 row-span-1">
          <div className="h-full grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <input
                className="w-full border border-black bg-transparent px-3 py-2 outline-none focus:bg-white"
                style={{ fontSize: 15 }}
                placeholder="Your name"
              />
              <textarea
                className="w-full flex-1 border border-black bg-transparent px-3 py-2 outline-none focus:bg-white resize-none"
                style={{ fontSize: 15 }}
                placeholder="Your message"
              />
            </div>
            <div className="flex flex-col gap-2 justify-between">
              <div>
                <div style={{ fontSize: 14, opacity: 0.6 }}>EMAIL</div>
                <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>
                  hello@101capital.com.np
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <button className="border border-black bg-black text-white py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-black" style={{ fontSize: 15, letterSpacing: "0.12em" }}>
                  <Send className="w-4 h-4" /> SEND MESSAGE
                </button>
                <button className="border border-black py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-black hover:text-white" style={{ fontSize: 15, letterSpacing: "0.12em" }}>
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
              <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1 }}>
                101.STUDIO
              </div>
              <div style={{ fontSize: 14, opacity: 0.65 }} className="mt-1">
                By appointment · 11:00 — 23:00
              </div>
              <a 
                href="https://maps.app.goo.gl/unUAD9NZxsQxgCdR7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto border border-black bg-black text-white py-2.5 font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-black text-center" 
                style={{ fontSize: 14, letterSpacing: "0.15em" }}
              >
                <MapPin className="w-4 h-4" /> GET DIRECTIONS
              </a>
            </div>
          </div>
        </Panel>
      </div>

      {/* FOOTER STRIP */}
      <footer className="flex items-center justify-between shrink-0 text-[14px] tracking-[0.15em] font-bold opacity-80 px-1">
        <span>© 2020–2026 101 CAPITAL RECORDS</span>
        <span className="opacity-70">A FULL-SERVICE MUSIC COMPANY</span>
      </footer>
    </div>
  );
}

/* ============================== */
/* MOBILE                         */
/* ============================== */

function HorizontalRunner({ label }: { label?: string }) {
  return (
    <div className="h-[10px] bg-black w-full relative shrink-0 my-2 flex items-center justify-center">
      {label && (
        <span className="bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest border border-black absolute -top-2 font-mono">
          {label}
        </span>
      )}
    </div>
  );
}

function VerticalRunner() {
  return <div className="w-[10px] bg-black shrink-0 relative" />;
}

function SprueNode({ t, b, l, r }: { t?: boolean; b?: boolean; l?: boolean; r?: boolean }) {
  return (
    <>
      {t && <div className="absolute -top-[12px] left-1/2 -translate-x-1/2 w-[10px] h-[12px] bg-black pointer-events-none" />}
      {b && <div className="absolute -bottom-[12px] left-1/2 -translate-x-1/2 w-[10px] h-[12px] bg-black pointer-events-none" />}
      {l && <div className="absolute -left-[12px] top-1/2 -translate-y-1/2 w-[12px] h-[10px] bg-black pointer-events-none" />}
      {r && <div className="absolute -right-[12px] top-1/2 -translate-y-1/2 w-[12px] h-[10px] bg-black pointer-events-none" />}
    </>
  );
}

function ChamferedCard({
  chamfer,
  children,
  className = "",
}: {
  chamfer: "top-right" | "top-left";
  children: React.ReactNode;
  className?: string;
}) {
  const clipClass = chamfer === "top-right" ? "clip-tr" : "clip-tl";
  return (
    <div className={`bg-black relative p-[2px] ${clipClass} ${className}`}>
      <div className={`bg-[#faf8f2] w-full h-full p-2.5 ${clipClass} flex flex-col justify-between`}>
        {children}
      </div>
    </div>
  );
}

function MobileLayout(props: any) {
  const {
    playing,
    setPlaying,
    track,
    trackIdx,
    setTrackIdx,
    time,
  } = props;

  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [releasesOpen, setReleasesOpen] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [selectedInstrument, setSelectedInstrument] = useState<"mic" | "guitar" | "keyboard" | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#eeece4] text-black py-4 px-2.5 overflow-y-auto flex flex-col items-center justify-start">
      {/* Outer frame of the model kit sprue */}
      <div className="w-full max-w-[440px] bg-white border-[10px] border-black rounded-[32px] p-2.5 flex flex-col relative shadow-[6px_6px_0px_#000] select-none font-mono my-auto min-h-[calc(100vh-32px)] justify-between">
        
        {/* TOP BAR */}
        <div className="flex items-center justify-between border-b-2 border-dashed border-black pb-2 mb-2 shrink-0">
          <div className="flex flex-col items-start gap-1">
            <Barcode small />
            <span className="text-[9px] tracking-[0.1em] font-mono font-bold">0 11762 TECHNO</span>
          </div>
          
          <div className="border-[3px] border-black px-2.5 py-0.5 font-mono font-black text-[18px] tracking-[0.15em] bg-white">
            101 CAPITAL
          </div>
        </div>

        {/* SUBTITLE */}
        <div className="w-full text-center py-1.5 border-b-[5px] border-black mb-2 shrink-0">
          <span className="font-mono text-[14px] font-bold tracking-[0.15em]">
            VER. 1.0.1
          </span>
        </div>

        {/* ROW 1: Releases & Player Button Cards */}
        <div className="flex w-full min-h-0 bg-white">
          {/* Left Column: Releases */}
          <div className="w-[58%] relative p-2 bg-white flex flex-col justify-center">
            <ChamferedCard chamfer="top-right" className="relative w-full h-14 cursor-pointer shrink-0">
              <div 
                onClick={() => setReleasesOpen(true)} 
                className="absolute inset-0 z-10" 
              />
              <SprueNode t b l />
              
              {/* Header bar */}
              <div className="bg-black text-white text-[11px] font-bold tracking-widest py-1 px-2.5 -mx-2.5 -my-2.5 font-mono uppercase clip-tr flex items-center justify-between h-full flex-1">
                <span>RELEASES</span>
                <span className="text-[9px] opacity-70">OPEN ↗</span>
              </div>
            </ChamferedCard>
          </div>
          
          {/* Vertical Runner */}
          <VerticalRunner />
          
          {/* Right Column: Player */}
          <div className="w-[42%] relative p-2 bg-white flex flex-col justify-center">
            <ChamferedCard chamfer="top-left" className="relative w-full h-14 cursor-pointer shrink-0">
              <div 
                onClick={() => setPlayerOpen(true)} 
                className="absolute inset-0 z-10" 
              />
              <SprueNode t b r />
              
              {/* Header bar */}
              <div className="bg-black text-white text-[11px] font-bold tracking-widest py-1 px-2.5 -mx-2.5 -my-2.5 font-mono uppercase clip-tl flex items-center justify-between h-full flex-1">
                <span>PLAYER</span>
                <span className="text-[9px] opacity-70">{playing ? "ON ♫" : "OPEN ↗"}</span>
              </div>
            </ChamferedCard>
          </div>
        </div>

        {/* Divider Runner */}
        <div className="h-[10px] bg-black w-full relative shrink-0 my-1 flex items-center justify-center">
          <div className="absolute left-[44%] -translate-x-1/2 w-[10px] h-[10px] bg-black" />
        </div>

        {/* ROW 2: About Us & Social Links */}
        <div className="flex w-full min-h-0 bg-white">
          {/* Left Column: About Us */}
          <div className="w-[44%] relative p-2 bg-white flex flex-col justify-center">
            <ChamferedCard chamfer="top-right" className="relative w-full h-14 cursor-pointer shrink-0">
              <div 
                onClick={() => setAboutExpanded(true)} 
                className="absolute inset-0 z-10" 
              />
              <SprueNode t b l />
              
              {/* Header bar */}
              <div className="bg-black text-white text-[11px] font-bold tracking-widest py-1 px-2.5 -mx-2.5 -my-2.5 font-mono uppercase clip-tr flex items-center justify-between h-full flex-1">
                <span>ABOUT US</span>
                <span className="text-[9px] opacity-70">INFO ↗</span>
              </div>
            </ChamferedCard>
          </div>
          
          {/* Vertical Runner */}
          <VerticalRunner />
          
          {/* Right Column: Social Links */}
          <div className="w-[56%] relative p-2 bg-white flex flex-col justify-center">
            <div className="relative border-2 border-black rounded-lg p-1.5 bg-[#faf8f2] w-full h-14 shrink-0 flex items-center justify-center">
              <SprueNode t b r />
              
              {/* Icons */}
              <div className="flex items-center justify-around w-full py-1 bg-white border border-black px-2">
                {[
                  { i: Youtube, l: "https://youtube.com" },
                  { i: Music2, l: "https://spotify.com" },
                  { i: Radio, l: "https://soundcloud.com" },
                ].map((soc, idx) => {
                  const Icon = soc.i;
                  return (
                    <a
                      key={idx}
                      href={soc.l}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 border border-black hover:bg-black hover:text-white transition-colors bg-[#faf8f2]"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Divider Runner */}
        <HorizontalRunner />

        {/* ROW 3: Instruments (Full Width, Horizontal, Clickable Triggers) */}
        <div className="w-full relative p-2 bg-white flex flex-col justify-center">
          <div 
            className="relative border-2 border-black rounded-lg p-2 bg-white flex items-center justify-around h-20 overflow-hidden shrink-0"
          >
            <SprueNode t b l r />
            
            {/* Internal sprue line details */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-black/10 pointer-events-none" />
            <div className="absolute inset-y-0 left-1/3 w-[2px] bg-black/10 pointer-events-none" />
            <div className="absolute inset-y-0 right-1/3 w-[2px] bg-black/10 pointer-events-none" />
            
            {/* Mic trigger */}
            <button 
              onClick={() => setSelectedInstrument("mic")}
              className="h-[90%] w-[30%] flex items-center justify-center relative hover:bg-black/5 transition-colors z-10 rounded-sm"
            >
              <img src="/mic.png" alt="Condenser Microphone" className="h-full w-auto object-contain" />
            </button>

            {/* Guitar trigger */}
            <button 
              onClick={() => setSelectedInstrument("guitar")}
              className="h-[90%] w-[30%] flex items-center justify-center relative rotate-[-12deg] hover:bg-black/5 transition-colors z-10 rounded-sm"
            >
              <img src="/guitar.png" alt="Electric Guitar" className="h-full w-auto object-contain" />
            </button>

            {/* Keyboard trigger */}
            <button 
              onClick={() => setSelectedInstrument("keyboard")}
              className="w-[30%] h-[90%] flex items-center justify-center relative hover:bg-black/5 transition-colors z-10 rounded-sm"
            >
              <KeyboardSVG className="w-full h-auto text-black" />
            </button>
            
            {/* Pill Label */}
            <div className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 bg-black text-white px-2 py-0.5 rounded-sm text-[9px] font-bold tracking-wider border border-black font-mono">
              STUDIO GEAR
            </div>
          </div>
        </div>

        {/* Banner text */}
        <div className="mx-2 bg-black text-white py-0.5 text-center font-mono text-[9.5px] tracking-wide font-bold uppercase rounded-sm shrink-0">
          RECORDING / MIXING / MASTERING / DISTRIBUTION
        </div>

        {/* Divider Runner */}
        <div className="h-[10px] bg-black w-full relative shrink-0 my-1 flex items-center justify-center">
          <div className="absolute left-[44%] -translate-x-1/2 w-[10px] h-[10px] bg-black" />
        </div>

        {/* ROW 4: Location & Contact */}
        <div className="flex w-full min-h-0 bg-white">
          {/* Left Column: Location */}
          <div className="w-[44%] relative p-2 bg-white flex flex-col justify-center">
            <a 
              href="https://maps.app.goo.gl/unUAD9NZxsQxgCdR7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative border-2 border-black rounded-lg p-1.5 bg-[#faf8f2] w-full h-14 flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer block"
            >
              <SprueNode t b l />
              <span className="font-bold text-[11px] tracking-wider uppercase font-mono">GOOGLE MAPS</span>
              
              {/* Pill Label */}
              <div className="absolute -bottom-[8px] left-3 bg-black text-white px-1.5 py-0.5 rounded-sm text-[9px] font-bold tracking-wider border border-black font-mono">
                LOCATION
              </div>
            </a>
          </div>
          
          {/* Vertical Runner */}
          <VerticalRunner />
          
          {/* Right Column: Contact Button */}
          <div className="w-[56%] relative p-2 bg-white flex flex-col justify-center">
            <ChamferedCard chamfer="top-left" className="relative w-full h-14 cursor-pointer shrink-0">
              <div 
                onClick={() => setContactOpen(true)} 
                className="absolute inset-0 z-10" 
              />
              <SprueNode t b r />
              <div className="bg-black text-white text-[11px] font-bold tracking-widest py-1 px-2.5 -mx-2.5 -my-2.5 font-mono uppercase clip-tl flex items-center justify-between h-full flex-1">
                <span>CONTACT</span>
                <span className="text-[9px] opacity-70">FORM ↗</span>
              </div>
            </ChamferedCard>
          </div>
        </div>

        {/* BOTTOM RUNNER */}
        <HorizontalRunner />

        {/* Sponsor logos */}
        <div className="flex items-center justify-around py-2 px-1 border-t-2 border-black bg-white shrink-0 mt-1">
          <div className="border-2 border-black rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wide">
            OH! YEAH!
          </div>
          
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-black animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </div>

        {/* Footer text */}
        <div className="flex justify-between items-center text-[9.5px] font-mono font-bold text-black/60 px-1 border-t border-black/20 pt-1 shrink-0 mt-1">
          <span className="lowercase">hello@101capitalrecords.com</span>
          <span>© 2000-202X 101 CAPITAL LTD.</span>
        </div>

        {/* Marquee ticker */}
        <div className="w-full bg-black text-white py-1 mt-2 overflow-hidden relative shrink-0">
          <div className="animate-marquee whitespace-nowrap flex text-[10px] font-mono font-bold tracking-widest">
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
            <span className="mx-4">▶▶▶ FROM STUDIO → TO BUSINESS.</span>
          </div>
        </div>

        {/* FLOATING OVERLAY FOR ABOUT US CONTENT */}
        {aboutExpanded && (
          <div className="absolute bottom-2.5 inset-x-2.5 bg-black p-[2px] z-30 clip-tr animate-fade-in">
            <div className="bg-[#faf8f2] w-full h-full p-4 clip-tr flex flex-col justify-between min-h-[250px]">
              {/* Header bar */}
              <div className="flex items-center justify-between bg-black text-white -mx-4 -mt-4 p-2 font-mono uppercase clip-tr shrink-0">
                <span className="text-[13px] font-bold tracking-widest pl-2">ABOUT US</span>
                <button 
                  onClick={() => setAboutExpanded(false)}
                  className="bg-white text-black px-2 py-0.5 text-[10px] font-bold border border-black hover:bg-black hover:text-white transition-colors mr-2 rounded-xs"
                >
                  X
                </button>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col justify-around gap-2 mt-4 font-mono text-[11.5px] leading-relaxed text-black/85">
                <p className="border-b border-black/10 pb-1.5">101 CAPITAL IS A RECORD LABEL, RECORDING STUDIO &amp; MUSIC SCHOOL.</p>
                <p className="border-b border-black/10 pb-1.5">WE HELP INDEPENDENT ARTISTS CREATE, RELEASE &amp; GROW.</p>
                <p className="border-b border-black/10 pb-1.5">WE ARE BOLD, SURREAL, AND DRIVEN BY SOUND ARTISTRY.</p>
                <p className="pb-1.5">WE PROVIDE FULL-STACK SERVICES: RECORDING, MIXING, MASTERING &amp; DISTRIBUTION.</p>
              </div>

              {/* Close button */}
              <button 
                onClick={() => setAboutExpanded(false)}
                className="w-full bg-black text-white font-mono text-[11px] py-1.5 mt-2 border border-black hover:bg-white hover:text-black transition-colors rounded-xs font-bold"
              >
                CLOSE DETAILS
              </button>
            </div>
          </div>
        )}

        {/* RELEASES POPUP OVERLAY */}
        {releasesOpen && (
          <div className="absolute bottom-2.5 inset-x-2.5 bg-black p-[2px] z-30 clip-tr animate-fade-in">
            <div className="bg-[#faf8f2] w-full h-full p-4 clip-tr flex flex-col justify-between">
              {/* Header bar */}
              <div className="flex items-center justify-between bg-black text-white -mx-4 -mt-4 p-2 font-mono uppercase clip-tr shrink-0">
                <span className="text-[13px] font-bold tracking-widest pl-2">ARTIST RELEASES</span>
                <button 
                  onClick={() => setReleasesOpen(false)}
                  className="bg-white text-black px-2 py-0.5 text-[10px] font-bold border border-black hover:bg-black hover:text-white transition-colors mr-2 rounded-xs"
                >
                  X
                </button>
              </div>
              
              {/* Content */}
              <div className="grid grid-cols-2 gap-2 mt-4 max-h-[300px] overflow-y-auto pr-1">
                {RELEASES.map((r, i) => {
                  const active = trackIdx === i;
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        setTrackIdx(i);
                        setPlaying(true);
                      }}
                      className={`border border-black flex items-center gap-2 p-1.5 text-left relative bg-white hover:bg-black hover:text-white transition-all ${
                        active ? "ring-2 ring-black bg-[#eeece4]" : ""
                      }`}
                    >
                      <div className="w-10 h-10 border border-black shrink-0 relative overflow-hidden bg-white">
                        <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 font-mono">
                        <div className="text-[10px] font-bold truncate uppercase">{r.title}</div>
                        <div className="text-[9px] opacity-60 truncate uppercase">{r.artist}</div>
                        <div className="text-[8px] opacity-50 mt-0.5">{r.duration} · {r.year}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Close button */}
              <button 
                onClick={() => setReleasesOpen(false)}
                className="w-full bg-black text-white font-mono text-[11px] py-1.5 mt-4 border border-black hover:bg-white hover:text-black transition-colors rounded-xs font-bold"
              >
                CLOSE GALLERY
              </button>
            </div>
          </div>
        )}

        {/* PLAYER POPUP OVERLAY */}
        {playerOpen && (
          <div className="absolute bottom-2.5 inset-x-2.5 bg-black p-[2px] z-30 clip-tr animate-fade-in">
            <div className="bg-[#faf8f2] w-full h-full p-4 clip-tr flex flex-col justify-between">
              {/* Header bar */}
              <div className="flex items-center justify-between bg-black text-white -mx-4 -mt-4 p-2 font-mono uppercase clip-tr shrink-0">
                <span className="text-[13px] font-bold tracking-widest pl-2">LATEST MUSIC PLAYER</span>
                <button 
                  onClick={() => setPlayerOpen(false)}
                  className="bg-white text-black px-2 py-0.5 text-[10px] font-bold border border-black hover:bg-black hover:text-white transition-colors mr-2 rounded-xs"
                >
                  X
                </button>
              </div>
              
              {/* Content */}
              <div className="flex flex-col gap-3 mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 border border-black shrink-0 relative overflow-hidden bg-white">
                    <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold tracking-widest text-black/50 block font-mono">NOW PLAYING</span>
                    <span className="text-[18px] font-bold truncate block leading-tight uppercase font-mono">{track.title}</span>
                    <span className="text-[12px] opacity-75 block uppercase font-mono">{track.artist} · {track.year}</span>
                  </div>
                </div>

                {/* Waveform */}
                <div className="relative border border-black bg-white h-14 flex items-center gap-[1px] px-1 overflow-hidden">
                  {WAVE.slice(0, 48).map((h, i) => {
                    const prog = i / 48 < (time % 1000) / 1000;
                    return (
                      <div
                        key={i}
                        style={{ height: `${h * 0.65}%` }}
                        className={`flex-1 ${prog ? "bg-black" : "bg-black/25"}`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 mt-1 justify-between">
                  <div className="flex items-center border border-black bg-white">
                    <button className="w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white border-r border-black"
                      onClick={() => setTrackIdx((trackIdx - 1 + RELEASES.length) % RELEASES.length)}>
                      ◀◀
                    </button>
                    <button
                      onClick={() => setPlaying(!playing)}
                      className="w-12 h-8 flex items-center justify-center bg-black text-white hover:bg-white hover:text-black font-bold font-mono text-[11px] border-r border-black"
                    >
                      {playing ? "PAUSE" : "PLAY"}
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white"
                      onClick={() => setTrackIdx((trackIdx + 1) % RELEASES.length)}>
                      ▶▶
                    </button>
                  </div>

                  <div className="flex gap-1">
                    {[
                      { l: "Spotify", i: Music2, url: "https://spotify.com" },
                      { l: "YouTube", i: Youtube, url: "https://youtube.com" }
                    ].map((soc, idx) => (
                      <a
                        key={idx}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 border border-black hover:bg-black hover:text-white transition-colors bg-white font-mono text-[9px] font-bold flex items-center gap-1"
                      >
                        <soc.i className="w-3.5 h-3.5" />
                        {soc.l.toUpperCase()}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Close button */}
              <button 
                onClick={() => setPlayerOpen(false)}
                className="w-full bg-black text-white font-mono text-[11px] py-1.5 mt-4 border border-black hover:bg-white hover:text-black transition-colors rounded-xs font-bold"
              >
                CLOSE PLAYER
              </button>
            </div>
          </div>
        )}

        {/* INSTRUMENTS POPUP OVERLAY */}
        {selectedInstrument && (
          <div className="absolute bottom-2.5 inset-x-2.5 bg-black p-[2px] z-30 clip-tr animate-fade-in">
            <div className="bg-[#faf8f2] w-full h-full p-4 clip-tr flex flex-col justify-between">
              {/* Header bar */}
              <div className="flex items-center justify-between bg-black text-white -mx-4 -mt-4 p-2 font-mono uppercase clip-tr shrink-0">
                <span className="text-[12px] font-bold tracking-widest pl-2">
                  {selectedInstrument === "mic" && "MICROPHONE ASSEMBLY"}
                  {selectedInstrument === "guitar" && "GUITAR ASSEMBLY"}
                  {selectedInstrument === "keyboard" && "KEYBOARD ASSEMBLY"}
                </span>
                <button 
                  onClick={() => setSelectedInstrument(null)}
                  className="bg-white text-black px-2 py-0.5 text-[10px] font-bold border border-black hover:bg-black hover:text-white transition-colors mr-2 rounded-xs"
                >
                  X
                </button>
              </div>
              
              {/* Content */}
              <div className="flex flex-col gap-3 mt-4">
                {selectedInstrument === "mic" && (
                  <div className="border border-black bg-white p-3 flex flex-col items-center gap-3">
                    <img src="/mic.png" alt="Mic" className="h-32 w-auto object-contain" />
                    <div className="font-mono text-center">
                      <div className="text-[12px] font-bold">101 CONDENSER MICROPHONE</div>
                      <div className="text-[10px] text-black/60 mt-1.5 leading-relaxed">
                        High-fidelity vocal &amp; instrument capture with multi-pattern shockmount assembly, low noise floor, and warm analog characteristics.
                      </div>
                    </div>
                  </div>
                )}

                {selectedInstrument === "guitar" && (
                  <div className="border border-black bg-white p-3 flex flex-col items-center gap-3">
                    <img src="/guitar.png" alt="Guitar" className="h-32 w-auto object-contain rotate-[-12deg]" />
                    <div className="font-mono text-center">
                      <div className="text-[12px] font-bold">101 CUSTOM SOLID BODY GUITAR</div>
                      <div className="text-[10px] text-black/60 mt-1.5 leading-relaxed">
                        Custom triple single-coil pickups, synchronized vintage tremolo system, maple neck fretboard, and distinct high-sustain clarity.
                      </div>
                    </div>
                  </div>
                )}

                {selectedInstrument === "keyboard" && (
                  <div className="border border-black bg-white p-3 flex flex-col items-center gap-3">
                    <div className="w-40 flex justify-center py-4">
                      <KeyboardSVG className="w-full h-auto text-black" />
                    </div>
                    <div className="font-mono text-center">
                      <div className="text-[12px] font-bold">101 MIDI KEYBOARD CONTROLLER</div>
                      <div className="text-[10px] text-black/60 mt-1.5 leading-relaxed">
                        Full-range velocity-sensitive keybed layout featuring real-time envelope controls, pitch/modulation wheels, and waveform monitoring screens.
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Close button */}
              <button 
                onClick={() => setSelectedInstrument(null)}
                className="w-full bg-black text-white font-mono text-[11px] py-1.5 mt-4 border border-black hover:bg-white hover:text-black transition-colors rounded-xs font-bold"
              >
                CLOSE DETAILS
              </button>
            </div>
          </div>
        )}

        {/* CONTACT POPUP OVERLAY */}
        {contactOpen && (
          <div className="absolute bottom-2.5 inset-x-2.5 bg-black p-[2px] z-30 clip-tr animate-fade-in">
            <div className="bg-[#faf8f2] w-full h-full p-4 clip-tr flex flex-col justify-between">
              {/* Header bar */}
              <div className="flex items-center justify-between bg-black text-white -mx-4 -mt-4 p-2 font-mono uppercase clip-tr shrink-0">
                <span className="text-[13px] font-bold tracking-widest pl-2">TRANSMIT MESSAGE</span>
                <button 
                  onClick={() => setContactOpen(false)}
                  className="bg-white text-black px-2 py-0.5 text-[10px] font-bold border border-black hover:bg-black hover:text-white transition-colors mr-2 rounded-xs"
                >
                  X
                </button>
              </div>
              
              {/* Content */}
              <div className="flex flex-col gap-3 mt-4 font-mono">
                <div>
                  <div className="text-[9px] text-black/50 font-bold uppercase">Email Transmission</div>
                  <div className="text-[13px] font-bold text-black border border-black bg-white p-2 mt-0.5 break-all">
                    hello@101capitalrecords.com
                  </div>
                </div>

                <div className="border border-black/10 my-1" />

                <div className="flex flex-col gap-2">
                  <div className="text-[9px] text-black/50 font-bold uppercase">Feedback / Inquiry Form</div>
                  <input
                    className="w-full border border-black bg-white px-2.5 py-2 outline-none focus:bg-[#eeece4] text-[11px]"
                    placeholder="ENTER YOUR NAME"
                  />
                  <textarea
                    className="w-full border border-black bg-white px-2.5 py-2 outline-none focus:bg-[#eeece4] resize-none h-16 text-[11px]"
                    placeholder="ENTER MESSAGE / DETAILS"
                  />
                  <button className="w-full bg-black text-white font-mono text-[11px] py-2 border border-black hover:bg-white hover:text-black transition-colors font-bold rounded-xs">
                    SEND TRANSMISSION
                  </button>
                </div>
              </div>

              {/* Close button */}
              <button 
                onClick={() => setContactOpen(false)}
                className="w-full bg-black text-white font-mono text-[11px] py-1.5 mt-4 border border-black hover:bg-white hover:text-black transition-colors rounded-xs font-bold"
              >
                CLOSE FORM
              </button>
            </div>
          </div>
        )}

      </div>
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
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = () => setMatches(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}
