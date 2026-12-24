// Spin wheel for the Andervic board. Listens for the "andervic_wheel" event sent by wheel-control.html through OBS.
// { action: "show" | "spin" | "hide", id, title, names: [...], winner: index, offset: 0-1 }
(function () {
  const css = `
  .awheel { position: absolute; left: 78px; width: 676px; z-index: 30; display: none; text-align: center; opacity: 0; transition: opacity .35s; }
  .awheel.on { display: block; } .awheel.in { opacity: 1; }
  .awheel .wt { display: inline-block; box-sizing: border-box; max-width: 100%; padding: 9px 26px 10px; border: 3px solid #d4a63a; border-radius: 10px; background: linear-gradient(180deg,#1e2432,#05070b);
    font: 38px/1.1 Anton, Impact, sans-serif; letter-spacing: 1px; color: #fff; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .awheel.in .wt { animation: awTitle .6s cubic-bezier(.2,1.4,.4,1); }
  @keyframes awTitle { 0% { transform: translateY(-50px) scale(.7); opacity: 0; } }
  .awheel .wd { position: relative; margin: 34px auto 0; }
  .awheel .disc { position: absolute; inset: 0; border-radius: 50%; background: #05070b; box-shadow: 0 0 0 20px #071a33, 0 0 0 24px #f2cf6b, 0 0 0 28px #7a5a1c, 0 12px 38px 20px rgba(0,0,0,.6); }
  .awheel.in .disc { animation: awIn .9s cubic-bezier(.2,1.3,.4,1); }
  @keyframes awIn { 0% { transform: scale(.05) rotate(-300deg); opacity: 0; } }
  .awheel.won .disc { animation: awGlow 1s ease-in-out infinite alternate; }
  @keyframes awGlow { to { box-shadow: 0 0 0 20px #071a33, 0 0 0 24px #fff2c4, 0 0 0 28px #f2cf6b, 0 0 60px 34px rgba(242,207,107,.75); } }
  .awheel .face { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 50%; will-change: transform; }
  .awheel .bulb { position: absolute; left: 50%; top: 50%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: #6b531d; }
  .awheel .bulb.lit { background: #fffbe8; box-shadow: 0 0 6px 2px #fff2c4, 0 0 14px 5px rgba(242,207,107,.9); }
  .awheel .rays { position: absolute; left: 50%; top: 50%; width: 1000px; height: 1000px; margin: -500px; opacity: 0; pointer-events: none; transition: opacity .4s;
    background: repeating-conic-gradient(rgba(242,207,107,.6) 0 6deg, transparent 6deg 18deg); -webkit-mask: radial-gradient(circle,#000 30%,transparent 68%); mask: radial-gradient(circle,#000 30%,transparent 68%); }
  .awheel.won .rays { opacity: 1; animation: awRays 24s linear infinite; } @keyframes awRays { to { transform: rotate(360deg); } }
  .awheel .conf { position: absolute; left: 50%; top: -120px; width: 832px; height: 900px; margin-left: -416px; z-index: 2; pointer-events: none; }
  .awheel .ptr { position: absolute; left: 50%; top: -38px; margin-left: -27px; z-index: 2; width: 54px; height: 66px; transform-origin: 50% 10%; background: linear-gradient(180deg,#fff2c4,#f2cf6b 50%,#b8862a); clip-path: polygon(0 0,100% 0,50% 100%); }
  .awheel .hub { position: absolute; left: 50%; top: 50%; width: 92px; height: 92px; margin: -46px; border-radius: 50%; box-sizing: border-box; border: 5px solid #f2cf6b; background: linear-gradient(160deg,#1d5fa8,#071a33);
    display: flex; align-items: center; justify-content: center; font: 42px/1 Anton, Impact, sans-serif; color: #fff; }
  .awheel .hub b { font-weight: normal; color: #f2cf6b; }
  .awheel .win { position: absolute; left: 0; right: 0; top: 50%; z-index: 3; transform: translateY(-50%) scale(.6); opacity: 0; padding: 16px 24px 20px; box-sizing: border-box;
    background: linear-gradient(180deg,#0f3a70,#051634); border: 5px solid #f2cf6b; border-radius: 14px; box-shadow: 0 0 44px rgba(242,207,107,.8); overflow: hidden; transition: transform .4s cubic-bezier(.2,1.5,.4,1), opacity .2s; }
  .awheel.won .win { opacity: 1; transform: translateY(-50%) scale(1); }
  .awheel.won .win { animation: awPulse 1.1s ease-in-out .5s infinite alternate; } @keyframes awPulse { to { transform: translateY(-50%) scale(1.045); } }
  .awheel .win::after { content: ""; position: absolute; top: 0; bottom: 0; left: -40%; width: 26%; transform: skewX(-20deg); background: linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent); }
  .awheel.won .win::after { animation: awShine 2s ease-in-out .3s infinite; } @keyframes awShine { 60%, 100% { left: 125%; } }
  .awheel .win .k { font: 34px/1 Anton, Impact, sans-serif; letter-spacing: 6px; color: #f2cf6b; }
  .awheel .win .n { margin-top: 10px; font: 72px/1.1 Anton, Impact, sans-serif; color: #fff; white-space: nowrap; }`;
  const COLORS = [["#1d5fa8", "#fff"], ["#d4a63a", "#111"], ["#0c2f5c", "#fff"], ["#f3ead8", "#111"]];
  const TAU = Math.PI * 2, SPIN_MS = 8000, WIND_MS = 600, BULBS = 28;

  window.AndervicWheel = function (root, place) {
    if (!document.getElementById("awheelCss")) { const s = document.createElement("style"); s.id = "awheelCss"; s.textContent = css; document.head.appendChild(s); }
    const el = document.createElement("div"); el.className = "awheel";
    el.innerHTML = '<div class="wt"></div><div class="wd"><div class="rays"></div><div class="disc"><canvas class="face" width="1200" height="1200"></canvas></div><div class="ptr"></div><canvas class="conf" width="832" height="900"></canvas><div class="hub">A<b>V</b></div><div class="win"><div class="k">WINNER</div><div class="n"></div></div></div>';
    root.appendChild(el);
    const q = (s) => el.querySelector(s), cv = q(".face"), g = cv.getContext("2d"), cf = q(".conf"), cg = cf.getContext("2d"), ptr = q(".ptr");
    const bulbs = Array.from({ length: BULBS }, () => q(".disc").appendChild(Object.assign(document.createElement("i"), { className: "bulb" })));
    let names = [], pegs = 16, angle = 0, raf = 0, lastId = null, hideT = 0, spinning = null, won = false, last = 0, flick = 0, bits = [], bursts = [];

    // the wheel face is drawn once and then turned; win = the slice to keep bright
    function draw(win) {
      const n = names.length, step = TAU / n, R = 600;
      g.clearRect(0, 0, 1200, 1200);
      for (let i = 0; i < n; i++) {
        let c = i % COLORS.length; if (n > 1 && i === n - 1 && c === 0) c = 1;   // last slice never matches the first
        const [bg, fg] = COLORS[c], a = i * step;
        const wedge = () => { g.beginPath(); g.moveTo(R, R); g.arc(R, R, R, a, a + step); g.closePath(); };
        wedge(); g.fillStyle = bg; g.fill(); g.lineWidth = n > 40 ? 1 : 4; g.strokeStyle = "#05070b"; g.stroke();
        g.save(); g.translate(R, R); g.rotate(a + step / 2); g.fillStyle = fg; g.textAlign = "right"; g.textBaseline = "middle";
        let px = Math.min(84, Math.max(12, step * 400)), t = names[i];
        const fnt = () => (g.font = px + "px Anton, Impact, sans-serif"); fnt();
        while (g.measureText(t).width > 420 && px > 26) { px -= 2; fnt(); }
        while (g.measureText(t).width > 420 && t.length > 2) t = t.replace(/…$/, "").slice(0, -1) + "…";
        g.fillText(t, 548, 0); g.restore();
        if (win !== undefined && i !== win) { wedge(); g.fillStyle = "rgba(3,6,13,.68)"; g.fill(); }
      }
      g.fillStyle = "#fff2c4";
      for (let i = 0; i < pegs; i++) { const a = i * TAU / pegs; g.beginPath(); g.arc(R + Math.cos(a) * 584, R + Math.sin(a) * 584, n > 40 ? 4 : 9, 0, TAU); g.fill(); }
    }
    function layout() {
      const p = place(); el.style.top = p.top + "px";
      const d = Math.max(200, Math.min(580, p.height - 150)); q(".wd").style.width = q(".wd").style.height = d + "px";
      bulbs.forEach((b, i) => { b.style.transform = `rotate(${i * 360 / BULBS}deg) translateY(${-(d / 2 + 10)}px)`; });
    }

    // confetti: two cannons from the bottom corners, then a shower from the top
    const PAPER = ["#f2cf6b", "#d4a63a", "#4aa3ff", "#1d5fa8", "#ffffff", "#fff2c4"], rnd = (a, b) => a + Math.random() * (b - a);
    function piece(x, y, vx, vy) { bits.push({ x, y, vx, vy, w: rnd(8, 16), h: rnd(10, 20), r: rnd(0, TAU), vr: rnd(-8, 8), f: rnd(0, TAU), vf: rnd(6, 14), c: PAPER[Math.floor(rnd(0, PAPER.length))] }); }
    function cannons(n) { for (let i = 0; i < n; i++) { const l = i % 2; piece(l ? 90 : 742, 860, (l ? 1 : -1) * rnd(60, 620), -rnd(750, 1500)); } }
    function shower(n) { for (let i = 0; i < n; i++) piece(rnd(40, 792), rnd(-120, -10), rnd(-50, 50), rnd(40, 200)); }
    function confetti(dt) {
      cg.clearRect(0, 0, 832, 900);
      for (const b of bits) {
        const drag = Math.exp(-0.9 * dt); b.vx *= drag; b.vy = b.vy * drag + 900 * dt; if (b.vy > 330) b.vy = 330;
        b.x += b.vx * dt + Math.sin(b.f) * 40 * dt; b.y += b.vy * dt; b.r += b.vr * dt; b.f += b.vf * dt;
        cg.save(); cg.translate(b.x, b.y); cg.rotate(b.r); cg.scale(1, Math.cos(b.f)); cg.fillStyle = b.c; cg.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); cg.restore();
      }
      bits = bits.filter((b) => b.y < 930);
    }

    function land(w) {
      spinning = null; won = true; draw(w);
      const n = q(".win .n"); n.textContent = names[w]; let px = 72; n.style.fontSize = px + "px";
      while (n.scrollWidth > n.clientWidth && px > 24) { px -= 2; n.style.fontSize = px + "px"; }
      el.classList.add("won");
      const t = performance.now(); bursts = [[t, () => cannons(150)], [t + 700, () => cannons(90)], [t + 1000, () => shower(70)], [t + 1800, () => shower(60)], [t + 2600, () => cannons(90)], [t + 3200, () => shower(60)]];
    }
    function frame(now) {
      const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
      const before = angle; let w = -1;
      if (spinning) {
        const s = spinning, t = now - s.t0;
        if (t < WIND_MS) angle = s.from - 0.3 * Math.sin(Math.max(0, t) / WIND_MS * Math.PI / 2);   // pull back
        else { const p = Math.min(1, (t - WIND_MS) / (SPIN_MS - WIND_MS)), a0 = s.from - 0.3; angle = a0 + (s.to - a0) * (1 - Math.pow(1 - p, 4)); if (p === 1) w = s.winner; }
      } else if (!won) angle += 0.18 * dt;   // slow idle turn while it is just showing
      cv.style.transform = `rotate(${angle}rad)`;
      // the pointer kicks each time a peg goes by
      const ps = TAU / pegs, k = (a) => Math.floor((a + Math.PI / 2) / ps);
      if (k(angle) !== k(before)) flick = angle > before ? 1 : -1;
      flick *= Math.exp(-14 * dt); ptr.style.transform = `rotate(${-26 * flick}deg)`;
      const lit = Math.floor(now / (won ? 220 : spinning ? 70 : 260));
      bulbs.forEach((b, i) => b.classList.toggle("lit", won ? (i + lit) % 2 === 0 : (i - lit % 4 + 4) % 4 === 0));
      while (bursts.length && now >= bursts[0][0]) bursts.shift()[1]();
      if (bits.length || won) confetti(dt);
      if (w >= 0) land(w);
      raf = requestAnimationFrame(frame);
    }
    function start() { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); }
    function show(d) {
      clearTimeout(hideT); spinning = null; won = false; bits = []; bursts = []; cg.clearRect(0, 0, 832, 900);
      names = d.names.map((x) => String(x).slice(0, 40)); pegs = names.length * Math.ceil(16 / names.length);
      q(".wt").textContent = d.title || "Who gets it?";
      el.classList.remove("won"); el.classList.add("on"); layout(); draw(); start();
      requestAnimationFrame(() => el.classList.add("in"));
    }
    function spin(d) {
      show(d);
      const w = d.winner, step = TAU / names.length;
      if (!(Number.isInteger(w) && w >= 0 && w < names.length)) return;
      // the pointer is at the top; stop inside the winner's slice, away from its edges
      const target = -Math.PI / 2 - (w + 0.12 + 0.76 * (+d.offset || 0)) * step;
      const from = ((angle % TAU) + TAU) % TAU, to = from + 9 * TAU + ((((target - from) % TAU) + TAU) % TAU);
      angle = from; spinning = { from, to, winner: w, t0: performance.now() };
    }
    function hide() { spinning = null; bursts = []; el.classList.remove("in"); clearTimeout(hideT); hideT = setTimeout(() => { cancelAnimationFrame(raf); bits = []; el.classList.remove("on", "won"); }, 380); }
    return function handle(d) {
      if (typeof d === "string") { try { d = JSON.parse(d); } catch (_) { return; } }
      if (d && typeof d.json === "string") { try { d = JSON.parse(d.json); } catch (_) { return; } }
      if (!d || (d.id && d.id === lastId)) return; lastId = d.id;
      if (d.action === "hide") return hide();
      if (!Array.isArray(d.names) || !d.names.length) return;
      if (d.action === "spin") spin(d); else if (d.action === "show") show(d);
    };
  };
  window.AndervicWheel.SPIN_MS = SPIN_MS;

  // On the stream board: sit over the table cam, under the ticker
  const root = document.getElementById("root"), ticker = document.getElementById("ticker");
  if (root && ticker) {
    const handle = window.AndervicWheel(root, () => { const top = ticker.offsetTop + ticker.offsetHeight + 24; return { top, height: 1480 - top - (document.querySelector("#bottom.on") ? 90 : 20) }; });
    window.addEventListener("andervic_wheel", (e) => handle(e.detail));
  }
})();
