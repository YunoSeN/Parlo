import React, { useMemo } from "react";
import {
  deriveStampSpec,
  type CadencePhrase,
  type VocalImprintSample,
} from "./cadenceData";

export interface ProsodyStampProps {
  phrase: CadencePhrase;
  imprint?: VocalImprintSample | null;
  primaryHex: string;
  accentHex: string;
  isDark: boolean;
  compact?: boolean;
  activeSyllableIdx?: number | null;
  onSelectSyllable?: (idx: number) => void;
  showLegend?: boolean;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export const ProsodyStamp: React.FC<ProsodyStampProps> = ({
  phrase,
  imprint,
  primaryHex,
  accentHex,
  isDark,
  compact = false,
  activeSyllableIdx = null,
  onSelectSyllable,
  showLegend = true,
}) => {
  // Always keep native phrase spokes for the solid native polygon & radial grid
  const spec = useMemo(() => deriveStampSpec(phrase, null), [phrase]);

  const cx = 100;
  const cy = 100;
  const innerRadius = 31;
  const maxReach = 46; // outer spoke reach = 31 + 46 = 77
  const refRadius = innerRadius + 0.5 * maxReach; // 54

  const inkMuted = isDark ? "rgba(242,237,227,0.22)" : "rgba(24,22,19,0.20)";
  const inkHairline = isDark ? "rgba(242,237,227,0.12)" : "rgba(24,22,19,0.12)";
  const inkText = isDark ? "#F2EDE3" : "#181613";
  const inkSubtle = isDark ? "rgba(242,237,227,0.62)" : "rgba(24,22,19,0.62)";

  const nativePoints = useMemo(() => {
    return spec.spokes.map((spoke) => {
      const r = innerRadius + 6 + spoke.pitch * (maxReach - 6);
      return polarToCartesian(cx, cy, r, spoke.angleDeg);
    });
  }, [spec.spokes]);

  const nativePolygonPoints = useMemo(
    () => nativePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),
    [nativePoints]
  );

  const learnerPolygonPoints = useMemo(() => {
    if (!imprint || imprint.learnerPitches.length === 0) return "";
    return spec.spokes
      .map((spoke, i) => {
        const lp = imprint.learnerPitches[i] ?? spoke.pitch;
        const r = innerRadius + 6 + lp * (maxReach - 6);
        const pt = polarToCartesian(cx, cy, r, spoke.angleDeg);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(" ");
  }, [imprint, spec.spokes]);

  const liaisons = useMemo(() => {
    const arcs: { d: string; key: string }[] = [];
    const total = phrase.syllables.length;
    if (total < 2) return arcs;
    phrase.syllables.forEach((syl, i) => {
      if (!syl.liaisonNext || i >= total - 1) return;
      const a1 = spec.spokes[i]?.angleDeg ?? 0;
      const a2 = spec.spokes[i + 1]?.angleDeg ?? 0;
      const p1 = polarToCartesian(cx, cy, innerRadius + 4, a1);
      const p2 = polarToCartesian(cx, cy, innerRadius + 4, a2);
      const midA = (a1 + a2) / 2;
      const ctrl = polarToCartesian(cx, cy, innerRadius - 3, midA);
      arcs.push({
        key: `liaison-${i}`,
        d: `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
      });
    });
    return arcs;
  }, [phrase.syllables, spec.spokes]);

  const svgSize = compact ? 92 : 212;

  return (
    <div className={compact ? "inline-flex items-center justify-center" : "flex flex-col items-center gap-4 w-full"}>
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Prosody specimen seal for ${phrase.fullText}${imprint ? `, ${imprint.alignmentScore}% alignment` : ""}`}
        className="select-none overflow-visible"
      >
        {/* Outer archival boundary ring */}
        <circle
          cx={cx}
          cy={cy}
          r={88}
          fill="none"
          stroke={inkHairline}
          strokeWidth={1}
        />

        {/* Mid baseline pitch circle (0.50 reference) */}
        <circle
          cx={cx}
          cy={cy}
          r={refRadius}
          fill="none"
          stroke={inkMuted}
          strokeWidth={0.9}
          strokeDasharray="2 3.5"
        />

        {/* Inner seal collar */}
        <circle
          cx={cx}
          cy={cy}
          r={innerRadius}
          fill={isDark ? "rgba(15,14,12,0.85)" : "rgba(245,240,230,0.88)"}
          stroke={inkHairline}
          strokeWidth={1}
        />

        {/* Liaison curved bridges between linked syllables */}
        {liaisons.map((arc) => (
          <path
            key={arc.key}
            d={arc.d}
            fill="none"
            stroke={accentHex}
            strokeWidth={1.35}
            strokeLinecap="round"
            opacity={0.78}
          />
        ))}

        {/* Native prosody contour polygon */}
        {nativePolygonPoints && (
          <polygon
            points={nativePolygonPoints}
            fill={primaryHex}
            fillOpacity={0.12}
            stroke={primaryHex}
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
        )}

        {/* Learner imprinted contour polygon */}
        {learnerPolygonPoints && (
          <polygon
            points={learnerPolygonPoints}
            fill={accentHex}
            fillOpacity={0.08}
            stroke={accentHex}
            strokeWidth={1.8}
            strokeDasharray="3.5 2.5"
            strokeLinejoin="round"
          />
        )}

        {/* Radial syllable spokes & breath-pause outer notches */}
        {spec.spokes.map((spoke, i) => {
          const isActive = activeSyllableIdx === i;
          const start = polarToCartesian(cx, cy, innerRadius, spoke.angleDeg);
          const endR = innerRadius + 6 + spoke.pitch * (maxReach - 6);
          const end = polarToCartesian(cx, cy, endR, spoke.angleDeg);
          const strokeW = 1 + spoke.stress * 2.2 + (isActive ? 1.2 : 0);

          const pauseAngle = spoke.angleDeg + 360 / spec.spokes.length / 2;
          const pauseInner = polarToCartesian(cx, cy, 82, pauseAngle);
          const pauseOuter = polarToCartesian(cx, cy, 92, pauseAngle);

          return (
            <g
              key={`spoke-${i}`}
              className={onSelectSyllable && !compact ? "cursor-pointer" : undefined}
              onClick={
                onSelectSyllable && !compact ? () => onSelectSyllable(i) : undefined
              }
            >
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={isActive ? accentHex : primaryHex}
                strokeWidth={strokeW}
                strokeLinecap="round"
                opacity={isActive ? 1 : 0.72 + spoke.stress * 0.28}
              />
              <circle
                cx={end.x}
                cy={end.y}
                r={isActive ? 4.2 : 1.8 + spoke.stress * 1.4}
                fill={isActive ? accentHex : primaryHex}
              />
              {spoke.pauseAfter && (
                <line
                  x1={pauseInner.x}
                  y1={pauseInner.y}
                  x2={pauseOuter.x}
                  y2={pauseOuter.y}
                  stroke={inkText}
                  strokeWidth={1.6}
                  opacity={0.78}
                />
              )}
            </g>
          );
        })}

        {/* Alignment progress arc when an imprint exists */}
        {imprint && (
          <circle
            cx={cx}
            cy={cy}
            r={innerRadius - 3.5}
            fill="none"
            stroke={accentHex}
            strokeWidth={2}
            strokeDasharray={`${((imprint.alignmentScore / 100) * 2 * Math.PI * (innerRadius - 3.5)).toFixed(1)} 200`}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        )}

        {/* Center typography inside the seal */}
        <text
          x={cx}
          y={compact ? cy + 6 : cy - 2}
          textAnchor="middle"
          fill={inkText}
          fontSize={compact ? 19 : 17}
          fontWeight={700}
          style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
        >
          {imprint ? `${imprint.alignmentScore}%` : phrase.folioNumber.split(" ")[0]}
        </text>
        {!compact && (
          <text
            x={cx}
            y={cy + 11}
            textAnchor="middle"
            fill={inkSubtle}
            fontSize={6.2}
            letterSpacing="0.1em"
            style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
          >
            {imprint ? "ALIGNMENT" : "SPECIMEN"}
          </text>
        )}
      </svg>

      {/* Reading Key (Data Humanist Legend) */}
      {showLegend && !compact && (
        <div
          className="w-full pt-3 border-t grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] leading-snug"
          style={{ borderColor: inkHairline, color: inkSubtle }}
        >
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-4 h-[2px] shrink-0"
              style={{ backgroundColor: primaryHex }}
            />
            <span>Native pitch contour</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-4 h-0 border-t-2 border-dashed shrink-0"
              style={{ borderColor: accentHex }}
            />
            <span>Your vocal imprint</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-0.5 shrink-0">
              <span
                className="inline-block w-1.5 h-3 rounded-xs"
                style={{ backgroundColor: primaryHex }}
              />
              <span
                className="inline-block w-[1.5px] h-2.5 ml-0.5"
                style={{ backgroundColor: inkText }}
              />
            </span>
            <span>Spoke weight = stress; tick = breath</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="10" viewBox="0 0 16 10" className="shrink-0" aria-hidden="true">
              <path
                d="M 2 2 Q 8 9 14 2"
                fill="none"
                stroke={accentHex}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Liaison glide bridge</span>
          </div>
        </div>
      )}
    </div>
  );
};
