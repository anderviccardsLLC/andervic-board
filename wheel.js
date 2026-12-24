// Spin wheel for the Andervic board. Listens for the "andervic_wheel" event sent by wheel-control.html through OBS.
// { action: "show" | "spin" | "hide", id, title, names: [...], winner: index, offset: 0-1 }
(function () {
  const css = `
  .awheel { position: absolute; left: 78px; width: 676px; z-index: 30; display: none; text-align: center; opacity: 0; transition: opacity .35s; }
  .awheel.on { display: block; } .awheel.in { opacity: 1; }
  .awheel .wt { display: inline-block; box-sizing: border-box; max-width: 100%; padding: 9px 26px 10px; border: 3px solid #d4a63a; border-radius: 10px; background: linear-gradient(180deg,#1e2432,#05070b);
    font: 38px/1.1 Anton, Impact, sans-serif; letter-spacing: 1px; color: #fff; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .awheel .wd { position: relative; margin: 26px auto 0; }
  .awheel canvas { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 50%; box-shadow: 0 0 0 7px #f2cf6b, 0 0 0 12px #7a5a1c, 0 12px 34px rgba(0,0,0,.7); }
  .awheel .ptr { position: absolute; left: 50%; top: -22px; margin-left: -25px; z-index: 2; width: 50px; height: 58px; background: linear-gradient(180deg,#fff2c4,#f2cf6b 50%,#b8862a); clip-path: polygon(0 0,100% 0,50% 100%); }
  .awheel .hub { position: absolute; left: 50%; top: 50%; width: 92px; height: 92px; margin: -46px; border-radius: 50%; box-sizing: border-box; border: 5px solid #f2cf6b; background: linear-gradient(160deg,#1d5fa8,#071a33);
    display: flex; align-items: center; justify-content: center; font: 42px/1 Anton, Impact, sans-serif; color: #fff; }
  .awheel .hub b { font-weight: normal; color: #f2cf6b; }
  .awheel .win { position: absolute; left: 0; right: 0; top: 50%; z-index: 3; transform: translateY(-50%) scale(.6); opacity: 0; padding: 16px 24px 20px; box-sizing: border-box;
    background: linear-gradient(180deg,#0f3a70,#051634); border: 5px solid #f2cf6b; border-radius: 14px; box-shadow: 0 0 44px rgba(242,207,107,.8); transition: transform .4s cubic-bezier(.2,1.5,.4,1), opacity .2s; }
  .awheel.won .win { opacity: 1; transform: translateY(-50%) scale(1); }
  .awheel .win .k { font: 34px/1 Anton, Impact, sans-serif; letter-spacing: 6px; color: #f2cf6b; }
  .awheel .win .n { margin-top: 10px; font: 72px/1.1 Anton, Impact, sans-serif; color: #fff; white-space: nowrap; }`;
  const COLORS = [["#1d5fa8", "#fff"], ["#d4a63a", "#111"], ["#0c2f5c", "#fff"], ["#f3ead8", "#111"]];
  const TAU = Math.PI * 2, SPIN_MS = 6500;

  window.AndervicWheel = function (root, place) {
    if (!document.getElementById("awheelCss")) { const s = document.createElement("style"); s.id = "awheelCss"; s.textContent = css; document.head.appendChild(s); }
    const el = document.createElement("div"); el.className = "awheel";
    el.innerHTML = '<div class="wt"></div><div class="wd"><div class="ptr"></div><canvas width="1200" height="1200"></canvas><div class="hub">A<b>V</b></div><div class="win"><div class="k">WINNER</div><div class="n"></div></div></div>';
    root.appendChild(el);
    const q = (s) => el.querySelector(s), cv = q("canvas"), g = cv.getContext("2d");
    let names = [], angle = 0, raf = 0, lastId = null, hideT = 0;

    function draw() {
      const n = names.length, step = TAU / n, R = 600;
      g.clearRect(0, 0, 1200, 1200);
      for (let i = 0; i < n; i++) {
        let c = i % COLORS.length; if (n > 1 && i === n - 1 && c === 0) c = 1;   // last slice never matches the first
        const [bg, fg] = COLORS[c], a = angle + i * step;
        g.beginPath(); g.moveTo(R, R); g.arc(R, R, R, a, a + step); g.closePath(); g.fillStyle = bg; g.fill();
        g.lineWidth = n > 40 ? 1 : 4; g.strokeStyle = "#05070b"; g.stroke();
        g.save(); g.translate(R, R); g.rotate(a + step / 2); g.fillStyle = fg; g.textAlign = "right"; g.textBaseline = "middle";
        let px = Math.min(84, Math.max(12, step * 400)), t = names[i];
        const fnt = () => (g.font = px + "px Anton, Impact, sans-serif"); fnt();
        while (g.measureText(t).width > 430 && px > 26) { px -= 2; fnt(); }
        while (g.measureText(t).width > 430 && t.length > 2) t = t.replace(/…$/, "").slice(0, -1) + "…";
        g.fillText(t, 560, 0); g.restore();
      }
    }
    function layout() {
      const p = place(); el.style.top = p.top + "px";
      const d = Math.max(200, Math.min(600, p.height - 130)); q(".wd").style.width = q(".wd").style.height = d + "px";
    }
    function show(d) {
      cancelAnimationFrame(raf); clearTimeout(hideT);
      names = d.names.map((x) => String(x).slice(0, 40));
      q(".wt").textContent = d.title || "Who gets it?";
      el.classList.remove("won"); el.classList.add("on"); layout(); draw();
      requestAnimationFrame(() => el.classList.add("in"));
    }
    function spin(d) {
      show(d);
      const w = d.winner, step = TAU / names.length;
      if (!(Number.isInteger(w) && w >= 0 && w < names.length)) return;
      // the pointer is at the top; stop inside the winner's slice, away from its edges
      const target = -Math.PI / 2 - (w + 0.12 + 0.76 * (+d.offset || 0)) * step;
      const from = ((angle % TAU) + TAU) % TAU, to = from + 8 * TAU + ((((target - from) % TAU) + TAU) % TAU), t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / SPIN_MS)); angle = from + (to - from) * (1 - Math.pow(1 - p, 4)); draw();
        if (p < 1) { raf = requestAnimationFrame(tick); return; }
        const n = q(".win .n"); n.textContent = names[w]; let px = 72; n.style.fontSize = px + "px";
        while (n.scrollWidth > n.clientWidth && px > 24) { px -= 2; n.style.fontSize = px + "px"; }
        el.classList.add("won");
      };
      raf = requestAnimationFrame(tick);
    }
    function hide() { cancelAnimationFrame(raf); el.classList.remove("in"); clearTimeout(hideT); hideT = setTimeout(() => el.classList.remove("on", "won"), 380); }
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
