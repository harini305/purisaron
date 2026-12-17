'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { calm, goTo } from '@/lib/bus';
const IMG = [['/img/hero1.webp', 1915 / 1856, 0.5, 0.60, 'A dolphin leaping from the sea off Lovina'], ['/img/hero2.webp', 1920 / 1105, 0.5, 0.5, 'The hotel pool beside the sea']];
const FS = `precision highp float;uniform sampler2D A,B;uniform vec2 c,res,fa,fb;uniform float ia,ib,p,seed,zoom;uniform vec4 D[8];varying vec2 v;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb3(vec2 q){return n(q)*.55+n(q*2.1+3.)*.3+n(q*4.3+9.)*.15;}
vec2 cov(vec2 u,float ia,vec2 f){float ra=res.x/res.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);u=(u-.5)/zoom+.5;return u*s+(1.-s)*f;}
// Water drops. D = x, y, seconds since landing (negative while falling), strength
void water(float ra,out vec2 off,out float lit){off=vec2(0.);lit=0.;for(int i=0;i<8;i++){vec4 w=D[i];if(w.w<=0.)continue;vec2 q=(v-w.xy)*vec2(ra,1.);float d=length(q);vec2 dir=d>.0001?q/d:vec2(0.);
if(w.z<0.){float r=.026+.2*-w.z;float k=d/r;if(k<1.){off-=q*.75*k*k;lit+=.5*smoothstep(.45,1.,k)*dot(dir,vec2(.5,.8))+.95*smoothstep(.32,.0,length(q/r-vec2(-.35,-.4)));}continue;}
float fr=w.z*.4;float x=d-fr;float env=exp(-pow((x+.1)/(.11+w.z*.07),2.))*exp(-w.z*.85)*w.w*smoothstep(0.,.035,d)*smoothstep(0.,.08,w.z);float sl=cos(x*46.)*env;off+=dir*sl*.04;lit+=sl*(.34*dot(dir,normalize(vec2(-.5,-.85)))+.13);
lit+=.9*w.w*exp(-w.z*6.)*smoothstep(.022,.0,abs(d-.012-w.z*.16));}off/=vec2(ra,1.);}
void main(){float ra=res.x/res.y;vec2 off;float lit;water(ra,off,lit);vec2 u=v-off;
if(p<=0.){gl_FragColor=vec4(texture2D(A,cov(clamp(u,0.,1.),ia,fa)).rgb+lit,1.);return;}vec2 q=(u-c)*vec2(ra,1.);float d=length(q);vec2 dir=d>.0001?q/d:vec2(0.);
float ang=fb3(dir*2.2+seed+p*.8)-.5;
float reach=ra+1.;float R=pow(smoothstep(.2,1.,p),1.5)*reach;float e=R*(1.+ang*.5);
float swell=smoothstep(0.,.3,p)*(1.-smoothstep(.75,1.,p));float w=.16+R*.5+p*.3;float x=(d-e)/w;
float H=swell*exp(-x*x*(R>.001?1.:1.));
float tex=fb3(q*vec2(5.,9.)+seed+p*2.);
vec2 push=dir*H*min(d*1.1,.2)*(.75+.5*tex)+vec2(tex-.5,n(q*7.+seed)-.5)*H*.07;
vec2 ua=u-push/vec2(ra,1.);vec3 a=texture2D(A,cov(clamp(ua,0.,1.),ia,fa)).rgb;
float light=dot(dir,normalize(vec2(-.5,-.85)));a+=H*(.2*light*smoothstep(0.,.25,d)*-sign(x+.001)*smoothstep(0.,.3,abs(x))+.1*(tex-.45));
float wet=(1.-smoothstep(.7,1.,p));float g=smoothstep(e,e-.75,d);
vec2 wb=vec2(n(q*vec2(4.,11.)+p*5.)-.5,n(q*vec2(5.,13.)-p*4.)-.5)*.1*wet*(1.-g*.6);
vec3 b=texture2D(B,cov(clamp(u+wb,0.,1.),ib,fb)).rgb;b=b*(1.-.38*smoothstep(e-.35,e,d)*wet)+.12*wet*smoothstep(.62,.8,tex)*(1.-g);
float m=smoothstep(e+.004,e-.004,d)*step(.0005,R);
vec3 col=mix(a,b,m);
float rim=exp(-abs(d-e)/(.018+.03*tex))*step(.0005,R)*wet;float drops=smoothstep(.74,.82,n(q*95.+dir*p*-12.+seed))*exp(-abs(d-e-.05)/.085)*step(.0005,R)*wet;
col=mix(col,vec3(.93,.97,1.),clamp(rim*.75*(.45+tex)+drops*.8,0.,.92));gl_FragColor=vec4(col+lit,1.);}`;
export default function Hero() {
  const cv = useRef(null), box = useRef(null); const [still, setStill] = useState(0);
  useEffect(() => {
    const el = cv.current, host = box.current; let dead = false, cur = 0, busy = false, vis = true, timer, gl, tw, k = 0, intro;
    const spots = [[0.46, 0.4], [0.72, 0.36], [0.28, 0.45], [0.6, 0.3]];
    if (calm()) return;
    try { gl = el.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch { /* no WebGL */ }
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => go(), 6500); };
    if (!gl) { timer = setInterval(() => setStill((s) => 1 - s), 7000); return () => clearInterval(timer); }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); timer = setInterval(() => setStill((s) => 1 - s), 7000); return () => clearInterval(timer); }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(pr, n); const st = { p: 0, z: 1, c: [0.5, 0.4], seed: 1 }; const tex = [];
    const drops = new Float32Array(32); let slot = 0, raf = 0, last = 0, aim = null, mv = null;
    const rain = (t) => { const dt = Math.min(0.05, (t - last) / 1000); last = t; let live = false;
      for (let i = 0; i < 8; i++) { if (drops[i * 4 + 3] <= 0) continue; drops[i * 4 + 2] += dt; if (drops[i * 4 + 2] > 4.5) drops[i * 4 + 3] = 0; else live = true; }
      draw(); raf = live && vis && !dead ? requestAnimationFrame(rain) : 0; };
    const drop = (x, y, power, fall) => { if (dead || !tex[1]) return; drops.set([x, y, -fall, power], slot * 4); slot = (slot + 1) % 8; if (!raf) { last = performance.now(); raf = requestAnimationFrame(rain); } };
    const draw = () => { if (!tex[0] || !tex[1]) return; const o = 1 - cur; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[cur]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[o]);
      gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1); gl.uniform1f(U('ia'), IMG[cur][1]); gl.uniform1f(U('ib'), IMG[o][1]); gl.uniform2f(U('fa'), IMG[cur][2], IMG[cur][3]); gl.uniform2f(U('fb'), IMG[o][2], IMG[o][3]);
      gl.uniform2f(U('res'), el.width, el.height); gl.uniform2f(U('c'), ...st.c); gl.uniform1f(U('p'), st.p); gl.uniform1f(U('seed'), st.seed); gl.uniform1f(U('zoom'), st.z); gl.uniform4fv(U('D[0]'), drops); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const size = () => { const s = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.25 : 1.5); el.width = Math.round(host.clientWidth * s); el.height = Math.round(host.clientHeight * s); gl.viewport(0, 0, el.width, el.height); draw(); };
    const go = () => { if (dead || busy) return; if (!vis || document.hidden || !tex[1]) return wait(); busy = true; st.c = aim || spots[k % 4]; aim = null; st.seed = 3.7 * ++k; st.p = 0;
      tw = gsap.timeline({ onUpdate: () => raf || draw(), onComplete: () => { cur = 1 - cur; st.p = 0; busy = false; draw(); wait(); } }).to(st, { p: 1, duration: 2.3, ease: 'power1.inOut' }).to(st, { z: st.z > 1.01 ? 1 : 1.03, duration: 2.3, ease: 'sine.inOut' }, 0); };
    const load = async (i) => { const im = new Image(); im.src = innerWidth < 700 ? IMG[i][0].replace('.webp', '-s.webp') : IMG[i][0]; await im.decode(); if (dead) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); tex[i] = t; };
    load(0).then(() => load(1)).then(() => { if (dead) return; size(); el.style.opacity = 1; timer = setTimeout(() => go(), 6500); intro = setTimeout(() => { if (!slot) drop(0.8, 0.62, 1, 0.3); }, 900); }).catch(() => {});
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (!vis) drops.fill(0); }); io.observe(host); const ro = new ResizeObserver(size); ro.observe(host);
    const at = (e) => { const b = host.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
    // A click or tap lets a drop fall there. The next photo then breaks through at the same point.
    const tap = (e) => { if (e.target.closest('a,button')) return; const q = at(e); drop(q[0], q[1], 1, 0.2); if (!busy) aim = q; };
    // A moving mouse leaves small ripples, and none when it is still.
    const move = (e) => { if (e.pointerType !== 'mouse' || !vis) return; const t = performance.now(); if (!mv) { mv = [e.clientX, e.clientY, t]; return; } const d = Math.hypot(e.clientX - mv[0], e.clientY - mv[1]), ms = t - mv[2]; if (d < 80 || ms < 130) return; mv = [e.clientX, e.clientY, t]; if (ms < 900) drop(...at(e), Math.min(0.42, 0.14 + (d / ms) * 0.16), 0); };
    host.addEventListener('click', tap); host.addEventListener('pointermove', move, { passive: true });
    return () => { dead = true; clearTimeout(timer); clearTimeout(intro); cancelAnimationFrame(raf); tw?.kill(); io.disconnect(); ro.disconnect(); host.removeEventListener('click', tap); host.removeEventListener('pointermove', move); };
  }, []);
  return (<section className="hero" ref={box} aria-label="Welcome">
    <div className="hero-media">{IMG.map((m, i) => <picture key={i}><source media="(max-width:699px)" srcSet={m[0].replace('.webp', '-s.webp')} /><img src={m[0]} alt={m[4]} fetchPriority={i ? 'low' : 'high'} loading={i ? 'lazy' : 'eager'} style={{ opacity: still === i ? 1 : 0, objectPosition: `${m[2] * 100}% ${m[3] * 100}%` }} /></picture>)}<canvas ref={cv} aria-hidden="true" /></div>
    <div className="hero-copy"><h1>Wake up where the dolphins swim</h1><p>A 40-room beach hotel on the quiet north coast of Bali, with three pools and private pool villas.</p>
      <div className="row"><a href="#book" className="btn light" onClick={(e) => { e.preventDefault(); goTo('book'); }}>Book a stay</a><a href="#rooms" className="btn ghost" onClick={(e) => { e.preventDefault(); goTo('rooms'); }}>See the rooms</a></div></div>
  </section>);
}
