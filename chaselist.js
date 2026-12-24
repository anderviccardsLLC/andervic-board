// Chase list for the Andervic board header. Break Control sends it with the rest of the board:
// headerMode "chase", clTitle, clNames ["Name - who signs", ...], clHit [names already pulled], clSecs
(function () {
  const css = document.createElement("style"); css.textContent = `
  #clist { position: absolute; z-index: 5; left: 0; top: 0; width: 832px; display: none; overflow: hidden; background: radial-gradient(ellipse at 50% 50%, rgba(4,8,16,.6), rgba(2,4,8,.92)); }
  #clist.on { display: block; }
  #clist .pn { position: absolute; left: 78px; right: 78px; top: 10px; bottom: 10px; box-sizing: border-box; display: flex; flex-direction: column; border: 3px solid #d4a63a; border-radius: 14px; overflow: hidden;
    background: linear-gradient(180deg, #0b1a33, #04070d); }
  #clist .hd { flex: none; height: 42px; display: flex; align-items: center; gap: 14px; padding: 0 18px; background: linear-gradient(180deg, #2a64ad, #0c2f5c); border-bottom: 3px solid #d4a63a; }
  #clist .tt { font: 30px/1 Anton, Impact, sans-serif; letter-spacing: 1.5px; color: #fff; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #clist .ct { margin-left: auto; flex: none; font: 24px/1 Anton, Impact, sans-serif; letter-spacing: 1px; color: #f2cf6b; }
  #clist .gd { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; grid-auto-flow: column; gap: 0 22px; padding: 2px 18px; transition: opacity .3s, transform .3s; }
  #clist .gd.out { opacity: 0; transform: translateX(-24px); }
  #clist .it { min-width: 0; display: flex; flex-direction: column; justify-content: center; border-bottom: 1px solid rgba(255,255,255,.14); position: relative; }
  #clist .nm { font: 26px/1.08 Anton, Impact, sans-serif; letter-spacing: .5px; color: #fff; white-space: nowrap; overflow: hidden; }
  #clist .sg { font: 700 14px/1.1 InterB, Arial, sans-serif; color: #9fd0ff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #clist .it.hit .nm { color: #8b94a6; text-decoration: line-through; text-decoration-color: #f2cf6b; text-decoration-thickness: 3px; padding-right: 84px; }
  #clist .it.hit .sg { color: #8b94a6; }
  #clist .it.hit::after { content: "PULLED"; position: absolute; right: 0; top: 50%; transform: translateY(-50%) rotate(-5deg); padding: 3px 9px 4px; border-radius: 5px; background: #f2cf6b; color: #111; font: 20px/1 Anton, Impact, sans-serif; letter-spacing: 1px; }
  #clist .it.new::after { animation: clStamp .7s cubic-bezier(.2,1.5,.4,1); } @keyframes clStamp { 0% { transform: translateY(-50%) rotate(20deg) scale(4); opacity: 0; } }`;
  document.head.appendChild(css);
  const el = document.createElement("div"); el.id = "clist";
  el.innerHTML = '<div class="pn"><div class="hd"><div class="tt"></div><div class="ct"></div></div><div class="gd"></div></div>';
  document.getElementById("header").insertBefore(el, document.getElementById("camGuide"));
  const q = (s) => el.querySelector(s);
  const split = (l) => { const i = l.indexOf(" - "); return i < 0 ? [l.trim(), ""] : [l.slice(0, i).trim(), l.slice(i + 3).trim()]; };
  let key = "", page = 0, timer = 0, hits = new Set(state.clHit || []);

  function render() {
    const names = (state.clNames || []).map(split).filter((x) => x[0]), on = state.headerMode === "chase" && names.length > 0;
    const H = Math.max(150, Math.min(440, parseInt(state.headerH, 10) || 440)) - 56;
    const k = JSON.stringify([on, H, state.clTitle, state.clNames, state.clHit, state.clSecs]);
    if (k === key) return; key = k;
    clearTimeout(timer); el.classList.toggle("on", on);
    const now = new Set(state.clHit || []), fresh = names.findIndex(([n]) => now.has(n) && !hits.has(n)); hits = now;
    if (!on) return;
    el.style.height = H + "px";
    // the top strip of the board is out of view on stream, so the list starts below it
    const gap = H >= 280 ? 84 : H >= 220 ? 60 : 10; q(".pn").style.top = gap + "px"; q(".pn").style.bottom = "6px";
    const rows = Math.max(1, Math.floor((H - gap - 61) / 46)), per = rows * 2, pages = Math.ceil(names.length / per);
    q(".tt").textContent = state.clTitle || "Chase list";
    const left = names.filter(([n]) => !now.has(n)).length; q(".ct").textContent = left + " LEFT";
    if (fresh >= 0) page = Math.floor(fresh / per);   // jump to the one that was just pulled
    const draw = () => {
      page %= pages; const g = q(".gd"); g.innerHTML = ""; g.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
      names.slice(page * per, page * per + per).forEach(([n, s], i) => {
        const d = document.createElement("div"); d.className = "it" + (now.has(n) ? " hit" : "") + (page * per + i === fresh ? " new" : "");
        const a = document.createElement("div"); a.className = "nm"; a.textContent = n; d.appendChild(a);
        if (s) { const b = document.createElement("div"); b.className = "sg"; b.textContent = s; d.appendChild(b); }
        g.appendChild(d); let px = 26; while (a.scrollWidth > a.clientWidth && px > 15) { px--; a.style.fontSize = px + "px"; }
      });
      g.classList.remove("out");
    };
    const next = () => { if (pages < 2) return; timer = setTimeout(() => { q(".gd").classList.add("out"); timer = setTimeout(() => { page++; draw(); next(); }, 320); }, Math.max(3, +state.clSecs || 6) * 1000); };
    draw(); next();
  }
  window.addEventListener("andervic_board", render);   // runs after the board has taken in the new settings
  render(); document.fonts && document.fonts.ready.then(() => { key = ""; render(); });
})();
