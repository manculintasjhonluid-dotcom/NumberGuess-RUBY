// Animated pixel bouquet background (decoration only; game rules are in Python)
(() => {
  const cv = document.getElementById("bg"), c = cv.getContext("2d");
  const S = "#90AE92", M = "#BECF99", L = "#DCE4AB", Y = "#F1EBAB", D = "#22342a";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const H = 180; let W = 320;
  const size = () => { W = Math.max(160, Math.round(H * innerWidth / innerHeight)); cv.width = W; cv.height = H; };
  size(); addEventListener("resize", () => { size(); if (still) draw(9000); });

  const rnd = n => { const v = Math.sin(n * 91.7) * 43758.5; return v - Math.floor(v); }; // repeatable random
  const clamp = v => Math.max(0, Math.min(1, v));
  const rect = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
  const disc = (x, y, r, col) => { for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); rect(x - w, y + j, w * 2 + 1, 1, col); } };
  const line = (x1, y1, x2, y2, col) => { const n = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))) || 1; for (let i = 0; i <= n; i++) rect(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, 2, 2, col); };
  const glow = (x, y, r, col, a) => { for (let k = 4; k > 0; k--) { c.globalAlpha = a * .09; disc(x, y, Math.round(r * k / 4), col); } c.globalAlpha = 1; };

  // head: x, y (from the bow), radius
  const heads = [[0,-92,12],[-30,-78,11],[29,-76,11],[-14,-62,10],[17,-57,10],[-44,-53,8],[44,-50,8],[1,-40,9]];

  function bouquet(bx, by, s, t) {
    const beat = Math.sin(t / 900);
    glow(Math.round(bx), Math.round(by - 62 * s), Math.round(68 * s), M, clamp(t / 4000) * (1 + .25 * beat));
    const spots = heads.map(([x, y, r], i) => {
      const grow = clamp((t - i * 250) / 1400), sway = Math.sin(t / 1100 + i) * 2;
      const hx = Math.round(bx + (x * s + sway) * grow), hy = Math.round(by - 16 * s + (y * s + 16 * s) * grow);
      line(bx, by - 16 * s, hx, hy, S);
      return [hx, hy, r, i];
    });
    for (let i = 0; i < 30; i++) { // leaves
      if (t < 900 + i * 60) continue;
      const x = bx + (rnd(i) * 96 - 48) * s, y = by - (28 + rnd(i + 50) * 44) * s;
      rect(x - 2, y - 2, 5, 1, M); rect(x - 4, y - 1, 9, 3, i % 2 ? S : "#567058"); rect(x - 2, y + 2, 5, 1, S);
    }
    spots.forEach(([x, y, r, i]) => { // blooms
      const open = clamp((t - 1400 - i * 300) / 900);
      if (!open) { disc(x, y, 2, S); return; }
      const R = Math.max(2, r * s * open), petal = [Y, L, M][i % 3];
      glow(x, y, Math.round(R * 2), petal, open);
      for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3 + i + Math.sin(t / 1600 + i) * .15;
        const px = Math.round(x + Math.cos(a) * R * .62), py = Math.round(y + Math.sin(a) * R * .62), h = Math.round(R * .45);
        disc(px, py, h + 1, S); disc(px, py, h, petal);
      }
      disc(x, y, Math.round(R * .35), petal === Y ? M : Y);
    });
    for (let j = 0; j < 44 * s; j++) { // paper wrap, one row at a time
      const w = Math.round((36 - j * .62) * s);
      rect(bx - w, by - 36 * s + j, w, 1, Y); rect(bx, by - 36 * s + j, w, 1, L);
    }
    for (let j = -6; j <= 6; j++) { const w = Math.round((4 + Math.abs(j) * 1.8) * s); rect(bx - w, by + j * s, w * 2, 1, S); } // bow
    rect(bx - 2, by - 3, 5, 6, D);
  }

  function draw(t) {
    [D, "#283d30", "#2e4636", "#32483a"].forEach((col, i) => rect(0, i * 45, W, 45, col));
    for (let i = 0; i < 14; i++) { // floating glow orbs
      const x = Math.round(rnd(i) * W + Math.sin(t / 2000 + i) * 4), y = Math.round(10 + rnd(i + 20) * 150 + Math.sin(t / 1300 + i * 2) * 5);
      const r = 1 + Math.floor(rnd(i + 40) * 4), col = [Y, L, M][i % 3];
      glow(x, y, r * 4, col, 1.3 + Math.sin(t / 700 + i) * .7); disc(x, y, r, col);
    }
    for (let i = 0; i < 70; i++) { // twinkling sparkles
      const x = rnd(i + 100) * W, y = rnd(i + 200) * H, v = Math.sin(t / 400 + i * 7);
      if (v < -.3) continue;
      const col = [S, M, L, Y][i % 4];
      rect(x, y, 1, 1, col);
      if (v > .7) { rect(x - 2, y, 5, 1, col); rect(x, y - 2, 1, 5, col); }
    }
    for (let i = 0; i < 24; i++) // rising fireflies
      rect(rnd(i + 300) * W + Math.sin(t / 800 + i) * 6, H - ((t / 90 + rnd(i + 400) * H) % H), 2, 2, i % 2 ? Y : L);
    bouquet(W * .19, 160, 1, t);
    bouquet(W * .84, 174, .65, t - 800);
  }

  if (still) draw(9000);
  else { const loop = t => { draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
})();
