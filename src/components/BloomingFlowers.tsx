"use client";

interface BloomingFlowersProps {
  theme: "light" | "dark";
  subtle?: boolean;
}

/** Graceful White/Blush Lily */
function LilyFlower({
  className,
  petalMain,
  petalInner,
  center,
}: {
  className?: string;
  petalMain: string;
  petalInner: string;
  center: string;
}) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      viewBox="-80 -80 160 160"
      className={className}
      aria-hidden="true"
    >
      {angles.map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0,0 C-18,-22 -22,-54 0,-74 C22,-54 18,-22 0,0 Z"
            fill={i % 2 === 0 ? petalMain : petalInner}
            fillOpacity={i % 2 === 0 ? 0.92 : 0.8}
          />
          <path
            d="M0,0 C-3,-18 -2,-38 0,-56"
            stroke={center}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            fill="none"
          />
        </g>
      ))}
      <g className="stamen-pulse">
        {[22, 95, 165, 235, 310].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-24"
              stroke={center}
              strokeWidth="1.2"
            />
            <ellipse cx="0" cy="-26" rx="2.6" ry="4.5" fill={center} />
          </g>
        ))}
        <circle cx="0" cy="0" r="6" fill={center} />
      </g>
    </svg>
  );
}

/** Layered Garden Rose */
function RoseFlower({
  className,
  outer,
  mid,
  inner,
}: {
  className?: string;
  outer: string;
  mid: string;
  inner: string;
}) {
  return (
    <svg viewBox="-80 -80 160 160" className={className} aria-hidden="true">
      {/* Outer petals */}
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={`o-${a}`}
          transform={`rotate(${a})`}
          d="M0,-6 C-30,-16 -46,-46 -12,-62 C12,-70 40,-50 32,-18 C24,-4 10,-4 0,-6 Z"
          fill={outer}
          fillOpacity="0.82"
        />
      ))}
      {/* Middle swirl */}
      {[36, 108, 180, 252, 324].map((a) => (
        <path
          key={`m-${a}`}
          transform={`rotate(${a})`}
          d="M0,-4 C-22,-14 -32,-34 -6,-44 C16,-48 28,-32 20,-12 C14,-2 6,-2 0,-4 Z"
          fill={mid}
          fillOpacity="0.88"
        />
      ))}
      {/* Inner spiral */}
      <g className="stamen-pulse">
        {[0, 90, 180, 270].map((a) => (
          <path
            key={`i-${a}`}
            transform={`rotate(${a})`}
            d="M0,0 C-14,-8 -18,-22 -2,-26 C12,-28 18,-16 10,-6 Z"
            fill={inner}
            fillOpacity="0.92"
          />
        ))}
        <circle cx="0" cy="0" r="7" fill={outer} />
      </g>
    </svg>
  );
}

/** Tropical Hibiscus with signature long stamen column */
function HibiscusFlower({
  className,
  petal,
  throat,
  stamen,
}: {
  className?: string;
  petal: string;
  throat: string;
  stamen: string;
}) {
  return (
    <svg viewBox="-85 -85 170 170" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M0,0 C-26,-16 -44,-52 -16,-70 C0,-78 16,-78 28,-66 C48,-46 28,-16 0,0 Z"
            fill={petal}
            fillOpacity="0.85"
          />
          <path
            d="M0,0 C-8,-14 -10,-28 -4,-38 C0,-42 6,-42 10,-34 C12,-24 8,-12 0,0 Z"
            fill={throat}
            fillOpacity="0.58"
          />
        </g>
      ))}
      <g className="stamen-pulse" transform="rotate(-24)">
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-52"
          stroke={stamen}
          strokeWidth="2.4"
        />
        {[-32, -38, -44, -49].map((y, idx) => (
          <g key={y}>
            <circle cx={idx % 2 === 0 ? -5 : 5} cy={y} r="2.2" fill={stamen} />
            <circle cx={idx % 2 === 0 ? 4 : -4} cy={y - 1} r="1.8" fill={stamen} />
          </g>
        ))}
        <circle cx="0" cy="-54" r="3.6" fill={throat} />
      </g>
    </svg>
  );
}

/** Gulmohar (Royal Poinciana / Flame Tree) bloom with feathery leaves */
function GulmoharFlower({
  className,
  flame,
  cream,
  leaf,
}: {
  className?: string;
  flame: string;
  cream: string;
  leaf: string;
}) {
  return (
    <svg viewBox="-90 -90 180 180" className={className} aria-hidden="true">
      {/* Feathery gulmohar fern leaflets */}
      <g transform="rotate(138) translate(0,-6)">
        <line x1="0" y1="0" x2="0" y2="-74" stroke={leaf} strokeWidth="1.5" strokeOpacity="0.7" />
        {[-16, -28, -40, -52, -64].map((y) => (
          <g key={y}>
            <ellipse cx="-10" cy={y} rx="9" ry="2.6" transform={`rotate(-25 -10 ${y})`} fill={leaf} fillOpacity="0.62" />
            <ellipse cx="10" cy={y} rx="9" ry="2.6" transform={`rotate(25 10 ${y})`} fill={leaf} fillOpacity="0.62" />
          </g>
        ))}
      </g>
      {/* 4 fiery scarlet-orange petals */}
      {[-68, -12, 62, 128].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M0,0 C-4,-20 -18,-36 -10,-58 C-4,-72 10,-70 16,-56 C22,-38 8,-22 0,0 Z"
            fill={flame}
            fillOpacity="0.9"
          />
        </g>
      ))}
      {/* Signature 5th creamy-white upright petal with flame flecks */}
      <g transform="rotate(-138)">
        <path
          d="M0,0 C-5,-22 -18,-38 -10,-60 C-3,-72 10,-70 15,-56 C20,-38 8,-22 0,0 Z"
          fill={cream}
          fillOpacity="0.94"
        />
        <circle cx="0" cy="-36" r="2.2" fill={flame} />
        <circle cx="-4" cy="-46" r="1.8" fill={flame} />
        <circle cx="5" cy="-49" r="2" fill={flame} />
      </g>
      <g className="stamen-pulse">
        {[-25, 0, 22, 46].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <line x1="0" y1="0" x2="0" y2="-38" stroke={flame} strokeWidth="1.2" />
            <circle cx="0" cy="-40" r="2.2" fill={cream} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function BloomingFlowers({ theme, subtle = false }: BloomingFlowersProps) {
  const isDark = theme === "dark";

  const opacityClass = subtle
    ? isDark
      ? "opacity-[0.28]"
      : "opacity-[0.32]"
    : isDark
      ? "opacity-[0.72]"
      : "opacity-[0.78]";

  const colors = isDark
    ? {
        lilyMain: "#f5ebe4",
        lilyInner: "#e6b8a2",
        lilyCenter: "#f2a65a",
        roseOuter: "#b83227",
        roseMid: "#de5a42",
        roseInner: "#f7b5a1",
        hibiscusPetal: "#d94f3b",
        hibiscusThroat: "#4a1212",
        hibiscusStamen: "#f5c469",
        gulmoharFlame: "#f05a28",
        gulmoharCream: "#fff0d9",
        gulmoharLeaf: "#4f728f",
        drift: "#ef7e5c",
      }
    : {
        lilyMain: "#fffcf7",
        lilyInner: "#f4d7cb",
        lilyCenter: "#d99b4e",
        roseOuter: "#d97a72",
        roseMid: "#e8a097",
        roseInner: "#f7cfc8",
        hibiscusPetal: "#e06d53",
        hibiscusThroat: "#9c3329",
        hibiscusStamen: "#f2c15a",
        gulmoharFlame: "#df4f2c",
        gulmoharCream: "#fff4e2",
        gulmoharLeaf: "#6c9169",
        drift: "#e3957c",
      };

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden transition-opacity duration-700 ${opacityClass}`}
      aria-hidden="true"
    >
      {/* Top-left: Gulmohar cluster */}
      <div className="flower-bloom flower-delay-1 absolute -top-10 -left-10 w-44 sm:w-56">
        <GulmoharFlower
          flame={colors.gulmoharFlame}
          cream={colors.gulmoharCream}
          leaf={colors.gulmoharLeaf}
        />
      </div>

      {/* Top-right: Graceful Lily */}
      <div className="flower-bloom flower-delay-2 absolute top-6 -right-12 w-40 sm:w-52">
        <LilyFlower
          petalMain={colors.lilyMain}
          petalInner={colors.lilyInner}
          center={colors.lilyCenter}
        />
      </div>

      {/* Bottom-left: Layered Rose */}
      <div className="flower-bloom flower-delay-3 absolute -bottom-10 -left-8 w-44 sm:w-56">
        <RoseFlower
          outer={colors.roseOuter}
          mid={colors.roseMid}
          inner={colors.roseInner}
        />
      </div>

      {/* Bottom-right: Tropical Hibiscus */}
      <div className="flower-bloom flower-delay-4 absolute -right-10 -bottom-12 w-48 sm:w-64">
        <HibiscusFlower
          petal={colors.hibiscusPetal}
          throat={colors.hibiscusThroat}
          stamen={colors.hibiscusStamen}
        />
      </div>

      {/* Side accent Lily (visible on wider screens) */}
      <div className="flower-bloom flower-delay-5 absolute top-[44%] -left-12 hidden w-28 md:block">
        <LilyFlower
          petalMain={colors.lilyInner}
          petalInner={colors.lilyMain}
          center={colors.lilyCenter}
        />
      </div>

      {/* Side accent Rose (visible on wider screens) */}
      <div className="flower-bloom flower-delay-3 absolute top-[38%] -right-10 hidden w-28 md:block">
        <RoseFlower
          outer={colors.roseMid}
          mid={colors.roseOuter}
          inner={colors.roseInner}
        />
      </div>

      {/* Soft drifting petals */}
      <svg
        className="drifting-petal absolute top-[14%] left-[22%] h-5 w-5"
        style={{ animationDelay: "0.5s" }}
        viewBox="0 0 24 24"
      >
        <path d="M12,2 C6,7 4,14 12,22 C20,14 18,7 12,2 Z" fill={colors.drift} />
      </svg>
      <svg
        className="drifting-petal absolute top-[8%] right-[26%] h-4 w-4"
        style={{ animationDelay: "3.2s" }}
        viewBox="0 0 24 24"
      >
        <path d="M12,2 C6,7 4,14 12,22 C20,14 18,7 12,2 Z" fill={colors.lilyInner} />
      </svg>
      <svg
        className="drifting-petal absolute top-[26%] right-[16%] h-4 w-4"
        style={{ animationDelay: "5.8s" }}
        viewBox="0 0 24 24"
      >
        <path d="M12,2 C6,7 4,14 12,22 C20,14 18,7 12,2 Z" fill={colors.gulmoharFlame} />
      </svg>
    </div>
  );
}
