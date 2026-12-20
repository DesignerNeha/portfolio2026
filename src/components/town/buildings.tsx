import React from "react";
import { DepthBox, DepthRoof, FaceShade, BaseShadow } from "./depth";

/**
 * Buildings of Neha's town. Each is drawn with its origin at the bottom-left
 * corner (0, 0) and grows upward (negative y). `LIGHTS` lists the window
 * rectangles [x, y, w, h] that glow at night (rendered in a separate layer).
 * `SIGN` is where the project's rooftop sign stands: [centre x, roof top y].
 *
 * Depth faces (walls, roof planes) are drawn first, then the front.
 */

export type Rect = [number, number, number, number];
export type SignAt = [number, number];

const INK = "#3A2A1A";
const WIN = "#BFDCE6";
const SIGN_FONT = { fontFamily: "var(--font-pixel), var(--font-spec), monospace" };

function Win({ x, y, w, h, frame = "#FFFFFF" }: { x: number; y: number; w: number; h: number; frame?: string }) {
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="3" fill={frame} />
      <rect x={x} y={y} width={w} height={h} fill={WIN} />
      <rect x={x} y={y} width={w} height={h * 0.22} fill="#1F3A48" opacity="0.14" />
      <path d={`M${x + w * 0.15} ${y + h * 0.8} L${x + w * 0.55} ${y + h * 0.15}`} stroke="#fff" strokeWidth="4" opacity="0.6" />
      <rect x={x + w / 2 - 1.5} y={y} width="3" height={h} fill={frame} />
      <rect x={x - 8} y={y + h + 3} width={w + 16} height="7" rx="2" fill={frame} />
      <rect x={x - 8} y={y + h + 8} width={w + 16} height="3" fill="#1F1A14" opacity="0.15" />
    </g>
  );
}

// ------------------------------------------------------------------ 1 · Osprey: FUSO Fleet

export const FLEET_W = 560;
export const FLEET_H = 322;
export const FLEET_SIGN: SignAt = [220, -322];
export const FLEET_LIGHTS: Rect[] = [[300, -232, 110, 76], [334, -108, 42, 30]];

export function FleetDepot() {
  return (
    <g>
      <BaseShadow x={0} w={440} />
      <DepthBox x={0} y={-300} w={440} h={300} side="#4E6B78" />
      <DepthBox x={-10} y={-322} w={460} h={28} side="#344C57" top="#7F9EAB" />
      <rect x="0" y="-300" width="440" height="300" fill="#6F8F9C" />
      <FaceShade x={0} y={-300} w={440} h={300} />
      <rect x="-10" y="-322" width="460" height="28" fill="#4C6874" />
      <rect x="-10" y="-322" width="460" height="5" fill="#7F9EAB" />
      <rect x="34" y="-226" width="242" height="226" fill="#4C6874" />
      <rect x="40" y="-220" width="230" height="220" fill="#DCE3E6" />
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x="40" y={-206 + i * 16} width="230" height="3" fill="#B9C4C9" />
      ))}
      <rect x="40" y="-220" width="230" height="16" fill="#1F1A14" opacity="0.12" />
      <Win x={300} y={-232} w={110} h={76} />
      <rect x="320" y="-122" width="70" height="122" fill="#4C6874" />
      <rect x="334" y="-108" width="42" height="30" fill={WIN} />

      {/* parked truck */}
      <g transform="translate(70 18)">
        <ellipse cx="170" cy="0" rx="200" ry="12" fill="url(#baseShadow)" />
        <DepthBox x={0} y={-160} w={220} h={126} side="#8E3707" top="#E0682A" k={0.6} />
        <rect x="0" y="-160" width="220" height="126" rx="6" fill="#BF4B0A" />
        <rect x="0" y="-160" width="220" height="14" rx="6" fill="#D9672A" />
        <FaceShade x={0} y={-160} w={220} h={126} />
        <text x="110" y="-86" textAnchor="middle" fontSize="30" fill="#FFF3E6" letterSpacing="3" style={SIGN_FONT}>FUSO</text>
        <path d="M224 -150 h62 q22 0 26 22 l8 60 v34 h-96 z" fill="#E9EEF0" />
        <path d="M262 -140 h22 q14 0 18 16 l6 40 h-46 z" fill="#9CC6D6" />
        <path d="M268 -134 l14 0 l-20 40 h-6 z" fill="#FFFFFF" opacity="0.5" />
        <rect x="222" y="-40" width="102" height="12" rx="3" fill="#5D6870" />
        <rect x="318" y="-60" width="10" height="12" rx="2" fill="#FFD36B" />
        {[40, 150, 276].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="-24" r="24" fill="#2B2B2B" />
            <circle cx={cx} cy="-24" r="10" fill="#9A9A9A" />
            <circle cx={cx - 3} cy="-27" r="4" fill="#C9C9C9" />
          </g>
        ))}
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ 2 · Honda PDI

export const PDI_W = 530;
export const PDI_H = 304;
export const PDI_SIGN: SignAt = [210, -304];
export const PDI_LIGHTS: Rect[] = [[40, -262, 60, 34], [130, -262, 60, 34], [230, -262, 60, 34], [320, -262, 60, 34]];

export function InspectionBay() {
  return (
    <g>
      <BaseShadow x={0} w={420} />
      <DepthBox x={0} y={-284} w={420} h={284} side="#CDB68C" />
      <DepthBox x={-12} y={-304} w={444} h={36} side="#94351F" top="#E0745A" />
      <rect x="0" y="-284" width="420" height="284" fill="#F1E4CB" />
      <FaceShade x={0} y={-284} w={420} h={284} />
      <rect x="-12" y="-304" width="444" height="36" fill="#C4553A" />
      <rect x="-12" y="-304" width="444" height="5" fill="#E0745A" />
      <rect x="-12" y="-288" width="444" height="6" fill="#F4E4C6" />
      {PDI_LIGHTS.map(([x, y, w, h]) => (
        <Win key={x} x={x} y={y} w={w} h={h} frame="#C4553A" />
      ))}
      {/* bay 1 with a car inside */}
      <rect x="26" y="-206" width="178" height="206" fill="#C4553A" />
      <rect x="32" y="-200" width="166" height="200" fill="#5A4E44" />
      <rect x="32" y="-200" width="166" height="30" fill="#1F1A14" opacity="0.25" />
      <g transform="translate(40 -8)">
        <path d="M6 -40 q4 -30 40 -34 l20 -26 h50 l26 26 q30 4 6 34 z" fill="#E6E9EC" />
        <path d="M12 -48 q6 -18 34 -22 h90 q14 4 10 14 z" fill="#FFFFFF" opacity="0.5" />
        <path d="M74 -96 h42 l20 22 h-62 z" fill="#9CC6D6" />
        <circle cx="40" cy="-22" r="16" fill="#2B2B2B" />
        <circle cx="120" cy="-22" r="16" fill="#2B2B2B" />
      </g>
      {/* bay 2, shutter half up */}
      <rect x="216" y="-206" width="178" height="206" fill="#C4553A" />
      <rect x="222" y="-200" width="166" height="200" fill="#5A4E44" />
      <rect x="222" y="-200" width="166" height="92" fill="#DCE3E6" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x="222" y={-188 + i * 14} width="166" height="3" fill="#B9C4C9" />
      ))}
      <rect x="222" y="-108" width="166" height="10" fill="#1F1A14" opacity="0.2" />
      <rect x="250" y="-60" width="22" height="60" fill="#E2A33A" />
      <rect x="250" y="-60" width="22" height="8" fill="#2B2B2B" />
      {/* checklist on an easel */}
      <g transform="translate(436 0)">
        <path d="M10 0 L30 -150 M74 0 L54 -150" stroke="#8E5A2B" strokeWidth="6" />
        <DepthBox x={4} y={-196} w={80} h={108} side="#B9B1A3" k={0.25} />
        <rect x="4" y="-196" width="80" height="108" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <rect x="30" y="-204" width="28" height="12" rx="3" fill="#8E8A84" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(14 ${-172 + i * 22})`}>
            <path d="M0 0 l5 6 l10 -12" stroke={i < 3 ? "#4C9A4C" : "#C9C3B8"} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <rect x="22" y="-4" width="38" height="5" rx="2" fill="#D9D2C5" />
          </g>
        ))}
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ 3 · Digital Seva

export const SEVA_W = 470;
export const SEVA_H = 334;
export const SEVA_SIGN: SignAt = [210, -334];
export const SEVA_LIGHTS: Rect[] = [[64, -186, 64, 74], [292, -186, 64, 74]];

function Arch({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  return <path d={`M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`} fill={fill} />;
}

export function SevaKendra() {
  return (
    <g>
      <BaseShadow x={20} w={380} />
      <DepthBox x={20} y={-252} w={380} h={252} side="#C2872A" />
      <DepthRoof pts={[[-4, -248], [48, -334], [372, -334], [424, -248]]} side="#6E2E1C" top="#C4664A" />
      <rect x="20" y="-252" width="380" height="252" fill="#EBB54E" />
      <rect x="20" y="-44" width="380" height="44" fill="#D99A35" />
      <FaceShade x={20} y={-252} w={380} h={252} />
      <path d="M-4 -248 L424 -248 L372 -334 L48 -334 Z" fill="#A2492E" />
      <path d="M48 -334 L372 -334 L368 -328 L52 -328 Z" fill="#C4664A" />
      {[-268, -290, -312].map((y, i) => (
        <path key={y} d={`M${10 + i * 14} ${y} H${410 - i * 14}`} stroke="#8A3A24" strokeWidth="3" />
      ))}
      <rect x="-8" y="-252" width="436" height="10" rx="4" fill="#8A3A24" />
      <rect x="-8" y="-244" width="436" height="5" fill="#1F1A14" opacity="0.18" />
      <Arch x={58} y={-192} w={76} h={86} fill="#FFFFFF" />
      <Arch x={64} y={-186} w={64} h={74} fill={WIN} />
      <Arch x={286} y={-192} w={76} h={86} fill="#FFFFFF" />
      <Arch x={292} y={-186} w={64} h={74} fill={WIN} />
      <Arch x={168} y={-166} w={84} h={166} fill="#FFFFFF" />
      <Arch x={174} y={-160} w={72} h={160} fill="#6B3A22" />
      <rect x="209" y="-118" width="2" height="118" fill="#55301C" />
      <circle cx="200" cy="-60" r="3" fill="#E8B04B" />
      <circle cx="220" cy="-60" r="3" fill="#E8B04B" />
      {/* toran (door garland) */}
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M${176 + i * 11} -164 q5 12 10 0`} fill={i % 2 ? "#E0703C" : "#F8D56B"} />
      ))}
      {/* tulsi pot */}
      <g transform="translate(410 0)">
        <path d="M0 0 L6 -44 H50 L56 0 Z" fill="#B5532E" />
        <path d="M30 0 L32 -44 H50 L56 0 Z" fill="#8E3F22" />
        <rect x="2" y="-52" width="52" height="10" rx="3" fill="#C9653A" />
        {[-6, 10, 26, 40].map((dx, i) => (
          <ellipse key={i} cx={10 + dx} cy={-70 - (i % 2) * 10} rx="12" ry="20" fill={i % 2 ? "#5E8A3C" : "#6F9C46"} />
        ))}
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ 4 · NONA Lifestyle

export const NONA_W = 500;
export const NONA_H = 290;
export const NONA_SIGN: SignAt = [200, -290];
export const NONA_LIGHTS: Rect[] = [[34, -146, 212, 112], [294, -132, 52, 40], [40, -252, 70, 38], [165, -252, 70, 38], [290, -252, 70, 38]];

export function NonaStore() {
  const stripes = Array.from({ length: 10 });
  return (
    <g>
      <BaseShadow x={0} w={400} />
      <DepthBox x={0} y={-270} w={400} h={270} side="#668C7E" />
      <DepthBox x={-10} y={-290} w={420} h={24} side="#3F6155" top="#86AC9E" />
      <rect x="0" y="-270" width="400" height="270" fill="#8FB3A6" />
      <FaceShade x={0} y={-270} w={400} h={270} />
      <rect x="-10" y="-290" width="420" height="24" fill="#5E8577" />
      <rect x="-10" y="-290" width="420" height="5" fill="#86AC9E" />
      {NONA_LIGHTS.slice(2).map(([x, y, w, h]) => (
        <Win key={x} x={x} y={y} w={w} h={h} />
      ))}
      {/* awning */}
      {stripes.map((_, i) => (
        <rect key={i} x={10 + i * 38} y="-202" width="38" height="44" fill={i % 2 ? "#F4E4C6" : "#BF4B0A"} />
      ))}
      {stripes.map((_, i) => (
        <path key={i} d={`M${10 + i * 38} -158 a19 14 0 0 0 38 0 Z`} fill={i % 2 ? "#F4E4C6" : "#BF4B0A"} />
      ))}
      <rect x="10" y="-202" width="380" height="12" fill="#FFFFFF" opacity="0.25" />
      <rect x="6" y="-206" width="388" height="8" rx="3" fill="#8E3A12" />
      {/* shop window with stock */}
      <rect x="28" y="-152" width="224" height="124" fill="#FFFFFF" />
      <rect x="34" y="-146" width="212" height="112" fill={WIN} />
      <rect x="34" y="-146" width="212" height="18" fill="#1F1A14" opacity="0.2" />
      <rect x="50" y="-80" width="44" height="46" fill="#C9955B" />
      <rect x="100" y="-96" width="56" height="62" fill="#E0B07A" />
      <rect x="164" y="-70" width="40" height="36" fill="#C9955B" />
      <rect x="210" y="-88" width="26" height="54" rx="4" fill="#E06F5C" />
      <rect x="282" y="-150" width="76" height="150" fill="#4A6A60" />
      <rect x="294" y="-132" width="52" height="40" fill={WIN} />
      <circle cx="346" cy="-70" r="4" fill="#E8B04B" />
      {/* boxes on a pallet */}
      <g transform="translate(408 0)">
        <rect x="0" y="-10" width="92" height="10" fill="#A97B4A" />
        <DepthBox x={4} y={-58} w={48} h={48} side="#9C6F3E" top="#E8C391" k={0.35} />
        <DepthBox x={52} y={-50} w={38} h={40} side="#A97B4A" top="#EED0A0" k={0.35} />
        <rect x="4" y="-58" width="48" height="48" fill="#C9955B" />
        <rect x="52" y="-50" width="38" height="40" fill="#D7A56E" />
        <DepthBox x={16} y={-98} w={42} h={40} side="#A97B4A" top="#EED0A0" k={0.35} />
        <rect x="16" y="-98" width="42" height="40" fill="#D7A56E" />
        <rect x="26" y="-58" width="4" height="48" fill="#E8C391" />
        <rect x="35" y="-98" width="4" height="40" fill="#C9955B" />
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ 5 · Mistake Monster

export const MONSTER_W = 530;
export const MONSTER_H = 330;
export const MONSTER_SIGN: SignAt = [210, -330];
export const MONSTER_LIGHTS: Rect[] = [[72, -180, 66, 58], [282, -180, 66, 58]];

export function MonsterSchool() {
  return (
    <g>
      <BaseShadow x={40} w={340} />
      {/* monster peeking from behind the school */}
      <g className="monster-peek" transform="translate(54 0)">
        <path d="M352 0 V-150 q0 -60 54 -60 q56 0 56 62 V0 Z" fill="#7DC36B" />
        <path d="M430 0 V-150 q0 -40 -24 -56 q56 6 56 58 V0 Z" fill="#62A951" />
        <path d="M372 -196 l-10 -30 l24 18 Z M440 -198 l12 -30 l-26 18 Z" fill="#5FA34F" />
        <circle cx="414" cy="-150" r="24" fill="#FFFFFF" />
        <circle cx="420" cy="-148" r="11" fill="#2A2235" className="monster-pupil" />
        <circle cx="424" cy="-152" r="3.5" fill="#FFFFFF" />
        <path d="M392 -104 q22 16 44 0" stroke="#2A2235" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M402 -101 l4 8 l4 -7 M418 -100 l4 8 l4 -8" fill="#FFFFFF" />
      </g>
      <DepthBox x={40} y={-230} w={340} h={230} side="#9580C4" />
      <DepthRoof pts={[[18, -226], [210, -330], [402, -226]]} side="#43357A" />
      <rect x="40" y="-230" width="340" height="230" fill="#B9A8DC" />
      <FaceShade x={40} y={-230} w={340} h={230} />
      <path d="M18 -226 L402 -226 L210 -330 Z" fill="#6A58A6" />
      <path d="M210 -330 L402 -226 L330 -226 Z" fill="#5A4993" />
      <path d="M18 -226 L210 -330 L214 -322 L30 -226 Z" fill="#8673C2" />
      <rect x="18" y="-230" width="384" height="8" rx="3" fill="#43357A" />
      <circle cx="210" cy="-268" r="26" fill="#FFFFFF" />
      <circle cx="210" cy="-268" r="20" fill={WIN} />
      <Win x={72} y={-180} w={66} h={58} />
      <Win x={282} y={-180} w={66} h={58} />
      <rect x="164" y="-134" width="92" height="134" fill="#FFFFFF" />
      <rect x="170" y="-128" width="80" height="128" fill="#5B4A8E" />
      <rect x="209" y="-128" width="2" height="128" fill="#463873" />
      {/* the monster's hand on the wall */}
      <path d="M376 -86 q-14 -2 -14 8 q0 10 14 8 z" fill="#7DC36B" />
      {/* a,b,c chalk doodles */}
      <text x="96" y="-30" fontSize="26" fill="#FFFFFF" opacity="0.85" style={SIGN_FONT}>a b c</text>
      <text x="290" y="-30" fontSize="26" fill="#FFFFFF" opacity="0.85" style={SIGN_FONT}>1+1=3?</text>
    </g>
  );
}

// ------------------------------------------------------------------ 6 · BlinkPlay

export const CINEMA_W = 480;
export const CINEMA_H = 336;
export const CINEMA_SIGN: SignAt = [210, -336];
export const CINEMA_LIGHTS: Rect[] = [[184, -110, 56, 104], [254, -110, 56, 104], [124, -200, 256, 60]];

export function BlinkCinema() {
  const bulbs: React.ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    bulbs.push(<circle key={`t${i}`} cx={132 + i * 22} cy={-206} r="5" className="bulb" style={{ animationDelay: `${(i % 3) * 0.3}s` }} />);
  }
  for (let i = 0; i < 7; i++) {
    for (const x of [44, 376]) {
      bulbs.push(<circle key={`s${x}-${i}`} cx={x} cy={-276 + i * 34} r="4" className="bulb" style={{ animationDelay: `${(i % 3) * 0.3}s` }} />);
    }
  }
  return (
    <g>
      <BaseShadow x={20} w={380} />
      <DepthBox x={20} y={-300} w={380} h={300} side="#272036" />
      <DepthBox x={8} y={-318} w={404} h={24} side="#1A1626" top="#4E4566" />
      <rect x="20" y="-300" width="380" height="300" fill="#3B3350" />
      <FaceShade x={20} y={-300} w={380} h={300} />
      <rect x="8" y="-318" width="404" height="24" fill="#2A2439" />
      <rect x="8" y="-318" width="404" height="4" fill="#4E4566" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${16 + i * 40} -318 l20 -18 l20 18 Z`} fill="#2A2439" />
      ))}
      {/* marquee */}
      <path d="M116 -212 H388 L376 -136 H128 Z" fill="#F4E4C6" stroke="#2A2439" strokeWidth="4" />
      <text x="252" y="-180" textAnchor="middle" fontSize="16" letterSpacing="3" fill="#7A6E62" style={SIGN_FONT}>NOW SHOWING</text>
      <text x="252" y="-152" textAnchor="middle" fontSize="24" fill={INK} style={SIGN_FONT}>micro-dramas</text>
      {bulbs}
      {/* doors */}
      <rect x="176" y="-118" width="142" height="118" fill="#1E1A2A" />
      <rect x="184" y="-110" width="56" height="104" fill="#6F6A86" />
      <rect x="254" y="-110" width="56" height="104" fill="#6F6A86" />
      <rect x="184" y="-110" width="126" height="16" fill="#FFFFFF" opacity="0.12" />
      {/* posters */}
      <rect x="62" y="-160" width="64" height="96" fill="#F4E4C6" />
      <rect x="68" y="-154" width="52" height="84" fill="#6FB3C8" />
      <circle cx="94" cy="-122" r="14" fill="#F8D56B" />
      <rect x="330" y="-160" width="56" height="96" fill="#F4E4C6" />
      <rect x="336" y="-154" width="44" height="84" fill="#E06F5C" />
      <path d="M346 -100 l12 -30 l12 30 z" fill="#FFF3E6" />
    </g>
  );
}

// ------------------------------------------------------------------ Journey: milestone stones

export const STONE_W = 130;

export function Milestone({ year, name, city }: { year: string; name: string; city: string }) {
  const arch: [number, number][] = [[0, -160], [8, -190], [30, -208], [65, -214], [100, -208], [122, -190], [130, -160]];
  return (
    <g>
      <BaseShadow x={0} w={STONE_W - 40} />
      <DepthBox x={0} y={-160} w={STONE_W} h={160} side="#B9B09C" k={0.5} />
      <DepthRoof pts={arch} side="#B98E12" k={0.5} />
      <path d={`M0 0 V-130 H${STONE_W} V0 Z`} fill="#F7F3EA" stroke="#C9C1B1" strokeWidth="3" />
      <path d={`M0 -128 V-160 Q0 -214 ${STONE_W / 2} -214 Q${STONE_W} -214 ${STONE_W} -160 V-128 Z`} fill="#F2C230" stroke="#C99A1A" strokeWidth="3" />
      <path d={`M10 -160 Q12 -200 ${STONE_W / 2} -204`} stroke="#FFF3B8" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />
      <text x={STONE_W / 2} y="-150" textAnchor="middle" fontSize="30" fill={INK} style={SIGN_FONT}>{year}</text>
      <text x={STONE_W / 2} y="-92" textAnchor="middle" fontSize="18" letterSpacing="1" fill={INK} style={SIGN_FONT}>{name}</text>
      <text x={STONE_W / 2} y="-62" textAnchor="middle" fontSize="16" letterSpacing="1" fill="#7A6E62" style={SIGN_FONT}>{city}</text>
      <rect x="0" y="-24" width={STONE_W} height="24" fill="#E9E2D3" />
    </g>
  );
}

// ------------------------------------------------------------------ Craft: notice board

export const CRAFT_W = 460;

const CRAFT_NOTES: { title: string; items: string[]; fill: string; rot: number }[] = [
  { title: "Research", items: ["User research", "Usability testing", "Journey mapping", "Competitive analysis"], fill: "#FFF6E2", rot: -3 },
  { title: "Design", items: ["Information arch.", "Design systems", "Interaction design", "Accessibility"], fill: "#E3EFD9", rot: 2 },
  { title: "Tools", items: ["Figma · FigJam", "Figma Make", "Miro · Adobe XD", "Claude · Stitch"], fill: "#FBE0D2", rot: -1.5 },
];

export function CraftBoard() {
  return (
    <g>
      <BaseShadow x={0} w={CRAFT_W} />
      <rect x="40" y="-120" width="14" height="120" fill="#8E5A2B" />
      <rect x={CRAFT_W - 54} y="-120" width="14" height="120" fill="#8E5A2B" />
      <DepthBox x={0} y={-360} w={CRAFT_W} h={250} side="#5E3B1B" top="#A8743F" k={0.45} />
      <rect x="0" y="-360" width={CRAFT_W} height="250" rx="8" fill="#8E5A2B" />
      <rect x="14" y="-346" width={CRAFT_W - 28} height="222" rx="4" fill="#C99A5E" />
      <DepthBox x={CRAFT_W / 2 - 100} y={-404} w={200} h={52} side="#9C6B3E" top="#E9C892" k={0.4} />
      <rect x={CRAFT_W / 2 - 100} y="-404" width="200" height="52" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
      <text x={CRAFT_W / 2} y="-367" textAnchor="middle" fontSize="30" letterSpacing="1.5" fill={INK} style={SIGN_FONT}>THE CRAFT</text>
      {CRAFT_NOTES.map((n, i) => (
        <g key={n.title} transform={`translate(${30 + i * 140} -326) rotate(${n.rot} 60 90)`}>
          <rect x="3" y="5" width="124" height="186" fill="rgba(0,0,0,0.18)" />
          <rect x="0" y="0" width="124" height="186" fill={n.fill} />
          <circle cx="62" cy="10" r="6" fill="#BF4B0A" />
          <text x="62" y="42" textAnchor="middle" fontSize="22" fill={INK} style={SIGN_FONT}>{n.title}</text>
          <rect x="22" y="50" width="80" height="2" fill="#D3C4A8" />
          {n.items.map((it, j) => (
            <text key={it} x="62" y={80 + j * 28} textAnchor="middle" fontSize="14" fill="#5A4A38" style={SIGN_FONT}>
              {it}
            </text>
          ))}
        </g>
      ))}
      {/* little workbench with a laptop */}
      <g transform={`translate(${CRAFT_W + 30} 0)`}>
        <rect x="0" y="-70" width="130" height="12" rx="3" fill="#A86C36" />
        <rect x="10" y="-58" width="10" height="58" fill="#8E5A2B" />
        <rect x="110" y="-58" width="10" height="58" fill="#8E5A2B" />
        <path d="M30 -70 l8 -48 h60 l-6 48 Z" fill="#3D3A36" />
        <path d="M40 -112 h50 l-5 36 h-49 Z" fill="#9CC6D6" />
        <rect x="76" y="-90" width="26" height="20" rx="3" fill="#F7F3EA" />
        <path d="M84 -100 q3 -8 0 -14 M92 -100 q3 -8 0 -14" stroke="#B5B0A4" strokeWidth="2" fill="none" className="steam" />
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ Home

export const HOME_W = 560;
export const HOME_H = 340;
export const HOME_SIGN: SignAt = [230, -340];
export const HOME_LIGHTS: Rect[] = [[86, -186, 72, 64], [302, -186, 72, 64], [216, -306, 32, 32], [214, -132, 32, 36]];

export function NehaHome() {
  return (
    <g>
      <BaseShadow x={40} w={380} />
      {/* chimney + smoke */}
      <DepthBox x={372} y={-366} w={38} h={70} side="#6A2F18" k={0.6} />
      <DepthBox x={366} y={-376} w={50} h={12} side="#5A2612" top="#B5603A" k={0.6} />
      <rect x="372" y="-366" width="38" height="70" fill="#9C4A2A" />
      <rect x="366" y="-376" width="50" height="12" fill="#7E3A20" />
      <g className="smoke">
        <circle cx="391" cy="-396" r="12" fill="#EDE6DA" />
        <circle cx="402" cy="-424" r="15" fill="#EDE6DA" opacity="0.8" />
        <circle cx="416" cy="-456" r="18" fill="#EDE6DA" opacity="0.55" />
      </g>
      <DepthBox x={40} y={-240} w={380} h={240} side="#D3AE80" />
      <DepthRoof pts={[[6, -236], [130, -340], [330, -340], [454, -236]]} side="#7A300E" top="#DB7438" />
      <rect x="40" y="-240" width="380" height="240" fill="#F3D9B8" />
      <FaceShade x={40} y={-240} w={380} h={240} />
      <path d="M6 -236 L454 -236 L330 -340 L130 -340 Z" fill="#BF4B0A" />
      <path d="M330 -340 L454 -236 L404 -236 L314 -326 Z" fill="#A33F07" />
      <path d="M130 -340 L330 -340 L326 -332 L136 -332 Z" fill="#DB7438" />
      <rect x="0" y="-244" width="460" height="14" rx="5" fill="#8E3A12" />
      <rect x="40" y="-230" width="380" height="8" fill="#1F1A14" opacity="0.15" />
      <circle cx="232" cy="-290" r="26" fill="#FFFFFF" />
      <circle cx="232" cy="-290" r="20" fill={WIN} />
      <Win x={86} y={-186} w={72} h={64} />
      <Win x={302} y={-186} w={72} h={64} />
      {/* flower boxes */}
      {[80, 296].map((x) => (
        <g key={x}>
          <rect x={x} y="-110" width="84" height="16" rx="3" fill="#8E5A2B" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={x + 10 + i * 16} cy="-116" r="7" fill={i % 2 ? "#FFFFFF" : "#E0703C"} />
          ))}
        </g>
      ))}
      {/* door + porch */}
      <rect x="186" y="-170" width="92" height="12" rx="3" fill="#8E3A12" />
      <rect x="194" y="-158" width="76" height="158" fill="#FFFFFF" />
      <rect x="200" y="-152" width="64" height="152" fill="#7E4E28" />
      <rect x="214" y="-132" width="32" height="36" rx="16" fill={WIN} />
      <circle cx="252" cy="-70" r="4" fill="#E8B04B" />
      <rect x="182" y="-6" width="100" height="10" rx="3" fill="#C99A5E" />
      {/* plants */}
      {[150, 300].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 0 L4 -30 H32 L36 0 Z" fill="#C9653A" />
          <ellipse cx="10" cy="-46" rx="9" ry="18" fill="#5E8A3C" />
          <ellipse cx="26" cy="-50" rx="9" ry="20" fill="#6F9C46" />
        </g>
      ))}
      {/* mailbox */}
      <g transform="translate(470 0)">
        <rect x="18" y="-96" width="8" height="96" fill="#8E5A2B" />
        <path d="M0 -96 V-130 q22 -22 44 0 V-96 Z" fill="#4C6874" />
        <text x="22" y="-104" textAnchor="middle" fontSize="13" fill="#FFF3E6" style={SIGN_FONT}>NEHA</text>
        <rect x="44" y="-138" width="4" height="26" fill="#BF4B0A" />
        <rect x="44" y="-138" width="16" height="10" fill="#BF4B0A" />
      </g>
    </g>
  );
}

// ------------------------------------------------------------------ Welcome board

export function WelcomeBoard() {
  return (
    <g>
      <BaseShadow x={20} w={400} />
      <rect x="60" y="-150" width="18" height="150" fill="#8E5A2B" />
      <rect x="362" y="-150" width="18" height="150" fill="#8E5A2B" />
      <DepthBox x={0} y={-332} w={440} h={200} side="#8A5426" top="#D9A062" k={0.45} />
      <rect x="0" y="-332" width="440" height="200" rx="10" fill="#C8874A" stroke={INK} strokeWidth="3" />
      <rect x="14" y="-318" width="412" height="172" rx="6" fill="#F4E4C6" />
      <text x="220" y="-276" textAnchor="middle" fontSize="26" fill="#7A6E62" style={SIGN_FONT}>welcome to</text>
      <text x="220" y="-222" textAnchor="middle" fontSize="54" letterSpacing="3" fill={INK} style={SIGN_FONT}>NEHA&apos;S TOWN</text>
      <text x="220" y="-176" textAnchor="middle" fontSize="16" fill="#7A6E62" style={SIGN_FONT}>population: 1 designer · 6 projects</text>
      {/* bunting */}
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${24 + i * 46} -332 l23 0 l-11.5 22 Z`} fill={["#BF4B0A", "#F2C230", "#8FB3A6"][i % 3]} />
      ))}
    </g>
  );
}
