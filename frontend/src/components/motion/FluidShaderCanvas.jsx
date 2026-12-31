import React, { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

const PALETTES = {
  home: {
    base: [0.027, 0.051, 0.106],      // Midnight navy #070D1B
    colorA: [0.10, 0.21, 0.42],       // Deep royal sapphire
    colorB: [0.83, 0.70, 0.46],       // Liquid champagne gold
    colorC: [0.22, 0.36, 0.62],       // Soft slate steel
    cssFallback: 'radial-gradient(ellipse at 70% 35%, rgba(212,180,117,0.28), transparent 52%), radial-gradient(ellipse at 18% 75%, rgba(26,46,86,0.85), transparent 58%)',
  },
  authorized: {
    base: [0.031, 0.071, 0.149],      // Deep navy #081226
    colorA: [0.11, 0.28, 0.58],       // Royal blue
    colorB: [0.46, 0.66, 0.94],       // Luminous ice blue
    colorC: [0.78, 0.67, 0.45],       // Champagne rim
    cssFallback: 'radial-gradient(ellipse at 75% 35%, rgba(111,159,232,0.32), transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(21,42,84,0.8), transparent 60%)',
  },
  referral: {
    base: [0.027, 0.122, 0.129],      // Deep teal #071F21
    colorA: [0.05, 0.30, 0.31],       // Abyssal teal
    colorB: [0.30, 0.73, 0.65],       // Soft emerald/seafoam
    colorC: [0.86, 0.78, 0.61],       // Warm ivory-gold
    cssFallback: 'radial-gradient(ellipse at 75% 40%, rgba(76,187,165,0.3), transparent 54%), radial-gradient(ellipse at 20% 75%, rgba(15,67,69,0.85), transparent 60%)',
  },
  franchise: {
    base: [0.059, 0.067, 0.082],      // Architectural charcoal #0F1115
    colorA: [0.17, 0.19, 0.23],       // Smoked slate
    colorB: [0.84, 0.71, 0.46],       // Molten champagne gold
    colorC: [0.58, 0.44, 0.24],       // Burnished bronze
    cssFallback: 'radial-gradient(ellipse at 72% 38%, rgba(212,180,117,0.3), transparent 52%), radial-gradient(ellipse at 20% 80%, rgba(47,53,66,0.75), transparent 58%)',
  },
  'software-it': {
    base: [0.027, 0.082, 0.18],       // Deep cobalt #07152E
    colorA: [0.08, 0.24, 0.50],       // Steel blue
    colorB: [0.36, 0.63, 0.95],       // Crisp cyan-silver
    colorC: [0.70, 0.80, 0.94],       // Platinum glint
    cssFallback: 'radial-gradient(ellipse at 74% 36%, rgba(92,160,242,0.32), transparent 54%), radial-gradient(ellipse at 18% 82%, rgba(18,49,102,0.85), transparent 60%)',
  },
  'ai-automation': {
    base: [0.063, 0.055, 0.169],      // Velvet indigo #100E2B
    colorA: [0.19, 0.15, 0.45],       // Deep royal violet
    colorB: [0.58, 0.50, 0.96],       // Iridescent lavender
    colorC: [0.86, 0.74, 0.56],       // Warm pearl accent
    cssFallback: 'radial-gradient(ellipse at 74% 38%, rgba(148,128,245,0.32), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(44,36,104,0.85), transparent 60%)',
  },
  'education-training': {
    base: [0.027, 0.133, 0.106],      // Deep emerald #07221B
    colorA: [0.07, 0.30, 0.23],       // Botanical green
    colorB: [0.36, 0.71, 0.59],       // Soft sage-mint
    colorC: [0.88, 0.80, 0.62],       // Warm sunlit ivory
    cssFallback: 'radial-gradient(ellipse at 74% 38%, rgba(91,182,150,0.3), transparent 54%), radial-gradient(ellipse at 20% 80%, rgba(16,73,59,0.85), transparent 60%)',
  },
  'digital-marketing': {
    base: [0.137, 0.047, 0.078],      // Velvet burgundy #230C14
    colorA: [0.36, 0.10, 0.19],       // Rich wine
    colorB: [0.88, 0.51, 0.31],       // Warm terracotta amber
    colorC: [0.88, 0.74, 0.48],       // Champagne glow
    cssFallback: 'radial-gradient(ellipse at 74% 38%, rgba(224,130,78,0.32), transparent 54%), radial-gradient(ellipse at 18% 80%, rgba(89,29,49,0.85), transparent 60%)',
  },
};

const VERT_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_base;
  uniform vec3 u_colA;
  uniform vec3 u_colB;
  uniform vec3 u_colC;

  // Smooth simplex-like hash noise for organic liquid silk waves
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle pointer pull
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float mDist = length(p - m);
    p += (p - m) * exp(-mDist * 2.4) * 0.055;

    float t = u_time * 0.14;
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(0.0, t)),
      fbm(p * 1.45 + vec2(5.2, -t * 0.8))
    );
    vec2 r = vec2(
      fbm(p * 1.6 + 1.8 * q + vec2(1.7 + t * 0.4, 9.2)),
      fbm(p * 1.6 + 1.8 * q + vec2(8.3, 2.8 - t * 0.35))
    );

    float flow = fbm(p * 1.25 + 1.6 * r);

    // Flowing silk ridge highlights (luxury studio lighting look)
    float ridge1 = smoothstep(0.42, 0.72, sin(p.x * 2.6 + r.x * 4.5 + t * 1.6) * 0.5 + 0.5);
    float ridge2 = smoothstep(0.55, 0.92, flow);

    // Right-weighted luminous focal glow (so left editorial copy stays ultra legible!)
    float focal = exp(-length(p - vec2(0.32 * aspect, 0.06)) * 1.35);
    float leftFade = smoothstep(-0.62 * aspect, 0.28 * aspect, p.x);

    vec3 col = u_base;
    col = mix(col, u_colA, smoothstep(0.18, 0.85, flow) * 0.78);
    col = mix(col, u_colC, ridge1 * 0.28 * (0.35 + leftFade * 0.65));
    col = mix(col, u_colB, (ridge2 * 0.42 + focal * 0.26) * (0.32 + leftFade * 0.68));

    // Delicate specular silk crest
    float crest = pow(max(0.0, 1.0 - abs(flow - 0.58) * 9.0), 3.0);
    col += u_colB * crest * 0.22 * (0.35 + leftFade * 0.65);

    // Ultra-subtle film grain to eliminate gradient banding
    float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;
    col += grain;

    // Gentle vignette grounding edges
    float vig = 1.0 - dot(uv - 0.5, uv - 0.5) * 0.85;
    col *= clamp(vig, 0.68, 1.04);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Lightweight raw WebGL GLSL Fluid Silk & Liquid Light Shader background.
 * Zero R3F/Drei overhead, compiles instantly, responds organically to mouse & time,
 * keeps left-side typography high-contrast, and degrades cleanly to animated CSS gradients.
 */
export function FluidShaderCanvas({ palette = 'home', className = '' }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotionPreference();
  const cfg = PALETTES[palette] || PALETTES.home;

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const locPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_base'), cfg.base);
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_colA'), cfg.colorA);
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_colB'), cfg.colorB);
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_colC'), cfg.colorC);

    let targetMouse = [0.68, 0.48];
    let currMouse = [0.68, 0.48];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      // Render at half-res (0.75) for silky 60fps luxury softness + ultra-low GPU draw!
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25) * 0.75;
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse = [
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height,
      ];
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const start = performance.now();
    const render = (now) => {
      currMouse[0] += (targetMouse[0] - currMouse[0]) * 0.04;
      currMouse[1] += (targetMouse[1] - currMouse[1]) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, currMouse[0], currMouse[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [palette, reduced, cfg]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 animate-aurora-drift opacity-90"
        style={{ background: cfg.cssFallback }}
      />
      {!reduced && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-95"
        />
      )}
    </div>
  );
}
