 
 
 
 
 
 
 
 
 
 
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const [names = 'none', W = '844', H = '390', simS = '12', extra = ''] = process.argv.slice(2);
(async () => {
  const REAL = !!process.env.REAL, NFR = +(process.env.FRAMES || 8), log = (...a) => console.error(...a);
  const browser = await chromium.launch({ args: REAL ? ['--enable-gpu', '--ignore-gpu-blocklist'] : ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader', '--enable-features=Vulkan'], channel: process.env.CHANNEL || undefined });
  const outDir = process.env.OUTDIR || path.resolve(__dirname, 'tmp/shots'); fs.mkdirSync(outDir, { recursive: true });
  const grab = async (file, tag, q) => {
    const page = await browser.newPage({ viewport: { width: Math.min(+W, 1600), height: Math.min(+H, 900) }, deviceScaleFactor: 1 });
    page.on('pageerror', e => log('pageerror:', e.message));
    await page.goto('file://' + path.resolve(__dirname, file) + `?dev&manual&w=${W}&h=${H}&gov=0&backend=webgl2` + (extra ? '&' + extra : '') + (q ? '&' + q : ''));
    await page.evaluate(async () => { await window.__ski.boot(); });
    const r = await page.evaluate(async ([s, nfr, drain]) => {
      const pilot = window.__ski.pilot(); window.__ski.sim(s, pilot, { draw: false });
      if (drain) { const gl = __perf.gl, a = gl.drawElementsInstanced, b = gl.drawArraysInstanced; gl.drawElementsInstanced = () => { }; gl.drawArraysInstanced = () => { }; for (let i = 0; i < drain; i++) { window.__ski.input().script = pilot(window.__ski.game().runT); window.__ski.frame(); } gl.drawElementsInstanced = a; gl.drawArraysInstanced = b; }
      for (let i = 0; i < nfr; i++) { window.__ski.input().script = pilot(window.__ski.game().runT); window.__ski.frame(); }
      const cap = await window.__ski.app().gfx.capture(); let b = ''; const u = new Uint8Array(cap.data.buffer, cap.data.byteOffset, cap.data.byteLength);
      for (let k = 0; k < u.length; k += 0x6000) b += String.fromCharCode.apply(null, u.subarray(k, k + 0x6000));
      return { w: cap.w, h: cap.h, raw: btoa(b), png: await window.__ski.shot() };
    }, [+simS, NFR, +(process.env.DRAIN || 0)]);
    fs.writeFileSync(path.join(outDir, `diff-${W}${process.env.TAG ? '-' + process.env.TAG : ''}-${tag}.png`), Buffer.from(r.png.split(',')[1], 'base64'));
    await page.close(); return { w: r.w, h: r.h, px: Buffer.from(r.raw, 'base64') };
  };
  const cmp = (a, b) => { let n = 0, sum = 0, mx = 0; const N = a.w * a.h; for (let i = 0; i < N; i++) { const d = Math.max(Math.abs(a.px[i * 4] - b.px[i * 4]), Math.abs(a.px[i * 4 + 1] - b.px[i * 4 + 1]), Math.abs(a.px[i * 4 + 2] - b.px[i * 4 + 2])); if (d > 8) n++; sum += d; if (d > mx) mx = d; } return `不同像素（差>8/255）${(100 * n / N).toFixed(3)}%  平均差 ${(sum / N).toFixed(3)}  最大差 ${mx}`; };
  const BQ = process.env.BASEQ || '';
  const A = await grab('tmp/dev-perf.html', 'base', BQ); log('base', A.w, A.h);
  const A2 = process.env.NOCTL ? A : await grab('tmp/dev-perf.html', 'base2', BQ);
  console.log(`# 画面对比 ${W}x${H}，模拟 ${simS} 秒后第 ${NFR} 帧 ${extra}`);
  if (!process.env.NOCTL) console.log(`对照（原版 vs 原版再加载一次）: ${cmp(A, A2)}`);
  for (const nm of names.split(',').filter(x => x && x !== 'none')) { const isQ = nm === 'default' || nm.includes('='), B = isQ ? await grab('tmp/dev-perf.html', nm.replace(/[^\w=-]+/g, '_'), nm === 'default' ? '' : nm.replace(/\+/g, '&')) : await grab(`tmp/dev-perf-${nm}.html`, nm); console.log(`${nm} vs 原版: ${cmp(A, B)}`); }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
