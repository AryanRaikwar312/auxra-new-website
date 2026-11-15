// CRT WebGL renderer — extracted from @designcodeio/threeui for local use
import { CRT_STYLES, type CrtVariant, type CrtStyle } from './crtScreens';
import { CRT_VERTEX_SHADER, CRT_FRAGMENT_SHADER } from './crtShaders';

export interface CrtOptions {
  variant: CrtVariant;
  speed: number;
  typeSpeed: number;
  motion: number;
  brightness: number;
  opacity: number;
  hue: number;
  saturation: number;
}

export const CRT_DEFAULTS: CrtOptions = {
  variant: 'terminal',
  speed: 1,
  typeSpeed: 1,
  motion: 1,
  brightness: 1,
  opacity: 1,
  hue: 0,
  saturation: 1,
};

export const CRT_VARIANTS: CrtVariant[] = ['terminal', 'cinematic', 'blue-screen', 'nintendo'];

export function crtStyle(variant: CrtVariant): CrtStyle {
  return CRT_STYLES[variant] ?? CRT_STYLES.terminal;
}

const t = (s: string, c: string = 'p') => ({ t: s, c });
const dots = (n: number) => '·'.repeat(n);

const TERMINAL_LINES = [
  [t('auxra DIGITAL SYSTEM v2.5.0'), t('  (c) 2026 auxra', 'd')],
  [t('DIGITAL GROWTH BROADCAST  REV A  SYSTEM ONLINE', 'd')],
  [],
  [t('Initializing auxra CORE SYSTEM '), t(`${dots(13)} `, 'd'), t('OK', 'a')],
  [t('Loading Digital Growth Engine '), t(`${dots(14)} `, 'd'), t('OK', 'a')],
  [t('Connecting AI Automation Network '), t(`${dots(11)} `, 'd'), t('ONLINE', 'a')],
  [t('Activating Web Architecture Module '), t(`${dots(9)} `, 'd'), t('READY', 'a')],
  [t('Initializing WhatsApp AI Agents '), t(`${dots(12)} `, 'd'), t('ACTIVE', 'a')],
  [t('Loading RAG & Intelligent Workflows '), t(`${dots(8)} `, 'd'), t('READY', 'a')],
  [t('Connecting Growth Marketing Engine '), t(`${dots(9)} `, 'd'), t('OK', 'a')],
  [t('Activating Creative Intelligence '), t(`${dots(11)} `, 'd'), t('ONLINE', 'a')],
  [t('Optimizing Brand Performance '), t(`${dots(15)} `, 'd'), t('READY', 'a')],
  [t('Launching Business Automation '), t(`${dots(14)} `, 'd'), t('OK', 'a')],
  [],
  [t('SYSTEM STATUS: '), t('ALL MODULES OPERATIONAL', 'h')],
  [],
  [t('AGENCY: '), t('auxra DIGITAL & AI', 'h')],
  [t('MISSION: '), t('BUILD. AUTOMATE. SCALE.', 'a')],
  [],
  [t("WE DON'T JUST BUILD WEBSITES.", 'd')],
  [t('WE BUILD DIGITAL EXPERIENCES.')],
  [],
  [t("WE DON'T JUST RUN CAMPAIGNS.", 'd')],
  [t('WE DRIVE BUSINESS GROWTH.')],
  [],
  [t("WAKE UP. BUILD WHAT'S NEXT.", 'h')],
];

const COLORS: Record<string, { fill: string; glow: string }> = {
  p: { fill: '#8df0b4', glow: 'rgba(28,236,132,0.95)' },
  d: { fill: '#4f9a76', glow: 'rgba(28,236,132,0.45)' },
  a: { fill: '#ffba5e', glow: 'rgba(255,150,52,0.95)' },
  h: { fill: '#eafff3', glow: 'rgba(120,255,190,0.95)' },
};

function lineLen(line: { t: string; c: string }[]) {
  return line.reduce((u, item) => u + item.t.length, 0);
}

const TOTAL_CHARS = TERMINAL_LINES.reduce((s, u) => s + lineLen(u), 0);
const MAX_LINE_LEN = Math.max(...TERMINAL_LINES.map(lineLen));
const MAX_BACKING_PX = 1920;
const MIN_BACKING_PX = 640;
const MAX_TOTAL_PX = 24e5;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create CRT shader');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    throw new Error(gl.getShaderInfoLog(shader) ?? 'CRT shader compilation failed');
  return shader;
}

export function createCrtRenderer(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  getOptions: () => CrtOptions,
) {
  const rawGl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    depth: false,
    premultipliedAlpha: false,
  });
  if (!rawGl) throw new Error('CRT requires WebGL');
  const gl: WebGLRenderingContext = rawGl;

  const textCanvas = document.createElement('canvas');
  const rawCtx = textCanvas.getContext('2d');
  if (!rawCtx) throw new Error('CRT text canvas unavailable');
  const ctx: CanvasRenderingContext2D = rawCtx;

  const vs = compileShader(gl, gl.VERTEX_SHADER, CRT_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, CRT_FRAGMENT_SHADER);
  const prog = gl.createProgram();
  if (!prog) throw new Error('Unable to create CRT program');
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(prog) ?? 'CRT link failed');
  gl.useProgram(prog);

  const vbuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPosLoc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPosLoc);
  gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(prog, name);
  const uTex = u('uTex'), uRes = u('uRes'), uTime = u('uTime'), uMotion = u('uMotion');
  const uCurve = u('uCurve'), uScan = u('uScan'), uScanDepth = u('uScanDepth');
  const uTriad = u('uTriad'), uGrille = u('uGrille'), uChroma = u('uChroma');
  const uBar = u('uBar'), uFlicker = u('uFlicker'), uGrain = u('uGrain');
  const uNoise = u('uNoise'), uVignette = u('uVignette'), uMono = u('uMono');
  const uGain = u('uGain'), uHalo = u('uHalo'), uSheen = u('uSheen'), uRoom = u('uRoom');

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(uTex, 0);

  let M = 1, b = 1, P = 1, B = 1, c = 14, X = 20, v = 0, A = 8, y = 0, U = 0, L = 0;
  let p = false, S = true, R = 0, D = -1, _ = -1;
  let completedTime = 0;
  let currentVariant: CrtVariant = 'terminal';
  let a = crtStyle(currentVariant);
  const startTime = performance.now();

  const applyUniforms = () => {
    gl.useProgram(prog);
    gl.uniform2f(uCurve, a.curve[0], a.curve[1]);
    gl.uniform1f(uScanDepth, a.scanDepth);
    gl.uniform1f(uGrille, a.grille);
    gl.uniform1f(uChroma, a.chroma);
    gl.uniform1f(uBar, a.bar);
    gl.uniform1f(uFlicker, a.flicker);
    gl.uniform1f(uGrain, a.grain);
    gl.uniform1f(uNoise, a.noise);
    gl.uniform1f(uVignette, a.vignette);
    gl.uniform1f(uMono, a.mono);
    gl.uniform1f(uGain, a.gain);
    gl.uniform1f(uHalo, a.halo);
    gl.uniform3f(uSheen, a.sheen[0], a.sheen[1], a.sheen[2]);
    gl.uniform3f(uRoom, a.room[0], a.room[1], a.room[2]);
    const filter = a.filtering === 'nearest' ? gl.NEAREST : gl.LINEAR;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  };

  const recalcMetrics = () => {
    v = b * 0.135;
    X = b * 0.74 / TERMINAL_LINES.length;
    c = Math.max(5, Math.min(X * 0.8, M * 0.88 / (Math.max(MAX_LINE_LEN, 1) * 0.62)));
    ctx.font = `600 ${c.toFixed(2)}px ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace`;
    A = ctx.measureText('M').width || c * 0.6;
  };

  const applyColor = (code: string, isGlow: boolean) => {
    const col = COLORS[code] ?? COLORS.p;
    ctx.fillStyle = col.fill;
    ctx.shadowColor = isGlow ? col.glow : 'transparent';
    ctx.shadowBlur = isGlow ? c * 0.38 : 0;
  };

  const drawText = (visibleLimit: number) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#03100a';
    ctx.fillRect(0, 0, M, b);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `600 ${c.toFixed(2)}px ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace`;

    let remaining = visibleLimit;
    let r = v;
    y = Math.floor((M - MAX_LINE_LEN * A) / 2);
    U = v;

    for (const line of TERMINAL_LINES) {
      const lineTotal = lineLen(line);
      const h = visibleLimit === Infinity ? Infinity : Math.min(remaining, lineTotal);
      let E = Math.floor((M - MAX_LINE_LEN * A) / 2);
      let w = 0;

      for (const seg of line) {
        let txt = seg.t;
        if (h !== Infinity) {
          const avail = h - w;
          if (avail <= 0) break;
          if (avail < txt.length) txt = txt.slice(0, avail);
        }
        if (txt.length) {
          applyColor(seg.c, true);
          ctx.fillText(txt, E, r);
          applyColor(seg.c, false);
          ctx.fillText(txt, E, r);
          E += A * txt.length;
        }
        w += seg.t.length;
        if (h !== Infinity && w >= h) break;
      }
      y = E;
      U = r;
      if (h !== Infinity) remaining -= h;
      r += X;
      if (h !== Infinity && remaining <= 0) break;
    }
  };

  const drawCursor = () => {
    ctx.shadowColor = COLORS.p.glow;
    ctx.shadowBlur = c * 0.42;
    ctx.fillStyle = '#bdf8d2';
    ctx.fillRect(y, U + c * 0.06, Math.max(A * 0.92, 4), c * 0.96);
    ctx.shadowBlur = 0;
    ctx.fillRect(y, U + c * 0.06, Math.max(A * 0.92, 4), c * 0.96);
  };

  const upload = () => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    S = false;
  };

  const resize = () => {
    const rect = host.getBoundingClientRect();
    P = Math.max(1, rect.width);
    B = Math.max(1, rect.height);
    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    let bw = Math.max(MIN_BACKING_PX, Math.round(Math.min(P * dpr, MAX_BACKING_PX)));
    let bh = Math.max(1, Math.round(bw * B / P));
    if (bw * bh > MAX_TOTAL_PX) {
      const scale = Math.sqrt(MAX_TOTAL_PX / (bw * bh));
      bw = Math.round(bw * scale);
      bh = Math.round(bh * scale);
    }
    const surf = a.surface;
    const tw = surf.mode === 'fixed' ? (surf.width ?? bw)
      : surf.mode === 'cap' ? Math.min(bw, surf.width ?? bw)
      : bw;
    const th = surf.mode === 'fixed' ? (surf.height ?? bh) : Math.max(1, Math.round(tw * bh / bw));

    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    if (textCanvas.width !== tw || textCanvas.height !== th) {
      textCanvas.width = tw;
      textCanvas.height = th;
      M = tw;
      b = th;
      recalcMetrics();
      D = -1;
      _ = -1;
      R = 0;
      S = true;
    }
    gl.useProgram(prog);
    gl.viewport(0, 0, bw, bh);
    gl.uniform2f(uRes, bw, bh);
    gl.uniform1f(uScan, Math.max(120, Math.min(B * a.scanDensity, 900)));
    gl.uniform1f(uTriad, Math.max(2, a.triadCss * bw / P));
  };

  const updateTerminal = (now: number) => {
    const f = p ? Infinity : Math.floor(L);
    const blink = Math.floor((now - startTime) / 420) % 2 === 0 ? 1 : 0;
    const shouldUpdate = p ? blink !== _ : now - R > 42;
    if (
      (f === D && blink === _ && !shouldUpdate) ||
      (!p && now - R <= 42 && f === D && blink === _)
    ) {
      return;
    }
    drawText(f);
    if (blink) drawCursor();
    R = now;
    D = f;
    _ = blink;
    S = true;
  };

  applyUniforms();

  return {
    resize,
    render(now: number) {
      const opts = getOptions();
      const variant: CrtVariant = (CRT_STYLES[opts.variant] ? opts.variant : 'terminal') as CrtVariant;
      if (variant !== currentVariant) {
        currentVariant = variant;
        a = crtStyle(currentVariant);
        applyUniforms();
        L = 0;
        p = false;
        D = -1;
        _ = -1;
        R = 0;
        resize();
      }

      const elapsed = (now - startTime) * 1e-3 * opts.speed;

      if (currentVariant === 'terminal') {
        if (!p) {
          L += 4.4 * opts.typeSpeed;
          if (L >= TOTAL_CHARS) {
            L = TOTAL_CHARS;
            p = true;
            completedTime = now;
          }
        } else if (completedTime > 0 && now - completedTime > 6500) {
          L = 0;
          p = false;
          completedTime = 0;
          D = -1;
          _ = -1;
        }
        updateTerminal(now);
      } else {
        if (now - R >= a.redrawMs || S) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = a.background;
          ctx.fillRect(0, 0, M, b);
          R = now;
          S = true;
        }
      }

      if (S) upload();

      gl.useProgram(prog);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uMotion, opts.motion);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(vbuf);
      gl.deleteTexture(tex);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
