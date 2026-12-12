import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ScenarioImage } from "./ScenarioImage";

export interface DepthPortalCanvasProps {
  imageUrl?: string;
  depthMapUrl?: string;
  alt: string;
  title: string;
  fallbackGradient?: string;
  className?: string;
  interactive?: boolean;
  /** 0..1: Gently racks focus to foreground & zooms slightly when voice session is live */
  focusDepth?: number;
  /** 0..1: Additional subtle push-in zoom */
  zoomAmount?: number;
  /** Optional subtle vignette / framing tint */
  scrim?: boolean;
}

const VERT_SRC = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;

  uniform sampler2D uImage;
  uniform sampler2D uDepth;
  uniform sampler2D uPrevImage;
  uniform sampler2D uPrevDepth;

  uniform vec2 uOffset;
  uniform float uStrength;
  uniform float uMix;
  uniform float uFocus;
  uniform float uZoom;
  uniform float uCanvasAspect;
  uniform float uTexAspect;
  uniform float uPrevTexAspect;
  uniform vec2 uTexelSize;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, float canvasAspect, float texAspect) {
    vec2 ratio = vec2(
      min(canvasAspect / max(texAspect, 0.01), 1.0),
      min(max(texAspect, 0.01) / max(canvasAspect, 0.01), 1.0)
    );
    return (uv - 0.5) * ratio + 0.5;
  }

  vec4 sampleDepthScene(
    sampler2D imgTex,
    sampler2D depthTex,
    vec2 baseUv,
    vec2 offset,
    float strength,
    float zoom,
    float focusAmount,
    out float depthOut
  ) {
    float scale = 1.045 + zoom * 0.055;
    vec2 scaledUv = (baseUv - 0.5) / scale + 0.5;

    // Two-tap parallax refinement reduces haloing at sharp foreground edges
    float d0 = texture2D(depthTex, clamp(scaledUv, 0.002, 0.998)).r;
    vec2 p1 = scaledUv - offset * (d0 - 0.38) * (strength * 0.6);
    float d1 = texture2D(depthTex, clamp(p1, 0.002, 0.998)).r;
    float d = mix(d0, d1, 0.55);
    depthOut = d;

    vec2 finalUv = clamp(scaledUv - offset * (d - 0.38) * strength, 0.002, 0.998);
    vec4 col = texture2D(imgTex, finalUv);

    // Optical rack-focus on distant planes when live session is active
    if (focusAmount > 0.01) {
      float blurMask = smoothstep(0.45, 0.08, d) * focusAmount;
      if (blurMask > 0.01) {
        vec2 stepUv = uTexelSize * (2.6 * blurMask);
        vec4 blurCol = (
          texture2D(imgTex, clamp(finalUv + vec2(stepUv.x, stepUv.y), 0.002, 0.998)) +
          texture2D(imgTex, clamp(finalUv + vec2(-stepUv.x, stepUv.y), 0.002, 0.998)) +
          texture2D(imgTex, clamp(finalUv + vec2(stepUv.x, -stepUv.y), 0.002, 0.998)) +
          texture2D(imgTex, clamp(finalUv + vec2(-stepUv.x, -stepUv.y), 0.002, 0.998))
        ) * 0.25;
        col = mix(col, blurCol, clamp(blurMask * 0.72, 0.0, 0.75));
      }
    }

    return col;
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 curBase = coverUv(vUv, uCanvasAspect, uTexAspect);
    float curDepth = 0.5;
    float curTransitionSlide = (1.0 - uMix) * 0.35;
    vec4 curCol = sampleDepthScene(
      uImage,
      uDepth,
      curBase,
      uOffset + vec2(curTransitionSlide, 0.0),
      uStrength,
      uZoom,
      uFocus,
      curDepth
    );

    vec4 finalCol = curCol;
    if (uMix < 0.999) {
      vec2 prevBase = coverUv(vUv, uCanvasAspect, uPrevTexAspect);
      float prevDepth = 0.5;
      float prevTransitionSlide = -uMix * 0.35;
      vec4 prevCol = sampleDepthScene(
        uPrevImage,
        uPrevDepth,
        prevBase,
        uOffset + vec2(prevTransitionSlide, 0.0),
        uStrength,
        uZoom,
        uFocus,
        prevDepth
      );
      float depthWipe = clamp(uMix * 1.38 - (1.0 - prevDepth) * 0.38, 0.0, 1.0);
      float smoothMask = smoothstep(0.0, 1.0, depthWipe);
      finalCol = mix(prevCol, curCol, smoothMask);
    }

    // Subtle edge vignette & archival micro-grain
    float dist = distance(vUv, vec2(0.5, 0.48));
    float vig = smoothstep(0.36, 0.98, dist);
    finalCol.rgb *= 1.0 - vig * 0.2;

    float grain = (hash12(gl_FragCoord.xy) - 0.5) * 0.018;
    finalCol.rgb = clamp(finalCol.rgb + grain, 0.0, 1.0);

    gl_FragColor = finalCol;
  }
`;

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

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function createGlTexture(
  gl: WebGLRenderingContext,
  img?: HTMLImageElement
): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (img) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  } else {
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([128, 128, 128, 255])
    );
  }
  return tex;
}

/**
 * DepthPortalCanvas
 *
 * WebGL 2.5D Depth-Map Cinema Portal:
 * Uses monocular depth maps to render continuous optical parallax,
 * depth-masked scene cross-transitions, and live-session rack-focus.
 * Automatically falls back to static ScenarioImage if WebGL or depthMapUrl is unavailable.
 */
export function DepthPortalCanvas({
  imageUrl,
  depthMapUrl,
  alt,
  title,
  fallbackGradient = "from-stone-900 via-stone-800 to-stone-950",
  className = "",
  interactive = true,
  focusDepth = 0,
  zoomAmount = 0,
  scrim = false,
}: DepthPortalCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);

  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    targetFocus: focusDepth,
    curFocus: focusDepth,
    targetZoom: zoomAmount,
    curZoom: zoomAmount,
    mix: 1,
    mixStartMs: 0,
    visible: true,
    dirty: true,
    texAspect: 4 / 3,
    prevTexAspect: 4 / 3,
    texW: 1200,
    texH: 900,
  });

  const glRef = useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
    curImgTex: WebGLTexture;
    curDepthTex: WebGLTexture;
    prevImgTex: WebGLTexture;
    prevDepthTex: WebGLTexture;
    wake: () => void;
  } | null>(null);

  useEffect(() => {
    stateRef.current.targetFocus = focusDepth;
    stateRef.current.targetZoom = zoomAmount;
    stateRef.current.dirty = true;
    glRef.current?.wake();
  }, [focusDepth, zoomAmount]);

  // Initialize WebGL pipeline once
  useEffect(() => {
    if (prefersReducedMotion || !imageUrl || !depthMapUrl) {
      setWebglReady(false);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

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

    const curImgTex = createGlTexture(gl);
    const curDepthTex = createGlTexture(gl);
    const prevImgTex = createGlTexture(gl);
    const prevDepthTex = createGlTexture(gl);

    if (!curImgTex || !curDepthTex || !prevImgTex || !prevDepthTex) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);
    const uImage = gl.getUniformLocation(program, "uImage");
    const uDepth = gl.getUniformLocation(program, "uDepth");
    const uPrevImage = gl.getUniformLocation(program, "uPrevImage");
    const uPrevDepth = gl.getUniformLocation(program, "uPrevDepth");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uStrength = gl.getUniformLocation(program, "uStrength");
    const uMix = gl.getUniformLocation(program, "uMix");
    const uFocus = gl.getUniformLocation(program, "uFocus");
    const uZoom = gl.getUniformLocation(program, "uZoom");
    const uCanvasAspect = gl.getUniformLocation(program, "uCanvasAspect");
    const uTexAspect = gl.getUniformLocation(program, "uTexAspect");
    const uPrevTexAspect = gl.getUniformLocation(program, "uPrevTexAspect");
    const uTexelSize = gl.getUniformLocation(program, "uTexelSize");

    gl.uniform1i(uImage, 0);
    gl.uniform1i(uDepth, 1);
    gl.uniform1i(uPrevImage, 2);
    gl.uniform1i(uPrevDepth, 3);

    let rafId = 0;
    let disposed = false;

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
      stateRef.current.dirty = true;
    };

    const drawFrame = (now: number) => {
      rafId = 0;
      if (disposed || !stateRef.current.visible || document.hidden) return;

      const s = stateRef.current;
      s.curX += (s.targetX - s.curX) * 0.12;
      s.curY += (s.targetY - s.curY) * 0.12;
      s.curFocus += (s.targetFocus - s.curFocus) * 0.1;
      s.curZoom += (s.targetZoom - s.curZoom) * 0.1;

      if (s.mix < 1) {
        const elapsed = now - s.mixStartMs;
        const t = Math.min(1, elapsed / 680);
        // Smooth ease-out cubic
        s.mix = 1 - Math.pow(1 - t, 3);
      }

      gl.useProgram(program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, curImgTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, curDepthTex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, prevImgTex);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, prevDepthTex);

      const canvasAspect = canvas.width / Math.max(1, canvas.height);
      gl.uniform2f(uOffset, s.curX, s.curY);
      gl.uniform1f(uStrength, 0.028);
      gl.uniform1f(uMix, s.mix);
      gl.uniform1f(uFocus, s.curFocus);
      gl.uniform1f(uZoom, s.curZoom);
      gl.uniform1f(uCanvasAspect, canvasAspect);
      gl.uniform1f(uTexAspect, s.texAspect);
      gl.uniform1f(uPrevTexAspect, s.prevTexAspect);
      gl.uniform2f(uTexelSize, 1 / Math.max(1, s.texW), 1 / Math.max(1, s.texH));

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      const settled =
        Math.abs(s.targetX - s.curX) < 0.0008 &&
        Math.abs(s.targetY - s.curY) < 0.0008 &&
        Math.abs(s.targetFocus - s.curFocus) < 0.001 &&
        Math.abs(s.targetZoom - s.curZoom) < 0.001 &&
        s.mix >= 0.999;

      if (!settled) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        s.dirty = false;
      }
    };

    const wake = () => {
      if (disposed || rafId || !stateRef.current.visible || document.hidden) {
        return;
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    glRef.current = {
      gl,
      program,
      curImgTex,
      curDepthTex,
      prevImgTex,
      prevDepthTex,
      wake,
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (stateRef.current.visible && !document.hidden) {
        drawFrame(performance.now());
      }
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        stateRef.current.visible = Boolean(entry?.isIntersecting);
        if (stateRef.current.visible) wake();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const modeObserver = new MutationObserver(() => {
      stateRef.current.dirty = true;
      wake();
    });
    modeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode", "data-culture"],
    });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      modeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      glRef.current = null;
      gl.deleteTexture(curImgTex);
      gl.deleteTexture(curDepthTex);
      gl.deleteTexture(prevImgTex);
      gl.deleteTexture(prevDepthTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [prefersReducedMotion]);

  // Swap textures when scenario image or depth map changes
  const prevUrlsRef = useRef<{ img?: string; depth?: string }>({});
  const hasLoadedInitialRef = useRef<boolean>(false);

  useEffect(() => {
    const ctx = glRef.current;
    if (!ctx || !imageUrl || !depthMapUrl || prefersReducedMotion) return;

    let cancelled = false;
    const { gl } = ctx;

    const prevImgUrl = prevUrlsRef.current.img;
    const prevDepthUrl = prevUrlsRef.current.depth;
    const hadPrevious = hasLoadedInitialRef.current && prevImgUrl && prevDepthUrl;

    Promise.all([loadImage(imageUrl), loadImage(depthMapUrl)])
      .then(async ([imgEl, depthEl]) => {
        if (cancelled || !glRef.current) return;

        if (hadPrevious && prevImgUrl && prevDepthUrl) {
          try {
            const [pImg, pDepth] = await Promise.all([
              loadImage(prevImgUrl),
              loadImage(prevDepthUrl),
            ]);
            if (cancelled || !glRef.current) return;
            gl.bindTexture(gl.TEXTURE_2D, ctx.prevImgTex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pImg);
            gl.bindTexture(gl.TEXTURE_2D, ctx.prevDepthTex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pDepth);
            stateRef.current.prevTexAspect =
              pImg.naturalWidth / Math.max(1, pImg.naturalHeight);
            stateRef.current.mix = 0;
            stateRef.current.mixStartMs = performance.now();
          } catch {
            stateRef.current.mix = 1;
          }
        } else {
          stateRef.current.mix = 1;
        }

        gl.bindTexture(gl.TEXTURE_2D, ctx.curImgTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
        gl.bindTexture(gl.TEXTURE_2D, ctx.curDepthTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, depthEl);

        stateRef.current.texAspect =
          imgEl.naturalWidth / Math.max(1, imgEl.naturalHeight);
        stateRef.current.texW = imgEl.naturalWidth || 1200;
        stateRef.current.texH = imgEl.naturalHeight || 900;
        stateRef.current.dirty = true;

        prevUrlsRef.current = { img: imageUrl, depth: depthMapUrl };
        hasLoadedInitialRef.current = true;
        setWebglReady(true);
        ctx.wake();
      })
      .catch(() => {
        if (!cancelled) setWebglFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [imageUrl, depthMapUrl, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || prefersReducedMotion || e.pointerType === "touch") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    stateRef.current.targetX = Math.max(-1, Math.min(1, nx));
    stateRef.current.targetY = Math.max(-1, Math.min(1, ny));
    glRef.current?.wake();
  };

  const handlePointerLeave = () => {
    stateRef.current.targetX = 0;
    stateRef.current.targetY = 0;
    glRef.current?.wake();
  };

  const useFallback =
    Boolean(prefersReducedMotion) || webglFailed || !depthMapUrl || !imageUrl;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden bg-[#0b0a09] ${className}`}
    >
      {/* Crisp baseline image always rendered underneath until WebGL canvas is ready */}
      <ScenarioImage
        src={imageUrl}
        alt={alt}
        title={title}
        fallbackGradient={fallbackGradient}
        className={`w-full h-full transition-opacity duration-300 ${
          !useFallback && webglReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        scrim={false}
      />

      {!useFallback && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full block transition-opacity duration-300 ${
            webglReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {scrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a09]/80 via-[#0b0a09]/15 to-transparent"
        />
      )}
    </div>
  );
}

export default DepthPortalCanvas;
