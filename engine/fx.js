(function () {
  "use strict";
  var MAPLE = [[50,0],[56,14],[64,10],[61,30],[75,18],[78,26],[92,22],[86,38],[96,42],[74,58],[78,66],[56,62],[54,80],[52,80],[52,96],[48,96],[48,80],[46,80],[44,62],[22,66],[26,58],[4,42],[14,38],[8,22],[22,26],[25,18],[39,30],[36,10],[44,14]];
  var leaf = null, canvas = null, ctx = null, parts = [], raf = 0, spawnUntil = 0, spawnOpts = null, last = 0;

  function maple() {
    if (leaf) return leaf;
    leaf = new Path2D();
    MAPLE.forEach(function (p, i) { i ? leaf.lineTo(p[0] - 50, p[1] - 50) : leaf.moveTo(p[0] - 50, p[1] - 50); });
    leaf.closePath();
    return leaf;
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensure() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    resize();
    addEventListener("resize", resize);
  }

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function make(o, x, y, vx, vy) {
    return {
      x: x, y: y, vx: vx, vy: vy,
      s: o.size * (0.6 + Math.random() * 0.8),
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.12,
      sway: Math.random() * 6.28, flip: Math.random() * 6.28,
      color: pick(o.colors), shape: pick(o.shapes)
    };
  }

  function burst(opts) {
    ensure();
    var o = Object.assign({ shapes: ["maple"], colors: ["#D2462E", "#E9A23B"], size: 18, count: 0, origin: null, rain: 2500 }, opts || {});
    if (o.origin) {
      for (var i = 0; i < o.count; i++) {
        var a = Math.random() * Math.PI * 2, sp = 5 + Math.random() * 11;
        parts.push(make(o, o.origin.x, o.origin.y, Math.cos(a) * sp, Math.sin(a) * sp - 7));
      }
    }
    spawnOpts = o;
    spawnUntil = performance.now() + o.rain;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  function draw(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    var fx = Math.cos(p.flip);
    if (p.shape === "maple") {
      ctx.scale((p.s / 100) * fx, p.s / 100);
      ctx.fill(maple());
    } else if (p.shape === "needle") {
      ctx.scale(1, Math.max(0.25, Math.abs(fx)));
      ctx.beginPath();
      ctx.ellipse(0, 0, p.s * 0.55, p.s * 0.11, 0, 0, 6.283);
      ctx.fill();
    } else {
      ctx.scale(fx, 1);
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    }
    ctx.restore();
  }

  function tick(t) {
    var dt = Math.min(2.5, (t - last) / 16.67);
    last = t;
    if (t < spawnUntil && spawnOpts) {
      var rate = Math.max(1, Math.round(innerWidth / 420));
      for (var i = 0; i < rate; i++) {
        if (Math.random() < 0.55) parts.push(make(spawnOpts, Math.random() * innerWidth, -30, (Math.random() - 0.5) * 1.2, 1 + Math.random() * 1.5));
      }
    }
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    var drag = Math.pow(0.975, dt);
    parts = parts.filter(function (p) { return p.y < innerHeight + 80 && p.x > -120 && p.x < innerWidth + 120; });
    parts.forEach(function (p) {
      p.vx *= drag;
      p.vy = p.vy * drag + 0.12 * dt;
      p.sway += 0.045 * dt;
      p.flip += 0.06 * dt;
      p.rot += p.vr * dt;
      p.x += (p.vx + Math.sin(p.sway) * 0.9) * dt;
      p.y += p.vy * dt;
      draw(p);
    });
    if (parts.length || t < spawnUntil) raf = requestAnimationFrame(tick);
    else { raf = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  window.FX = { burst: burst };
})();
