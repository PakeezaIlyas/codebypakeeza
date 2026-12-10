import type { Project } from "@/data/portfolio";

/**
 * Hand-drawn SVG product mock-ups in the site palette, used as previews for
 * projects that have no public live URL. Each variant hints at the app's UI.
 */
export function ProjectArt({ art, title }: { art: Project["art"]; title: string }) {
  const mobile = art === "pet" || art === "bmi" || art === "calc";
  return (
    <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_80%_10%,rgba(0,207,255,0.28),transparent_60%),linear-gradient(135deg,#0d1833,#050816)]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
      />
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${title} interface preview`}
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient id={`acc-${art}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00cfff" />
            <stop offset="1" stopColor="#7ae9ff" />
          </linearGradient>
        </defs>
        {mobile ? <Phone art={art} /> : <Browser art={art} />}
      </svg>
    </div>
  );
}

const line = "#1b2d57";
const soft = "#13224a";

function Browser({ art }: { art: Project["art"] }) {
  const acc = `url(#acc-${art})`;
  return (
    <g transform="translate(70 46)">
      <rect width="500" height="330" rx="14" fill="#081225" stroke="#00ffff" strokeOpacity="0.14" />
      <rect width="500" height="34" rx="14" fill="#0d1833" />
      <rect y="20" width="500" height="14" fill="#0d1833" />
      <circle cx="20" cy="17" r="4.5" fill="#00cfff" opacity="0.9" />
      <circle cx="36" cy="17" r="4.5" fill="#39d5ff" opacity="0.5" />
      <circle cx="52" cy="17" r="4.5" fill="#7ae9ff" opacity="0.3" />
      <rect x="150" y="10" width="200" height="14" rx="7" fill={soft} />
      <g transform="translate(0 34)">
        {art === "commerce" && <Commerce acc={acc} />}
        {art === "store" && <Store acc={acc} />}
        {art === "academy" && <Academy acc={acc} />}
        {art === "platform" && <Platform acc={acc} />}
        {(art === "trade" || art === "calc") && <Platform acc={acc} />}
      </g>
    </g>
  );
}

function Commerce({ acc }: { acc: string }) {
  return (
    <g>
      {/* sidebar */}
      <rect x="0" y="0" width="110" height="296" fill="#0a1530" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="16" y={22 + i * 30} width={i === 1 ? 78 : 60} height="10" rx="5" fill={i === 1 ? acc : line} />
      ))}
      {/* KPIs */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${126 + i * 122} 16)`}>
          <rect width="110" height="64" rx="10" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
          <rect x="12" y="14" width="44" height="7" rx="3.5" fill={line} />
          <rect x="12" y="32" width={60 - i * 8} height="16" rx="5" fill={i === 0 ? "#00cfff" : "#39d5ff"} opacity={1 - i * 0.25} />
        </g>
      ))}
      {/* chart */}
      <g transform="translate(126 94)">
        <rect width="232" height="186" rx="10" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
        <path d="M16 150 L52 120 L88 132 L124 88 L160 98 L196 54 L216 40" fill="none" stroke={acc} strokeWidth="3" strokeLinecap="round" />
        <path d="M16 150 L52 120 L88 132 L124 88 L160 98 L196 54 L216 40 L216 170 L16 170Z" fill="#00cfff" opacity="0.08" />
        <circle cx="196" cy="54" r="5" fill="#7ae9ff" />
      </g>
      {/* orders */}
      <g transform="translate(370 94)">
        <rect width="118" height="186" rx="10" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(12 ${16 + i * 33})`}>
            <rect width="22" height="22" rx="6" fill={soft} />
            <rect x="30" y="3" width="50" height="6" rx="3" fill={line} />
            <rect x="30" y="13" width="30" height="5" rx="2.5" fill={i % 2 ? "#2ee59d" : "#00cfff"} opacity="0.7" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Store({ acc }: { acc: string }) {
  return (
    <g>
      <rect x="24" y="22" width="90" height="12" rx="6" fill={acc} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={300 + i * 60} y="24" width="44" height="8" rx="4" fill={line} />
      ))}
      <rect x="24" y="56" width="452" height="90" rx="12" fill="#0d1833" />
      <rect x="44" y="80" width="170" height="16" rx="8" fill="#ffffff" opacity="0.85" />
      <rect x="44" y="106" width="120" height="9" rx="4.5" fill={line} />
      <circle cx="400" cy="101" r="34" fill="none" stroke={acc} strokeWidth="5" />
      <circle cx="400" cy="101" r="3" fill="#7ae9ff" />
      <path d="M400 101 L400 80 M400 101 L414 108" stroke="#7ae9ff" strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${24 + i * 116} 162)`}>
          <rect width="104" height="118" rx="10" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
          <circle cx="52" cy="46" r="24" fill="none" stroke="#39d5ff" strokeOpacity="0.6" strokeWidth="3" />
          <rect x="12" y="84" width="60" height="7" rx="3.5" fill={line} />
          <rect x="12" y="98" width="36" height="8" rx="4" fill="#00cfff" />
        </g>
      ))}
    </g>
  );
}

function Academy({ acc }: { acc: string }) {
  return (
    <g>
      <rect x="24" y="22" width="110" height="12" rx="6" fill={acc} />
      <rect x="24" y="54" width="300" height="22" rx="8" fill="#ffffff" opacity="0.85" />
      <rect x="24" y="86" width="220" height="10" rx="5" fill={line} />
      <rect x="24" y="112" width="96" height="28" rx="14" fill="#00cfff" />
      {/* candlesticks */}
      <g transform="translate(340 40)">
        {[30, 54, 40, 70, 58, 86, 74].map((h, i) => (
          <g key={i} transform={`translate(${i * 20} ${110 - h})`}>
            <line x1="5" y1="-10" x2="5" y2={h + 8} stroke={i % 3 === 1 ? "#73829f" : "#7ae9ff"} strokeWidth="1.5" />
            <rect width="10" height={h * 0.6} rx="2" fill={i % 3 === 1 ? "#13224a" : "#00cfff"} />
          </g>
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 154} 166)`}>
          <rect width="142" height="114" rx="12" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
          <rect x="14" y="16" width="34" height="34" rx="9" fill={soft} />
          <rect x="14" y="62" width="100" height="9" rx="4.5" fill="#ffffff" opacity="0.7" />
          <rect x="14" y="80" width="70" height="7" rx="3.5" fill={line} />
          <rect x="14" y="96" width={40 + i * 24} height="4" rx="2" fill="#00cfff" />
        </g>
      ))}
    </g>
  );
}

function Platform({ acc }: { acc: string }) {
  return (
    <g>
      <rect x="24" y="22" width="80" height="12" rx="6" fill={acc} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={250 + i * 56} y="24" width="42" height="8" rx="4" fill={line} />
      ))}
      <rect x="110" y="70" width="280" height="24" rx="10" fill="#ffffff" opacity="0.88" />
      <rect x="150" y="104" width="200" height="10" rx="5" fill={line} />
      <rect x="180" y="128" width="64" height="26" rx="13" fill="#00cfff" />
      <rect x="254" y="128" width="64" height="26" rx="13" fill="none" stroke="#39d5ff" strokeOpacity="0.6" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 154} 178)`}>
          <rect width="142" height="100" rx="12" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
          <circle cx="30" cy="30" r="14" fill="none" stroke="#00cfff" strokeWidth="2.5" />
          <rect x="16" y="58" width="96" height="8" rx="4" fill="#ffffff" opacity="0.65" />
          <rect x="16" y="74" width="70" height="6" rx="3" fill={line} />
        </g>
      ))}
    </g>
  );
}

function Phone({ art }: { art: Project["art"] }) {
  const acc = `url(#acc-${art})`;
  return (
    <g>
      {/* back phone */}
      <g transform="translate(372 70) rotate(8)" opacity="0.55">
        <rect width="150" height="290" rx="26" fill="#081225" stroke="#00ffff" strokeOpacity="0.12" />
        <rect x="14" y="40" width="122" height="60" rx="12" fill={soft} />
        <rect x="14" y="112" width="122" height="40" rx="10" fill={soft} />
        <rect x="14" y="164" width="122" height="40" rx="10" fill={soft} />
      </g>
      {/* front phone */}
      <g transform="translate(220 40)">
        <rect width="180" height="330" rx="30" fill="#081225" stroke="#00cfff" strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="66" y="12" width="48" height="10" rx="5" fill="#0d1833" />
        <g transform="translate(16 40)">
          {art === "pet" && <PetScreen acc={acc} />}
          {art === "bmi" && <BmiScreen acc={acc} />}
          {art === "calc" && <CalcScreen />}
        </g>
      </g>
    </g>
  );
}

function PetScreen({ acc }: { acc: string }) {
  return (
    <g>
      <rect width="148" height="70" rx="14" fill="#0d1833" />
      <circle cx="34" cy="35" r="20" fill={acc} opacity="0.9" />
      {/* paw */}
      <g fill="#050816" transform="translate(34 37)">
        <ellipse cx="0" cy="4" rx="7" ry="6" />
        <circle cx="-8" cy="-5" r="3" />
        <circle cx="-3" cy="-9" r="3" />
        <circle cx="3" cy="-9" r="3" />
        <circle cx="8" cy="-5" r="3" />
      </g>
      <rect x="64" y="24" width="64" height="8" rx="4" fill="#ffffff" opacity="0.8" />
      <rect x="64" y="40" width="44" height="6" rx="3" fill={line} />
      {["Walk · 30 min", "Vet visit", "Playtime"].map((_, i) => (
        <g key={i} transform={`translate(0 ${86 + i * 52})`}>
          <rect width="148" height="42" rx="12" fill="#0d1833" stroke="#00ffff" strokeOpacity="0.08" />
          <rect x="12" y="12" width="18" height="18" rx="6" fill={i === 1 ? "#2ee59d" : "#00cfff"} opacity="0.85" />
          <rect x="40" y="14" width="70" height="6" rx="3" fill="#ffffff" opacity="0.7" />
          <rect x="40" y="25" width="46" height="5" rx="2.5" fill={line} />
        </g>
      ))}
      <rect x="0" y="244" width="148" height="30" rx="15" fill="#00cfff" />
    </g>
  );
}

function BmiScreen({ acc }: { acc: string }) {
  return (
    <g>
      <g>
        <rect width="70" height="64" rx="12" fill="#00cfff" opacity="0.18" stroke="#00cfff" />
        <rect x="78" width="70" height="64" rx="12" fill="#0d1833" />
        <circle cx="35" cy="26" r="10" fill="none" stroke="#7ae9ff" strokeWidth="2.5" />
        <circle cx="113" cy="26" r="10" fill="none" stroke="#73829f" strokeWidth="2.5" />
      </g>
      <rect y="76" width="148" height="70" rx="12" fill="#0d1833" />
      <rect x="44" y="90" width="60" height="16" rx="5" fill="#ffffff" opacity="0.85" />
      <rect x="14" y="124" width="120" height="4" rx="2" fill={line} />
      <rect x="14" y="124" width="74" height="4" rx="2" fill={acc} />
      <circle cx="88" cy="126" r="7" fill="#7ae9ff" />
      <rect y="156" width="70" height="56" rx="12" fill="#0d1833" />
      <rect x="78" y="156" width="70" height="56" rx="12" fill="#0d1833" />
      <circle cx="35" cy="184" r="14" fill="none" stroke="#39d5ff" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx="113" cy="184" r="14" fill="none" stroke="#39d5ff" strokeOpacity="0.6" strokeWidth="2" />
      <rect y="232" width="148" height="40" rx="14" fill="#00cfff" />
      <rect x="44" y="248" width="60" height="8" rx="4" fill="#050816" />
    </g>
  );
}

function CalcScreen() {
  return (
    <g>
      <rect width="148" height="62" rx="12" fill="#0d1833" />
      <rect x="66" y="16" width="70" height="8" rx="4" fill={line} />
      <rect x="44" y="32" width="92" height="18" rx="5" fill="#ffffff" opacity="0.9" />
      {Array.from({ length: 16 }).map((_, i) => {
        const c = i % 4;
        const r = Math.floor(i / 4);
        const op = c === 3;
        return (
          <rect
            key={i}
            x={c * 38}
            y={76 + r * 50}
            width="32"
            height="42"
            rx="10"
            fill={op ? (r === 3 ? "#00cfff" : "#13224a") : "#0d1833"}
            stroke={op ? "#00cfff" : "#00ffff"}
            strokeOpacity={op ? 0.5 : 0.06}
          />
        );
      })}
    </g>
  );
}
