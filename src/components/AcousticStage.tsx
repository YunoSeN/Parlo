import { MutableRefObject, useEffect, useRef, useState } from "react";
import { LiveConnectionState } from "../hooks/useLivePartner";
import { getCultureByLanguage } from "../lib/cultures";

interface AcousticStageProps {
  languageCode: string;
  connectionState: LiveConnectionState;
  isPartnerSpeaking: boolean;
  isMuted: boolean;
  userLevelRef: MutableRefObject<number>;
  partnerLevelRef: MutableRefObject<number>;
}

const VERT_SRC = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uUserLevel;
  uniform float uPartnerLevel;
  uniform float uState; // 0: idle, 1: connecting, 2: listening, 3: speaking, 4: muted/error
  uniform vec2 uTilt;
  uniform vec3 uPrimary;
  uniform vec3 uAccent;
  uniform vec3 uGlow;
  uniform vec4 uProsodyA;
  uniform vec4 uProsodyB;

  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float prosodyEnvelope(float t) {
    float idx = clamp(t, 0.0, 1.0) * 7.0;
    float f = floor(idx);
    float fr = fract(idx);
    float a = 0.6;
    float b = 0.6;
    if (f < 0.5) { a = uProsodyA.x; b = uProsodyA.y; }
    else if (f < 1.5) { a = uProsodyA.y; b = uProsodyA.z; }
    else if (f < 2.5) { a = uProsodyA.z; b = uProsodyA.w; }
    else if (f < 3.5) { a = uProsodyA.w; b = uProsodyB.x; }
    else if (f < 4.5) { a = uProsodyB.x; b = uProsodyB.y; }
    else if (f < 5.5) { a = uProsodyB.y; b = uProsodyB.z; }
    else { a = uProsodyB.z; b = uProsodyB.w; }
    return mix(a, b, fr);
  }

  void main() {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    p += uTilt * 0.04;

    float r = length(p);
    float angle = atan(p.y, p.x);

    // Subtle dark obsidian instrument plate
    vec3 bg = vec3(0.043, 0.039, 0.035);
    float gridFade = exp(-r * 1.45);
    float radialTick = smoothstep(0.004, 0.0, abs(r - 0.42)) * 0.08 * gridFade;
    vec3 col = bg + vec3(radialTick);

    float isMutedState = smoothstep(3.5, 4.0, uState);
    float isConnecting = 1.0 - abs(uState - 1.0);
    isConnecting = clamp(isConnecting, 0.0, 1.0);
    float isActive = clamp(uState, 0.0, 1.0) * (1.0 - isMutedState);

    float energy = max(uUserLevel, uPartnerLevel);
    float env = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
    float envSq = env * env;
    float pWeight = 0.55 + prosodyEnvelope(vUv.x) * 0.65;

    // 1. Horizontal Standing-Wave Harmonic Ribbons (modulated by user + partner audio)
    float userWave =
      sin(vUv.x * 16.0 - uTime * (1.8 + uUserLevel * 3.5)) * 0.55 +
      cos(vUv.x * 29.0 + uTime * 2.1) * 0.3;
    float partnerWave =
      sin(vUv.x * 12.0 + uTime * (1.4 + uPartnerLevel * 3.2)) * 0.65 +
      sin(vUv.x * 23.0 - uTime * 1.7) * 0.35;

    float ampUser = (0.028 + uUserLevel * 0.24 * (1.0 - isMutedState)) * envSq * pWeight;
    float ampPartner = (0.022 + uPartnerLevel * 0.28 * (1.0 - isMutedState)) * envSq * pWeight;

    float yUser = p.y - userWave * ampUser;
    float yPartner = p.y - partnerWave * ampPartner;

    float lineUser = exp(-abs(yUser) * 85.0) * (0.35 + uUserLevel * 0.9 + isActive * 0.25);
    float linePartner = exp(-abs(yPartner) * 65.0) * (0.28 + uPartnerLevel * 1.05 + isActive * 0.2);

    // Subtle soft atmospheric aura under waves
    float haloUser = exp(-abs(yUser) * 14.0) * (0.08 + uUserLevel * 0.25);
    float haloPartner = exp(-abs(yPartner) * 12.0) * (0.07 + uPartnerLevel * 0.26);

    col += uPrimary * (lineUser + haloUser);
    col += uAccent * (linePartner + haloPartner);

    // 2. Central Sculptural Acoustic Aperture Orb (split-signal outer ring + inner core)
    float ringDeform =
      sin(angle * 4.0 + uTime * 2.2) * (0.008 + uUserLevel * 0.045) +
      cos(angle * 6.0 - uTime * 1.8) * (0.004 + uPartnerLevel * 0.032);
    float ringRadius = 0.22 + energy * 0.05 + ringDeform * (1.0 - isMutedState);

    float ringDist = abs(r - ringRadius);
    float ringStroke = exp(-ringDist * 115.0);
    float ringBloom = exp(-ringDist * 22.0) * (0.14 + energy * 0.32);

    // Connecting tuning arc sweep
    float sweep = 0.5 + 0.5 * sin(angle - uTime * 4.2);
    float ringMask = mix(1.0, smoothstep(0.2, 0.95, sweep), isConnecting);

    vec3 ringColor = mix(uPrimary, uAccent, clamp(uPartnerLevel * 1.4, 0.0, 1.0));
    col += ringColor * (ringStroke * 0.95 + ringBloom) * ringMask;

    // Inner resonant core (responds strongly to partner speech / breathing)
    float corePulse = 0.045 + uPartnerLevel * 0.075 + sin(uTime * 1.6) * 0.006;
    float coreGlow = exp(-r / max(0.02, corePulse));
    vec3 coreColor = mix(uGlow, uAccent, clamp(uPartnerLevel * 1.2, 0.0, 1.0));
    col += coreColor * coreGlow * (0.26 + uPartnerLevel * 0.65) * (1.0 - isMutedState * 0.7);

    // Inner aperture crisp hairline
    float innerRing = exp(-abs(r - 0.115 - uPartnerLevel * 0.02) * 130.0) * 0.38;
    col += vec3(0.95, 0.93, 0.89) * innerRing;

    // 3. Muted / Fault damping indicator
    if (isMutedState > 0.05) {
      float flatLine = exp(-abs(p.y) * 90.0) * envSq * 0.45 * isMutedState;
      col = mix(col, bg + uAccent * flatLine, 0.55 * isMutedState);
    }

    // Fine vignette + archival film grain
    float vig = smoothstep(0.45, 1.35, length(p / vec2(aspect * 0.62, 0.62)));
    col *= 1.0 - vig * 0.42;
    col += (hash12(gl_FragCoord.xy) - 0.5) * 0.015;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function hexToRgbNorm(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    const n = parseInt(clean, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    return [r, g, b];
  }
  return fallback;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * AcousticStage — WebGL Split-Signal Acoustic Resonance Instrument
 *
 * Driven by live user microphone energy (userLevelRef) and AI partner speech
 * amplitude (partnerLevelRef), calibrated to each language's prosody contour
 * and cultural pigment DNA.
 */
export function AcousticStage({
  languageCode,
  connectionState,
  isPartnerSpeaking,
  isMuted,
  userLevelRef,
  partnerLevelRef,
}: AcousticStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const culture = getCultureByLanguage(languageCode);

  const liveStateRef = useRef({
    connectionState,
    isPartnerSpeaking,
    isMuted,
    languageCode,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    visible: true,
    reducedMotion: false,
  });

  liveStateRef.current.connectionState = connectionState;
  liveStateRef.current.isPartnerSpeaking = isPartnerSpeaking;
  liveStateRef.current.isMuted = isMuted;
  liveStateRef.current.languageCode = languageCode;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    liveStateRef.current.reducedMotion = reducedMotion;

    const gl =
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl", {
        preserveDrawingBuffer: true,
      }) as WebGLRenderingContext | null);

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setWebglFailed(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(program);
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uUserLevel = gl.getUniformLocation(program, "uUserLevel");
    const uPartnerLevel = gl.getUniformLocation(program, "uPartnerLevel");
    const uState = gl.getUniformLocation(program, "uState");
    const uTilt = gl.getUniformLocation(program, "uTilt");
    const uPrimary = gl.getUniformLocation(program, "uPrimary");
    const uAccent = gl.getUniformLocation(program, "uAccent");
    const uGlow = gl.getUniformLocation(program, "uGlow");
    const uProsodyA = gl.getUniformLocation(program, "uProsodyA");
    const uProsodyB = gl.getUniformLocation(program, "uProsodyB");

    const colors = {
      primary: hexToRgbNorm(culture.darkPrimaryHex, [0.91, 0.71, 0.3]),
      accent: hexToRgbNorm(culture.darkAccentHex, [0.9, 0.42, 0.3]),
      glow: hexToRgbNorm(culture.darkGlowHex, [0.42, 0.61, 0.91]),
    };

    const syncColors = () => {
      const c = getCultureByLanguage(liveStateRef.current.languageCode);
      // Always render luminous dark-instrument pigments inside the obsidian aperture
      colors.primary = hexToRgbNorm(c.darkPrimaryHex, colors.primary);
      colors.accent = hexToRgbNorm(c.darkAccentHex, colors.accent);
      colors.glow = hexToRgbNorm(c.darkGlowHex, colors.glow);
    };

    syncColors();
    const observer = new MutationObserver(syncColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-culture", "data-mode"],
    });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let disposed = false;
    let rafId = 0;
    let smoothUser = 0;
    let smoothPartner = 0;
    let smoothState = 0;
    let startTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || !liveStateRef.current.visible || document.hidden) return;

      const s = liveStateRef.current;
      const c = getCultureByLanguage(s.languageCode);
      const pros = c.prosodyContour;

      const rawU =
        s.connectionState === "live" && !s.isMuted ? userLevelRef.current : 0;
      const rawP =
        s.connectionState === "live"
          ? Math.max(partnerLevelRef.current, s.isPartnerSpeaking ? 0.22 : 0)
          : 0;

      smoothUser += (rawU - smoothUser) * 0.22;
      smoothPartner += (rawP - smoothPartner) * 0.22;
      s.tiltX += (s.targetTiltX - s.tiltX) * 0.1;
      s.tiltY += (s.targetTiltY - s.tiltY) * 0.1;

      const targetState =
        s.connectionState === "error" || (s.connectionState === "live" && s.isMuted)
          ? 4
          : s.connectionState === "connecting"
          ? 1
          : s.connectionState === "live"
          ? s.isPartnerSpeaking
            ? 3
            : 2
          : 0;
      smoothState += (targetState - smoothState) * 0.12;

      const tSec = s.reducedMotion ? 0.8 : (now - startTime) * 0.001;

      gl.useProgram(program);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, tSec);
      gl.uniform1f(uUserLevel, Math.min(1, smoothUser));
      gl.uniform1f(uPartnerLevel, Math.min(1, smoothPartner));
      gl.uniform1f(uState, smoothState);
      gl.uniform2f(uTilt, s.tiltX, s.tiltY);
      gl.uniform3f(uPrimary, colors.primary[0], colors.primary[1], colors.primary[2]);
      gl.uniform3f(uAccent, colors.accent[0], colors.accent[1], colors.accent[2]);
      gl.uniform3f(uGlow, colors.glow[0], colors.glow[1], colors.glow[2]);
      gl.uniform4f(
        uProsodyA,
        pros[0] ?? 0.5,
        pros[1] ?? 0.7,
        pros[2] ?? 0.55,
        pros[3] ?? 0.8
      );
      gl.uniform4f(
        uProsodyB,
        pros[4] ?? 0.5,
        pros[5] ?? 0.75,
        pros[6] ?? 0.6,
        pros[7] ?? 0.85
      );

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!s.reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const wake = () => {
      if (disposed || rafId || !liveStateRef.current.visible || document.hidden) {
        return;
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        liveStateRef.current.visible = Boolean(entries[0]?.isIntersecting);
        if (liveStateRef.current.visible) wake();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisibility);

    wake();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [culture.darkAccentHex, culture.darkGlowHex, culture.darkPrimaryHex, partnerLevelRef, userLevelRef]);

  const stateTag =
    connectionState === "error"
      ? "SIGNAL FAULT"
      : connectionState === "connecting"
      ? "HANDSHAKE"
      : connectionState === "live" && isMuted
      ? "MIC MUTED"
      : connectionState === "live" && isPartnerSpeaking
      ? "PARTNER SPEAKING"
      : connectionState === "live"
      ? "MIC OPEN · DUPLEX"
      : "STANDBY · READY";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    liveStateRef.current.targetTiltX =
      ((e.clientX - rect.left) / rect.width) * 2 - 1;
    liveStateRef.current.targetTiltY =
      -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const handlePointerLeave = () => {
    liveStateRef.current.targetTiltX = 0;
    liveStateRef.current.targetTiltY = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[180px] sm:h-[205px] rounded-xl overflow-hidden border border-white/12 bg-[#0b0a09] select-none"
    >
      {webglFailed ? (
        /* Clean SVG / CSS Fallback when WebGL is unavailable */
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#0b0a09]"
        >
          <svg
            viewBox="0 0 400 120"
            className="w-4/5 h-24 opacity-80"
            fill="none"
          >
            <circle
              cx="200"
              cy="60"
              r="34"
              stroke={culture.darkPrimaryHex}
              strokeWidth="1.4"
            />
            <circle
              cx="200"
              cy="60"
              r="18"
              stroke={culture.darkAccentHex}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <path
              d="M20 60 Q 110 25, 200 60 T 380 60"
              stroke={culture.darkPrimaryHex}
              strokeWidth="1.3"
            />
          </svg>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full block"
        />
      )}

      {/* Precision Hardware Telemetry Readouts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3.5 top-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#f3efe7]/65"
      >
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor:
                connectionState === "live"
                  ? isMuted
                    ? culture.darkAccentHex
                    : "#54c89b"
                  : culture.darkPrimaryHex,
            }}
          />
          {culture.waveformName}
        </span>
        <span>{stateTag}</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3.5 bottom-2.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#f3efe7]/45"
      >
        <span>USER IN · OUTER FIELD</span>
        <span>48KHZ · {languageCode.toUpperCase()} PROSODY</span>
        <span>PARTNER · CORE</span>
      </div>
    </div>
  );
}

export default AcousticStage;
