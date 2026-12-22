/* Shared constants and helpers for the problem generators. */
(function () {
  const K = 8.99e9;              // N·m²/C²
  const EPS0 = 8.854e-12;        // C²/(N·m²)
  const MU0 = 4 * Math.PI * 1e-7; // T·m/A
  const C_LIGHT = 3.00e8;        // m/s
  const E_CHARGE = 1.602e-19;    // C
  const M_P = 1.673e-27;         // kg

  const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "+": "" };
  function supNum(n) { return String(n).split("").map(c => SUP[c] ?? c).join(""); }

  function rand(min, max) { return Math.random() * (max - min) + min; }
  function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function fmt(x, sig = 3) {
    if (x === 0) return "0";
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) {
      const s = Number(x.toPrecision(sig)).toExponential();
      const [m, e] = s.split("e");
      return `${m}×10${supNum(parseInt(e, 10))}`;
    }
    return String(Number(x.toPrecision(sig)));
  }
  function fmtFixed(x, dp = 2) { return Number(x).toFixed(dp); }

  window.PHYS = { K, EPS0, MU0, C_LIGHT, E_CHARGE, M_P, rand, randInt, pick, shuffle, fmt, fmtFixed, supNum };
  window.PROBLEM_TYPES = window.PROBLEM_TYPES || [];
})();
