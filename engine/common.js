(function () {
  "use strict";
  var T = window.TRIP;
  var CR = window.PHOTO_CREDITS || {};

  function has(id) { return !!(id && CR[id]); }
  function img(id) { return "images/" + id + ".jpg"; }
  function first(ids) { return [].concat(ids || []).find(has); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function money(n) { return n ? "$" + Math.round(n).toLocaleString("en-US") : "—"; }
  function helix() { var s = ""; for (var i = 0; i < 9; i++) s += '<i style="--i:' + i + '"></i>'; return '<span class="helix" aria-hidden="true">' + s + "</span>"; }

  var items = T.budget.groups.reduce(function (a, g) { return a.concat(g.items); }, []);
  var lo = items.reduce(function (a, i) { return a + i.lo; }, 0);
  var hi = items.reduce(function (a, i) { return a + i.hi; }, 0);
  var tokens = { budgetLow: money(lo), budgetHigh: money(hi), budgetLowRound: "~" + money(Math.round(lo / 50) * 50) };

  function fmt(s) {
    return esc(s || "")
      .replace(/\{(\w+)\}/g, function (m, k) { return tokens[k] || m; })
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }
  function slide(type) { return T.guide.find(function (s) { return s.type === type; }); }
  function slides(type) { return T.guide.filter(function (s) { return s.type === type; }); }

  window.TD = {
    CR: CR, has: has, img: img, first: first, esc: esc, hash: hash, money: money, helix: helix, fmt: fmt,
    slide: slide, slides: slides, budgetLo: lo, budgetHi: hi
  };
})();
