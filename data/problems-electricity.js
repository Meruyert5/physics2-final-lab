/* Electricity problem types EP1–EP15.
   Formula boxes and step-by-step solutions use real math (LaTeX rendered with KaTeX). */
(function () {
  const { K, EPS0, rand, randInt, pick, fmt } = window.PHYS;
  const R = String.raw;
  const T = window.PROBLEM_TYPES;

  /* ───────────── diagrams ───────────── */
  function capSymbolH(x, y, label) {
    return `<line x1="${x - 28}" y1="${y}" x2="${x}" y2="${y}" class="svg-wire"/>
      <line x1="${x}" y1="${y - 20}" x2="${x}" y2="${y + 20}" class="svg-wire"/>
      <line x1="${x + 8}" y1="${y - 20}" x2="${x + 8}" y2="${y + 20}" class="svg-wire"/>
      <text x="${x + 4}" y="${y - 30}" text-anchor="middle" class="svg-label">${label}</text>`;
  }
  function svgCapNetwork(v) {
    const { C1, C2, C3, C4, C5, V } = v;
    return `<svg viewBox="0 0 700 285" class="problem-svg" role="img" aria-label="Capacitor network">
      <path d="M42 236 L42 102 L72 102" class="svg-wire"/>
      ${capSymbolH(80, 102, `C1 = ${fmt(C1)} µF`)}
      <path d="M88 102 L196 102" class="svg-wire"/>
      <circle cx="196" cy="102" r="4" class="svg-node"/>
      <path d="M196 102 L196 56 L242 56" class="svg-wire"/>
      ${capSymbolH(250, 56, `C2 = ${fmt(C2)} µF`)}
      <path d="M258 56 L312 56" class="svg-wire"/>
      ${capSymbolH(320, 56, `C3 = ${fmt(C3)} µF`)}
      <path d="M328 56 L400 56 L400 102" class="svg-wire"/>
      <path d="M196 102 L196 150 L287 150" class="svg-wire"/>
      ${capSymbolH(295, 150, `C4 = ${fmt(C4)} µF`)}
      <path d="M303 150 L400 150 L400 102" class="svg-wire"/>
      <circle cx="400" cy="102" r="4" class="svg-node"/>
      <path d="M400 102 L442 102" class="svg-wire"/>
      ${capSymbolH(450, 102, `C5 = ${fmt(C5)} µF`)}
      <path d="M458 102 L590 102 L590 236 L352 236" class="svg-wire"/>
      <line x1="340" y1="216" x2="340" y2="256" class="svg-wire"/>
      <line x1="327" y1="225" x2="327" y2="247" class="svg-wire"/>
      <path d="M327 236 L42 236" class="svg-wire"/>
      <text x="345" y="276" text-anchor="middle" class="svg-label">${fmt(V)} V</text>
    </svg>`;
  }
  function resistorH(x, y, label) {
    return `<rect x="${x}" y="${y - 13}" width="62" height="26" rx="4" class="svg-res"/>
      <text x="${x + 31}" y="${y - 22}" text-anchor="middle" class="svg-label">${label}</text>`;
  }
  function svgResistorNetwork(v) {
    const { R1, R2, R3, R4, V } = v;
    return `<svg viewBox="0 0 640 255" class="problem-svg" role="img" aria-label="Resistor network">
      <circle cx="70" cy="125" r="5" class="svg-node"/><text x="52" y="122" class="svg-label">A</text>
      <path d="M70 125 L70 68 L118 68" class="svg-wire"/>
      ${resistorH(122, 68, `R1 = ${fmt(R1)} Ω`)}
      <path d="M184 68 L220 68 L220 46 L258 46" class="svg-wire"/>
      ${resistorH(262, 46, `R2 = ${fmt(R2)} Ω`)}
      <path d="M324 46 L365 46 L365 98 L324 98" class="svg-wire"/>
      ${resistorH(262, 98, `R3 = ${fmt(R3)} Ω`)}
      <path d="M262 98 L220 98 L220 68" class="svg-wire"/>
      <path d="M365 46 L365 68 L405 68" class="svg-wire"/>
      <circle cx="410" cy="68" r="4" class="svg-node"/>
      <path d="M410 68 L580 68 L580 125" class="svg-wire"/>
      <circle cx="580" cy="125" r="5" class="svg-node"/><text x="595" y="122" class="svg-label">B</text>
      <path d="M70 125 L70 186 L290 186" class="svg-wire"/>
      ${resistorH(294, 186, `R4 = ${fmt(R4)} Ω`)}
      <path d="M356 186 L580 186 L580 125" class="svg-wire"/>
      <circle cx="70" cy="125" r="5" class="svg-node"/>
      <text x="325" y="238" text-anchor="middle" class="svg-label">V_AB = ${fmt(V)} V</text>
      <text x="620" y="105" text-anchor="end" class="svg-label small">Top branch: R1 + (R2 ∥ R3)</text>
    </svg>`;
  }
  function chargeIcon(x, y, sign, topLabel, bottomLabel) {
    const col = sign === "+" ? "#D9532B" : "#1F4BFF";
    return `<circle cx="${x}" cy="${y}" r="17" fill="${col}" class="svg-charge"/>
      <text x="${x}" y="${y + 6}" text-anchor="middle" class="svg-charge-sign">${sign}</text>
      ${topLabel ? `<text x="${x}" y="${y - 27}" text-anchor="middle" class="svg-label">${topLabel}</text>` : ""}
      ${bottomLabel ? `<text x="${x}" y="${y + 39}" text-anchor="middle" class="svg-label">${bottomLabel}</text>` : ""}`;
  }
  function svgEquilateral(v) {
    const { q0, qL, qRmag, a } = v;
    return `<svg viewBox="0 0 500 310" class="problem-svg" role="img" aria-label="Equilateral triangle of charges">
      <line x1="110" y1="245" x2="390" y2="245" class="svg-wire"/>
      <line x1="110" y1="245" x2="250" y2="95" class="svg-wire"/>
      <line x1="390" y1="245" x2="250" y2="95" class="svg-wire"/>
      <line x1="80" y1="275" x2="440" y2="275" stroke="#9CA3AF" stroke-width="1.2" marker-end="url(#arr)"/>
      <line x1="55" y1="275" x2="55" y2="70" stroke="#9CA3AF" stroke-width="1.2" marker-end="url(#arr)"/>
      <text x="50" y="292" class="svg-label small">x</text>
      <text x="61" y="76" class="svg-label small">y</text>
      <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9CA3AF"/></marker></defs>
      ${chargeIcon(250, 95, "+", `+${fmt(q0)} µC`, "")}
      ${chargeIcon(110, 245, "+", "", `+${fmt(qL)} µC`)}
      ${chargeIcon(390, 245, "−", "", `−${fmt(qRmag)} µC`)}
      <text x="285" y="162" class="svg-label">a = ${fmt(a)} m</text>
      <text x="160" y="238" class="svg-label small">60°</text>
    </svg>`;
  }
  function svgRightTriangle(v) {
    const { qA, qB, qCmag, dAB, dBC } = v;
    return `<svg viewBox="0 0 500 320" class="problem-svg" role="img" aria-label="Right triangle of charges">
      <line x1="105" y1="105" x2="365" y2="105" class="svg-wire"/>
      <line x1="365" y1="105" x2="365" y2="255" class="svg-wire"/>
      <rect x="343" y="105" width="22" height="22" fill="none" stroke="#9CA3AF" stroke-width="1.5"/>
      ${chargeIcon(105, 105, "+", "", "")}
      <text x="105" y="64" text-anchor="middle" class="svg-label">A (+${fmt(qA)} µC)</text>
      ${chargeIcon(365, 105, "+", "", "")}
      <text x="365" y="64" text-anchor="middle" class="svg-label">B (+${fmt(qB)} µC)</text>
      ${chargeIcon(365, 255, "−", "", "")}
      <text x="365" y="302" text-anchor="middle" class="svg-label">C (−${fmt(qCmag)} µC)</text>
      <text x="235" y="92" text-anchor="middle" class="svg-label">${fmt(dAB)} cm</text>
      <text x="382" y="185" class="svg-label">${fmt(dBC)} cm</text>
    </svg>`;
  }

  /* ───────────────────────── EP1 ───────────────────────── */
  function makeEP1(v) {
    const { C1, C2 } = v, Cp = C1 + C2, Cs = C1 * C2 / Cp;
    const small = Math.min(C1, C2), large = Math.max(C1, C2), P = Cp * Cs;
    return {
      prompt: `<p>Two capacitors are connected in parallel and give an equivalent capacitance <b>C<sub>p</sub> = ${fmt(Cp)} µF</b>. When the same two capacitors are connected in series, their equivalent capacitance is <b>C<sub>s</sub> = ${fmt(Cs, 4)} µF</b>.</p><p>What is the capacitance of each capacitor? Enter the <b>smaller</b> one first.</p>`,
      diagram: null,
      fields: [
        { label: "Smaller capacitance", unit: "µF", answer: small, tol: 0.025 },
        { label: "Larger capacitance", unit: "µF", answer: large, tol: 0.025 }
      ],
      hint: "Parallel gives the sum; series gives the product through 1/Cs = 1/C1 + 1/C2. Solve a quadratic.",
      steps: [
        R`<b>Parallel gives the sum:</b> \(C_1+C_2=C_p=${fmt(Cp)}\ \mu\text{F}\).`,
        R`<b>Series gives the product.</b> From \(\dfrac{1}{C_s}=\dfrac{C_1+C_2}{C_1C_2}\), we get \(C_1C_2=C_pC_s=${fmt(Cp)}\times${fmt(Cs, 4)}=${fmt(P, 4)}\ \mu\text{F}^2\).`,
        R`<b>Solve the quadratic:</b> \(t^2-${fmt(Cp)}t+${fmt(P, 4)}=0\), so \(t=\dfrac{${fmt(Cp)}\pm\sqrt{${fmt(Cp)}^2-4(${fmt(P, 4)})}}{2}\).`,
        R`<b>Answer:</b> \(C_1=${fmt(small)}\ \mu\text{F}\) and \(C_2=${fmt(large)}\ \mu\text{F}\). Check: \(\dfrac{${fmt(small)}\times${fmt(large)}}{${fmt(small)}+${fmt(large)}}=${fmt(Cs, 4)}\ \mu\text{F}\). ✓`
      ],
      answerSummary: `${fmt(small)} µF and ${fmt(large)} µF.`
    };
  }
  T.push({
    id: "EP1", section: "Electricity", title: "Two capacitors from parallel and series",
    blurb: "Recover the individual capacitances from Cp and Cs.",
    formula: [R`C_p = C_1+C_2`, R`\frac{1}{C_s} = \frac{1}{C_1}+\frac{1}{C_2}`],
    typical: () => makeEP1({ C1: 6, C2: 12 }),
    generate: () => { let C1 = randInt(4, 12), C2 = randInt(4, 18); if (C1 === C2) C2 += 3; return makeEP1({ C1, C2 }); }
  });

  /* ───────────────────────── EP2 ───────────────────────── */
  function makeEP2(v) {
    const { R1, R2, R3, R4, V, t } = v;
    const R23 = R2 * R3 / (R2 + R3), Rtop = R1 + R23, Req = Rtop * R4 / (Rtop + R4);
    const Itop = V / Rtop, P = Itop * Itop * R1, J = P * t * 3600, E_MJ = J / 1e6, E_kWh = P * t / 1000;
    return {
      prompt: `<p>In the circuit shown, the voltage between A and B is <b>V<sub>AB</sub> = ${fmt(V)} V</b>. The top branch contains an ${fmt(R1)} Ω resistor in series with the parallel pair ${fmt(R2)} Ω ∥ ${fmt(R3)} Ω; this whole branch is in parallel with the ${fmt(R4)} Ω resistor.</p><p>Calculate (a) the equivalent resistance between A and B, (b) the current in the ${fmt(R1)} Ω resistor, and (c) the energy dissipated in that ${fmt(R1)} Ω resistor during <b>${fmt(t)} hours</b>.</p>`,
      diagram: svgResistorNetwork(v),
      fields: [
        { label: "Equivalent resistance", unit: "Ω", answer: Req, tol: 0.02 },
        { label: "Current in the R1 branch", unit: "A", answer: Itop, tol: 0.02 },
        { label: "Energy dissipated in R1", unit: "MJ", answer: E_MJ, tol: 0.02 }
      ],
      hint: "Reduce the inner parallel pair first, then add R1. Both branches are directly across V_AB.",
      formula: [R`R_{23}=\frac{R_2R_3}{R_2+R_3},\qquad R_{\text{top}}=R_1+R_{23}`, R`R_{AB}=\frac{R_{\text{top}}R_4}{R_{\text{top}}+R_4}`, R`I_{\text{top}}=\frac{V_{AB}}{R_{\text{top}}},\qquad P=I_{\text{top}}^2R_1,\qquad E=Pt`],
      steps: [
        R`<b>Parallel pair:</b> \(R_{23}=\dfrac{R_2R_3}{R_2+R_3}=\dfrac{${fmt(R2)}\times${fmt(R3)}}{${fmt(R2)}+${fmt(R3)}}=${fmt(R23, 4)}\ \Omega\).`,
        R`<b>Top branch (series):</b> \(R_{\text{top}}=R_1+R_{23}=${fmt(R1)}+${fmt(R23, 4)}=${fmt(Rtop, 4)}\ \Omega\).`,
        R`<b>Total resistance:</b> \(R_{AB}=\dfrac{R_{\text{top}}R_4}{R_{\text{top}}+R_4}=\dfrac{${fmt(Rtop, 4)}\times${fmt(R4)}}{${fmt(Rtop, 4)}+${fmt(R4)}}=${fmt(Req, 4)}\ \Omega\).`,
        R`<b>Current in the top branch:</b> both branches are across \(V_{AB}\), so \(I_{\text{top}}=\dfrac{V_{AB}}{R_{\text{top}}}=\dfrac{${fmt(V)}}{${fmt(Rtop, 4)}}=${fmt(Itop, 4)}\ \text{A}\).`,
        R`<b>Power in R1:</b> \(P=I_{\text{top}}^2R_1=(${fmt(Itop, 4)})^2\times${fmt(R1)}=${fmt(P, 4)}\ \text{W}\).`,
        R`<b>Energy for ${fmt(t)} h:</b> \(E=Pt=${fmt(P, 4)}\times${fmt(t)}\times3600=${fmt(J, 4)}\ \text{J}=${fmt(E_MJ, 4)}\ \text{MJ}\) (≈ ${fmt(E_kWh, 3)} kWh).`
      ],
      answerSummary: `${fmt(Req, 4)} Ω; ${fmt(Itop, 4)} A; ${fmt(E_MJ, 4)} MJ.`
    };
  }
  T.push({
    id: "EP2", section: "Electricity", title: "Resistor network: R, current, energy",
    blurb: "Reduce the circuit, find the branch current, then use P = I²R and E = Pt.",
    formula: [R`R_{23}=\frac{R_2R_3}{R_2+R_3},\quad R_{\text{top}}=R_1+R_{23},\quad R_{AB}=\frac{R_{\text{top}}R_4}{R_{\text{top}}+R_4}`, R`I_{\text{top}}=\frac{V_{AB}}{R_{\text{top}}},\quad P=I_{\text{top}}^2R_1,\quad E=Pt`],
    typical: () => makeEP2({ R1: 8, R2: 12, R3: 6, R4: 24, V: 128, t: 36 }),
    generate: () => makeEP2({
      R1: pick([6, 8, 10, 12]), R2: pick([12, 8, 6, 12, 10, 6]), R3: pick([6, 8, 12, 4, 15, 3]),
      R4: pick([16, 20, 24, 30]), V: pick([96, 100, 120, 128, 144, 180, 240]), t: pick([12, 18, 24, 36, 48])
    })
  });

  /* ───────────────────────── EP3 ───────────────────────── */
  function makeEP3(v) {
    const { q0, qL, qRmag, a } = v;
    const FL = K * (qL * 1e-6) * (q0 * 1e-6) / (a * a), FR = K * (qRmag * 1e-6) * (q0 * 1e-6) / (a * a);
    const Fx = 0.5 * (FL + FR), Fy = Math.sqrt(3) / 2 * (FL - FR);
    const mag = Math.hypot(Fx, Fy), ang = Math.abs(Math.atan2(Fy, Fx)) * 180 / Math.PI;
    return {
      prompt: `<p>Three point charges sit at the corners of an equilateral triangle of side <b>a = ${fmt(a)} m</b>. The top vertex carries <b>+${fmt(q0)} µC</b>, the bottom-left vertex <b>+${fmt(qL)} µC</b>, and the bottom-right vertex <b>−${fmt(qRmag)} µC</b>.</p><p>Calculate the <b>magnitude</b> of the resultant electric force on the top charge and its <b>direction</b> as an angle below the +x axis (the horizontal line pointing right).</p>`,
      diagram: svgEquilateral(v),
      fields: [
        { label: "Resultant force", unit: "N", answer: mag, tol: 0.025 },
        { label: "Angle below +x axis", unit: "°", answer: ang, tol: 0.025 }
      ],
      hint: "The left charge repels the top charge 60° above +x; the right charge attracts it 60° below +x. Add components.",
      formula: [R`F=k\frac{|q_1q_2|}{r^2}`, R`F_x=\sum F\cos\theta,\qquad F_y=\sum F\sin\theta`, R`F=\sqrt{F_x^2+F_y^2}`],
      steps: [
        R`<b>Force from bottom-left (+):</b> repulsive, \(60^\circ\) above \(+x\): \(F_L=k\dfrac{q_Lq_0}{a^2}=8.99\times10^9\dfrac{(${fmt(qL)}\times10^{-6})(${fmt(q0)}\times10^{-6})}{(${fmt(a)})^2}=${fmt(FL, 4)}\ \text{N}\).`,
        R`<b>Force from bottom-right (−):</b> attractive, \(60^\circ\) below \(+x\): \(F_R=k\dfrac{q_Rq_0}{a^2}=8.99\times10^9\dfrac{(${fmt(qRmag)}\times10^{-6})(${fmt(q0)}\times10^{-6})}{(${fmt(a)})^2}=${fmt(FR, 4)}\ \text{N}\).`,
        R`<b>Components:</b> \(F_x=(F_L+F_R)\cos60^\circ=${fmt(Fx, 4)}\ \text{N}\), \(F_y=(F_L-F_R)\sin60^\circ=${fmt(Fy, 4)}\ \text{N}\).`,
        R`<b>Result:</b> \(F=\sqrt{F_x^2+F_y^2}=${fmt(mag, 4)}\ \text{N}\), \(\theta=\arctan\dfrac{|F_y|}{F_x}=${fmt(ang, 4)}^\circ\) below \(+x\).`
      ],
      answerSummary: `${fmt(mag, 3)} N at ${fmt(ang, 3)}° below +x.`
    };
  }
  T.push({
    id: "EP3", section: "Electricity", title: "Three charges on an equilateral triangle",
    blurb: "Add two Coulomb forces as vectors.",
    formula: [R`F=k\frac{|q_1q_2|}{r^2}`, R`F_x=\sum F\cos\theta,\qquad F_y=\sum F\sin\theta`],
    typical: () => makeEP3({ q0: 7, qL: 2, qRmag: 4, a: 0.5 }),
    generate: () => { const a = pick([0.2, 0.3, 0.4, 0.5, 0.6]), q0 = randInt(2, 9), qL = randInt(1, 5); return makeEP3({ q0, qL, qRmag: Math.min(10, qL + randInt(2, 6)), a }); }
  });

  /* ───────────────────────── EP4 ───────────────────────── */
  function makeEP4(v) {
    const { qA, qB, qCmag, dAB, dBC } = v;
    const rAB = dAB / 100, rBC = dBC / 100;
    const FA = K * (qA * 1e-6) * (qB * 1e-6) / (rAB * rAB), FC = K * (qCmag * 1e-6) * (qB * 1e-6) / (rBC * rBC);
    const mag = Math.hypot(FA, FC), ang = Math.atan2(FC, FA) * 180 / Math.PI;
    return {
      prompt: `<p>Charges are placed at the vertices of a right triangle with the right angle at B: <b>q<sub>A</sub> = +${fmt(qA)} µC</b>, <b>q<sub>B</sub> = +${fmt(qB)} µC</b>, <b>q<sub>C</sub> = −${fmt(qCmag)} µC</b>. Side AB = ${fmt(dAB)} cm is horizontal (A left of B); side BC = ${fmt(dBC)} cm is vertical (C directly below B).</p><p>Find the net electric force on the charge at B: its magnitude and its angle below the +x axis (to the right).</p>`,
      diagram: svgRightTriangle(v),
      fields: [
        { label: "Net force", unit: "N", answer: mag, tol: 0.025 },
        { label: "Angle below +x axis", unit: "°", answer: ang, tol: 0.025 }
      ],
      hint: "The force from A is to the right; the force from C is downward. They are perpendicular.",
      formula: [R`F=k\frac{|q_1q_2|}{r^2}`, R`F_{\text{net}}=\sqrt{F_A^2+F_C^2},\qquad \theta=\arctan\frac{F_C}{F_A}`],
      steps: [
        R`<b>Force from A (repulsive, to the right):</b> \(F_A=k\dfrac{q_Aq_B}{AB^2}=8.99\times10^9\dfrac{(${fmt(qA)}\times10^{-6})(${fmt(qB)}\times10^{-6})}{(${fmt(rAB)})^2}=${fmt(FA, 4)}\ \text{N}\).`,
        R`<b>Force from C (attractive, downward):</b> \(F_C=k\dfrac{q_Cq_B}{BC^2}=8.99\times10^9\dfrac{(${fmt(qCmag)}\times10^{-6})(${fmt(qB)}\times10^{-6})}{(${fmt(rBC)})^2}=${fmt(FC, 4)}\ \text{N}\).`,
        R`<b>Add perpendicular forces:</b> \(F=\sqrt{F_A^2+F_C^2}=\sqrt{(${fmt(FA, 4)})^2+(${fmt(FC, 4)})^2}=${fmt(mag, 4)}\ \text{N}\).`,
        R`<b>Direction:</b> \(\theta=\arctan\dfrac{F_C}{F_A}=\arctan\dfrac{${fmt(FC, 4)}}{${fmt(FA, 4)}}=${fmt(ang, 4)}^\circ\) below \(+x\).`
      ],
      answerSummary: `${fmt(mag, 3)} N at ${fmt(ang, 3)}° below +x.`
    };
  }
  T.push({
    id: "EP4", section: "Electricity", title: "Charges at the vertices of a right triangle",
    blurb: "Two perpendicular Coulomb forces on the charge at B.",
    formula: [R`F=k\frac{|q_1q_2|}{r^2}`, R`F_{\text{net}}=\sqrt{F_A^2+F_C^2}`],
    typical: () => makeEP4({ qA: 7, qB: 2, qCmag: 2, dAB: 4, dBC: 2 }),
    generate: () => makeEP4({ qA: randInt(3, 9), qB: randInt(1, 4), qCmag: randInt(1, 5), dAB: randInt(2, 7), dBC: randInt(1, 5) })
  });

  /* ───────────────────────── EP5 ───────────────────────── */
  function makeEP5(v) {
    const { q, r_cm } = v, r = r_cm / 100;
    const F = K * 2 * Math.pow(q * 1e-6, 2) / (r * r), qFromF = Math.sqrt(F * r * r / (2 * K)) * 1e6;
    return {
      prompt: `<p>A positive charge <b>q</b> exerts an attractive force of magnitude <b>${fmt(F, 3)} N</b> on another charge <b>−2q</b>. The distance separating them is <b>${fmt(r_cm)} cm</b>.</p><p>Find the magnitude of each charge in microcoulombs (µC).</p>`,
      diagram: null,
      fields: [{ label: "Charge magnitude q", unit: "µC", answer: qFromF, tol: 0.03 }],
      hint: "Use q and 2q as the charge magnitudes in Coulomb's law, then solve for q.",
      formula: [R`F=\frac{k(q)(2q)}{r^2}=\frac{2kq^2}{r^2}`, R`q=\sqrt{\frac{Fr^2}{2k}}`],
      steps: [
        R`<b>Convert the distance:</b> \(r=${fmt(r_cm)}\ \text{cm}=${fmt(r)}\ \text{m}\); the charge magnitudes are \(q\) and \(2q\).`,
        R`<b>Coulomb's law:</b> \(F=\dfrac{k(q)(2q)}{r^2}=\dfrac{2kq^2}{r^2}\).`,
        R`<b>Solve for q:</b> \(q=\sqrt{\dfrac{Fr^2}{2k}}=\sqrt{\dfrac{${fmt(F, 3)}\times(${fmt(r)})^2}{2(8.99\times10^9)}}=${fmt(qFromF, 4)}\times10^{-6}\ \text{C}\).`,
        R`<b>Answer:</b> \(|q|=${fmt(qFromF, 3)}\ \mu\text{C}\); the other charge is \(-2q\), with magnitude ${fmt(2 * qFromF, 3)} µC.`
      ],
      answerSummary: `|q| ≈ ${fmt(qFromF, 3)} µC; the other charge is −2q.`
    };
  }
  T.push({
    id: "EP5", section: "Electricity", title: "Coulomb force between q and −2q",
    blurb: "Solve for q when the two charge magnitudes are q and 2q.",
    formula: [R`F=\frac{2kq^2}{r^2}\quad\Rightarrow\quad q=\sqrt{\frac{Fr^2}{2k}}`],
    typical: () => makeEP5({ q: 1.667, r_cm: 50 }),
    generate: () => makeEP5({ q: rand(0.8, 6), r_cm: pick([20, 25, 30, 40, 50, 60, 80, 100]) })
  });

  /* ───────────────────────── EP6 ───────────────────────── */
  function makeEP6(v) {
    const { F } = v;
    return {
      prompt: `<p>Two identical small objects, separated by a distance <b>d</b>, carry charges equal in magnitude but opposite in sign and exert an attractive force of <b>${fmt(F)} N</b> on each other.</p><p>What force do they exert on each other if the distance between them becomes <b>2d</b>?</p>`,
      diagram: null,
      fields: [{ label: "New force", unit: "N", answer: F / 4, tol: 0.02 }],
      hint: "Coulomb's law is inverse-square: doubling the distance divides the force by 2² = 4.",
      formula: [R`F=\frac{k|q_1q_2|}{r^2}\quad\Rightarrow\quad F(2d)=\frac{F(d)}{4}`],
      steps: [
        R`<b>Original force:</b> \(F(d)=\dfrac{k|q_1q_2|}{d^2}=${fmt(F)}\ \text{N}\).`,
        R`<b>Double the distance:</b> \(F(2d)=\dfrac{k|q_1q_2|}{(2d)^2}=\dfrac{1}{4}\dfrac{k|q_1q_2|}{d^2}=\dfrac{F(d)}{4}\).`,
        R`<b>Answer:</b> \(F(2d)=\dfrac{${fmt(F)}}{4}=${fmt(F / 4, 4)}\ \text{N}\), still attractive.`
      ],
      answerSummary: `${fmt(F / 4, 3)} N (attractive).`
    };
  }
  T.push({
    id: "EP6", section: "Electricity", title: "Inverse-square scaling of a force",
    blurb: "Only the separation changes — the charges stay the same.",
    formula: [R`F\propto\frac{1}{r^2}\quad\Rightarrow\quad F(2d)=\frac{F(d)}{4}`],
    typical: () => makeEP6({ F: 2.5 }),
    generate: () => makeEP6({ F: Number(rand(1, 12).toFixed(1)) })
  });

  /* ───────────────────────── EP7 ───────────────────────── */
  function makeEP7(v) {
    const { qmag, F, dir } = v;
    const Emag = F / (qmag * 1e-6) / 1e6, eDir = dir > 0 ? "West" : "East", Fnew = 2 * F;
    return {
      prompt: `<p>A charge <b>q = −${fmt(qmag)} µC</b> is placed in a uniform electric field and experiences a force of <b>${fmt(F)} N [${dir > 0 ? "East" : "West"}]</b>.</p><p>(a) Find the magnitude and direction of the electric field at that point.<br>(b) If q is removed and a charge <b>−2q</b> is placed there instead, find the magnitude and direction of the force on it.</p>`,
      diagram: null,
      fields: [
        { label: "E magnitude", unit: "MN/C", answer: Emag, tol: 0.02 },
        { type: "mc", label: "E direction", options: ["East", "West"], answer: eDir === "East" ? 0 : 1 },
        { label: "Force on −2q", unit: "N", answer: Fnew, tol: 0.02 },
        { type: "mc", label: "Direction of force on −2q", options: ["East", "West"], answer: eDir === "East" ? 0 : 1 }
      ],
      hint: "For a negative charge, E points opposite to the force. The new charge −2q is positive and twice as large.",
      formula: [R`E=\frac{F}{|q|}`, R`F'=q'E`],
      steps: [
        R`<b>Field magnitude:</b> \(E=\dfrac{F}{|q|}=\dfrac{${fmt(F)}}{${fmt(qmag)}\times10^{-6}}=${fmt(Emag, 4)}\times10^6\ \text{N/C}=${fmt(Emag, 3)}\ \text{MN/C}\).`,
        R`<b>Field direction:</b> the charge is negative and the force is ${dir > 0 ? "East" : "West"}, so \(\vec{E}\) points <b>${eDir}</b> (opposite to the force).`,
        R`<b>New charge:</b> \(q'=-2q=+${fmt(2 * qmag)}\ \mu\text{C}\) — now positive.`,
        R`<b>New force:</b> \(F'=q'E=(${fmt(2 * qmag)}\times10^{-6})(${fmt(Emag, 3)}\times10^6)=${fmt(Fnew, 3)}\ \text{N}\), in the direction of \(\vec{E}\): <b>${eDir}</b>.`
      ],
      answerSummary: `E = ${fmt(Emag, 3)} MN/C ${eDir}; F′ = ${fmt(Fnew, 3)} N ${eDir}.`
    };
  }
  T.push({
    id: "EP7", section: "Electricity", title: "Electric field from force on a negative charge",
    blurb: "Use E = F/|q|, then F = qE for the new charge.",
    formula: [R`E=\frac{F}{|q|}\qquad F=qE`],
    typical: () => makeEP7({ qmag: 4, F: 5.5, dir: 1 }),
    generate: () => makeEP7({ qmag: randInt(2, 8), F: Number(rand(2, 12).toFixed(1)), dir: pick([1, -1]) })
  });

  /* ───────────────────────── EP8 ───────────────────────── */
  function makeEP8(v) {
    const { q1mag, q2mag, AB, BC } = v, Q1 = -q1mag * 1e-6, Q2 = q2mag * 1e-6;
    const Ui = K * Q1 * Q2 / AB, Uf = K * Q1 * Q2 / BC, Wext = Uf - Ui, Wfield = -Wext;
    return {
      prompt: `<p>Charges <b>Q₁ = −${fmt(q1mag)} µC</b> at A and <b>Q₂ = +${fmt(q2mag)} µC</b> at B are separated by <b>AB = ${fmt(AB)} m</b>. Point C is on the line through A and B, on the far side of B, with <b>BC = ${fmt(BC)} m</b>.</p><p>How much <b>external work</b> (sign included) must be done to move Q₂ quasistatically from B to C? Also state the work done by the electric field.</p>`,
      diagram: null,
      fields: [{ label: "External work", unit: "J", answer: Wext, tol: 0.03 }],
      hint: "Find the potential energy U = kQ₁Q₂/r at the start and at the end. W_ext = U_final − U_initial.",
      formula: [R`U=\frac{kQ_1Q_2}{r}`, R`W_{\text{ext}}=\Delta U=U_f-U_i=-W_{\text{field}}`],
      steps: [
        R`<b>Potential energy at the start (r = AB = ${fmt(AB)} m):</b> \(U_i=\dfrac{kQ_1Q_2}{AB}=8.99\times10^9\dfrac{(-${fmt(q1mag)}\times10^{-6})(+${fmt(q2mag)}\times10^{-6})}{${fmt(AB)}}=${fmt(Ui, 4)}\ \text{J}\).`,
        R`<b>Potential energy at the end (r = BC = ${fmt(BC)} m):</b> \(U_f=8.99\times10^9\dfrac{(-${fmt(q1mag)}\times10^{-6})(+${fmt(q2mag)}\times10^{-6})}{${fmt(BC)}}=${fmt(Uf, 4)}\ \text{J}\).`,
        R`<b>External work:</b> \(W_{\text{ext}}=U_f-U_i=${fmt(Uf, 4)}-(${fmt(Ui, 4)})=${fmt(Wext, 4)}\ \text{J}\).`,
        R`<b>Work by the field:</b> \(W_{\text{field}}=-W_{\text{ext}}=${fmt(Wfield, 4)}\ \text{J}\). W_ext is negative because attraction pulls Q₂ toward C, so the field does the work.`
      ],
      answerSummary: `External work = ${fmt(Wext, 4)} J; field does ${fmt(Wfield, 4)} J.`
    };
  }
  T.push({
    id: "EP8", section: "Electricity", title: "Work to move Q₂ closer to Q₁",
    blurb: "Use potential energy difference; watch the sign of external work.",
    formula: [R`U=\frac{kQ_1Q_2}{r}\qquad W_{\text{ext}}=U_f-U_i`],
    typical: () => makeEP8({ q1mag: 3, q2mag: 5, AB: 5, BC: 2.5 }),
    generate: () => { const AB = pick([4, 5, 6, 8, 10]); const BC = pick([1.5, 2, 2.5, 3, 4].filter(x => x < AB)); return makeEP8({ q1mag: randInt(2, 6), q2mag: randInt(2, 8), AB, BC }); }
  });

  /* ───────────────────────── EP9 ───────────────────────── */
  function makeEP9(v) {
    const { q1, q2, q3 } = v, q = q1 + q2 + q3, flux = q / EPS0;
    return {
      prompt: `<p>Three point charges <b>q₁ = ${fmt(q1)} C</b>, <b>q₂ = ${fmt(q2)} C</b>, and <b>q₃ = ${fmt(q3)} C</b> are enclosed inside a closed surface.</p><p>Find the total electric flux through the surface. (ε₀ = 8.854×10⁻¹² C²/(N·m²).)</p>`,
      diagram: null,
      fields: [{ label: "Total flux", unit: "×10¹² N·m²/C", answer: flux / 1e12, tol: 0.02 }],
      hint: "Gauss's law uses only the total charge inside the surface.",
      formula: [R`\Phi_E=\frac{q_{\text{enc}}}{\varepsilon_0}`],
      steps: [
        R`<b>Add the enclosed charges:</b> \(q_{\text{enc}}=q_1+q_2+q_3=${fmt(q1)}+${fmt(q2)}+${fmt(q3)}=${fmt(q)}\ \text{C}\).`,
        R`<b>Apply Gauss's law:</b> \(\Phi_E=\dfrac{q_{\text{enc}}}{\varepsilon_0}=\dfrac{${fmt(q)}}{8.854\times10^{-12}}=${fmt(flux, 4)}\ \text{N·m}^2/\text{C}\).`,
        R`<b>Answer:</b> \(\Phi_E=${fmt(flux / 1e12, 4)}\times10^{12}\ \text{N·m}^2/\text{C}\).`
      ],
      answerSummary: `(${fmt(q)} C)/ε₀ ≈ ${fmt(flux / 1e12, 3)}×10¹² N·m²/C.`
    };
  }
  T.push({
    id: "EP9", section: "Electricity", title: "Total flux from enclosed charges",
    blurb: "Add the charges and divide by ε₀.",
    formula: [R`\Phi_E=\frac{q_{\text{enc}}}{\varepsilon_0}`],
    typical: () => makeEP9({ q1: 6, q2: 5, q3: 3 }),
    generate: () => makeEP9({ q1: randInt(2, 9), q2: randInt(2, 9), q3: randInt(2, 9) })
  });

  /* ───────────────────────── EP10 ───────────────────────── */
  function makeEP10(v) {
    const { qAmag, qBmag, r_cm } = v, r = r_cm / 100;
    const U = K * (qAmag * 1e-6) * (-qBmag * 1e-6) / r, Wsep = -U;
    return {
      prompt: `<p>Two point charges are separated by <b>${fmt(r_cm)} cm</b>: <b>q<sub>A</sub> = +${fmt(qAmag)} µC</b> and <b>q<sub>B</sub> = −${fmt(qBmag)} µC</b>.</p><p>(a) What is the electric potential energy of the pair?<br>(b) How much external work is required to separate them to infinity?</p>`,
      diagram: null,
      fields: [
        { label: "Potential energy", unit: "J", answer: U, tol: 0.03 },
        { label: "External work to separate", unit: "J", answer: Wsep, tol: 0.03 }
      ],
      hint: "U = kq_Aq_B/r with signs. At infinity U = 0, so W_ext = 0 − U.",
      formula: [R`U=\frac{kq_Aq_B}{r}`, R`W_{\text{ext}}=U_\infty-U=-U`],
      steps: [
        R`<b>Distance in metres:</b> \(r=${fmt(r_cm)}\ \text{cm}=${fmt(r)}\ \text{m}\).`,
        R`<b>Potential energy:</b> \(U=\dfrac{kq_Aq_B}{r}=8.99\times10^9\dfrac{(+${fmt(qAmag)}\times10^{-6})(-${fmt(qBmag)}\times10^{-6})}{${fmt(r)}}=${fmt(U, 4)}\ \text{J}\). It is negative because the charges attract.`,
        R`<b>Separate to infinity:</b> \(W_{\text{ext}}=U_\infty-U=0-(${fmt(U, 4)})=${fmt(Wsep, 4)}\ \text{J}\).`,
        R`<b>Note:</b> the printed problem says “accelerated to A”, which would make \(r\to0\) and \(U\to-\infty\). The intended typical answer is the pair's energy, \(U\approx-3.24\ \text{J}\).`
      ],
      answerSummary: `Potential energy U = ${fmt(U, 4)} J; work to separate = ${fmt(Wsep, 4)} J.`
    };
  }
  T.push({
    id: "EP10", section: "Electricity", title: "Potential energy of two point charges",
    blurb: "Signed potential energy and the work to separate the charges.",
    formula: [R`U=\frac{kq_Aq_B}{r}\qquad W_{\text{ext to }\infty}=-U`],
    typical: () => makeEP10({ qAmag: 9, qBmag: 4, r_cm: 10 }),
    generate: () => makeEP10({ qAmag: randInt(3, 10), qBmag: randInt(2, 8), r_cm: pick([5, 8, 10, 12, 15, 20, 25, 30]) })
  });

  /* ───────────────────────── EP11 ───────────────────────── */
  function wedgeDiagram(v) {
    const { h_cm, L_cm, theta } = v;
    return `<svg viewBox="0 0 620 330" class="problem-svg" role="img" aria-label="Triangular prism in a uniform electric field">
      <polygon points="115,235 115,95 370,235" fill="#FBE3C8" stroke="#14213D" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="115,95 250,48 505,188 370,235" fill="#FFF1DF" stroke="#14213D" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="115,235 250,188 505,188 370,235" fill="#F6D6B4" stroke="#14213D" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="115" y1="95" x2="370" y2="235" stroke="#14213D" stroke-width="2.2"/>
      <path d="M115 150 A55 55 0 0 1 142 150" fill="none" stroke="#14213D" stroke-width="2"/>
      <text x="126" y="146" class="svg-label small">${fmt(theta)}°</text>
      <line x1="88" y1="95" x2="88" y2="235" stroke="#14213D" stroke-width="1.6" marker-start="url(#arr2)" marker-end="url(#arr2)"/>
      <text x="76" y="170" text-anchor="end" class="svg-label">h = ${fmt(h_cm)} cm</text>
      <line x1="120" y1="86" x2="255" y2="39" stroke="#14213D" stroke-width="1.6" marker-start="url(#arr2)" marker-end="url(#arr2)"/>
      <text x="190" y="55" text-anchor="middle" class="svg-label">L = ${fmt(L_cm)} cm</text>
      <defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="4" refY="3" orient="auto-start-reverse"><path d="M0,0 L7,3 L0,6 Z" fill="#14213D"/></marker></defs>
      <g stroke="#D9532B" stroke-width="2.4" fill="none" marker-end="url(#earr)">
        <line x1="360" y1="118" x2="565" y2="118"/><line x1="330" y1="150" x2="565" y2="150"/>
        <line x1="390" y1="180" x2="565" y2="180"/><line x1="440" y1="205" x2="565" y2="205"/>
      </g>
      <defs><marker id="earr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#D9532B"/></marker></defs>
      <text x="555" y="105" text-anchor="end" fill="#D9532B" class="svg-label">E</text>
    </svg>`;
  }
  function makeEP11(v) {
    const { E10, h_cm, L_cm, theta } = v, E = E10 * 1e4, h = h_cm / 100, L = L_cm / 100;
    const Aproj = h * L, flux = E * Aproj, A_slant = Aproj / Math.cos(theta * Math.PI / 180);
    return {
      prompt: `<p>A closed triangular prism (wedge) rests in a horizontal uniform electric field of magnitude <b>E = ${fmt(E10)}×10⁴ N/C</b> pointing to the right. Its vertical rectangular face is on the left: height <b>h = ${fmt(h_cm)} cm</b>, length <b>L = ${fmt(L_cm)} cm</b> (the length runs along the field direction, into the page). This left face is perpendicular to E and faces left. The slanted face makes an angle <b>θ = ${fmt(theta)}°</b> with the vertical.</p><p>Calculate the electric flux through (a) the vertical rectangular face, (b) the slanted face, and (c) the entire closed surface. Take outward normals and give signs.</p>`,
      diagram: wedgeDiagram(v),
      fields: [
        { label: "Flux through vertical face", unit: "×10³ N·m²/C", answer: -flux / 1e3, tol: 0.02 },
        { label: "Flux through slanted face", unit: "×10³ N·m²/C", answer: flux / 1e3, tol: 0.02 },
        { label: "Net flux through closed surface", unit: "N·m²/C", answer: 0, tolAbs: 1e-6 }
      ],
      hint: "The left face has flux −EA. The slanted face has the same projected area hL, so its flux is +EA. A closed surface with no charge inside has zero net flux.",
      formula: [R`\Phi=EA\cos\theta`, R`A_{\text{vertical}}=hL`, R`\Phi_{\text{net}}=\frac{q_{\text{enc}}}{\varepsilon_0}=0`],
      steps: [
        R`<b>Vertical face area:</b> \(A=hL=(${fmt(h)}\ \text{m})(${fmt(L)}\ \text{m})=${fmt(Aproj, 4)}\ \text{m}^2\).`,
        R`<b>(a) Vertical left face:</b> outward normal is opposite to \(\vec{E}\) \((\theta=180^\circ)\): \(\Phi_{\text{vert}}=EA\cos180^\circ=-(${fmt(E10)}\times10^4)(${fmt(Aproj, 4)})=-${fmt(flux / 1e3, 4)}\times10^3\ \text{N·m}^2/\text{C}\).`,
        R`<b>(b) Slanted face:</b> \(A_{\text{slant}}=\dfrac{A}{\cos\theta}=${fmt(A_slant, 4)}\ \text{m}^2\), so \(\Phi_{\text{slant}}=EA_{\text{slant}}\cos\theta=EA=+${fmt(flux / 1e3, 4)}\times10^3\ \text{N·m}^2/\text{C}\).`,
        R`<b>(c) Closed surface:</b> no charge is enclosed, so \(q_{\text{enc}}=0\) and \(\Phi_{\text{net}}=\dfrac{q_{\text{enc}}}{\varepsilon_0}=0\). Check: \(\Phi_{\text{vert}}+\Phi_{\text{slant}}=0\). ✓`
      ],
      answerSummary: `Vertical face: −${fmt(flux / 1e3, 3)}×10³; slanted face: +${fmt(flux / 1e3, 3)}×10³; net: 0 N·m²/C.`
    };
  }
  T.push({
    id: "EP11", section: "Electricity", title: "Flux through a triangular prism",
    blurb: "Use projection onto the field and close with Gauss's law.",
    formula: [R`\Phi=EA\cos\theta`, R`\Phi_{\text{net}}=\frac{q_{\text{enc}}}{\varepsilon_0}=0`],
    typical: () => makeEP11({ E10: 7.8, h_cm: 10, L_cm: 30, theta: 60 }),
    generate: () => makeEP11({ E10: Number(rand(3, 9.5).toFixed(2)), h_cm: pick([6, 8, 10, 12, 14, 16]), L_cm: pick([20, 24, 30, 36, 40, 45]), theta: pick([30, 45, 60]) })
  });

  /* ───────────────────────── EP12 ───────────────────────── */
  function makeEP12(v) {
    const { V, R1, n1, R2 } = v, Req = n1 * R1 + R2, I = V / Req, VR1 = I * R1, P = V * I;
    return {
      prompt: `<p>A battery with terminal voltage <b>${fmt(V)} V</b> is connected to a series circuit containing <b>${n1} resistors of ${fmt(R1)} Ω</b> and <b>one resistor of ${fmt(R2)} Ω</b>. The battery has negligible internal resistance.</p><p>Calculate (a) the equivalent resistance, (b) the current through each resistor, (c) the potential drop across one ${fmt(R1)} Ω resistor, and (d) the total power dissipated.</p>`,
      diagram: null,
      fields: [
        { label: "Equivalent resistance", unit: "Ω", answer: Req, tol: 0.01 },
        { label: "Current", unit: "A", answer: I, tol: 0.015 },
        { label: "Voltage across one R1", unit: "V", answer: VR1, tol: 0.015 },
        { label: "Total power", unit: "W", answer: P, tol: 0.015 }
      ],
      hint: "In series, resistances add and the current is the same everywhere.",
      formula: [R`R_{\text{total}}=R_1+R_2+\cdots`, R`I=\frac{V}{R_{\text{total}}},\qquad V_i=IR_i,\qquad P=VI`],
      steps: [
        R`<b>Total resistance:</b> \(R_{\text{total}}=${n1}(${fmt(R1)})+${fmt(R2)}=${fmt(Req)}\ \Omega\).`,
        R`<b>Current:</b> \(I=\dfrac{V}{R_{\text{total}}}=\dfrac{${fmt(V)}}{${fmt(Req)}}=${fmt(I, 4)}\ \text{A}\).`,
        R`<b>Voltage across one ${fmt(R1)} Ω resistor:</b> \(V_1=IR_1=(${fmt(I, 4)})(${fmt(R1)})=${fmt(VR1, 4)}\ \text{V}\).`,
        R`<b>Total power:</b> \(P=VI=(${fmt(V)})(${fmt(I, 4)})=${fmt(P, 4)}\ \text{W}\). Check: \(I^2R_{\text{total}}=${fmt(I * I * Req, 4)}\ \text{W}\). ✓`
      ],
      answerSummary: `${fmt(Req)} Ω; ${fmt(I, 4)} A; ${fmt(VR1, 4)} V; ${fmt(P, 4)} W.`
    };
  }
  T.push({
    id: "EP12", section: "Electricity", title: "Series circuit: R, current, voltage, power",
    blurb: "Add resistances, find the common current, then use Ohm's law.",
    formula: [R`R_{\text{total}}=\sum R_i,\qquad I=\frac{V}{R_{\text{total}}},\qquad P=VI`],
    typical: () => makeEP12({ V: 9, R1: 20, n1: 4, R2: 10 }),
    generate: () => { const R1 = pick([10, 15, 20, 25, 30]); return makeEP12({ V: pick([6, 9, 12, 18, 24]), R1, n1: 4, R2: R1 / 2 }); }
  });

  /* ───────────────────────── EP13 ───────────────────────── */
  function makeEP13(v) {
    const { V, R1, R2, R3 } = v, Req = 1 / (1 / R1 + 1 / R2 + 1 / R3), I = V / Req;
    const I1 = V / R1, I2 = V / R2, I3 = V / R3, P = V * I;
    return {
      prompt: `<p>Three resistors <b>R₁ = ${fmt(R1)} Ω</b>, <b>R₂ = ${fmt(R2)} Ω</b>, and <b>R₃ = ${fmt(R3)} Ω</b> are connected in parallel across a <b>${fmt(V)} V</b> source.</p><p>Calculate (a) the equivalent resistance, (b) the total current supplied by the source, (c) the current in R₁, and (d) the total power delivered by the source.</p>`,
      diagram: null,
      fields: [
        { label: "Equivalent resistance", unit: "Ω", answer: Req, tol: 0.02 },
        { label: "Total current", unit: "A", answer: I, tol: 0.02 },
        { label: "Current in R1", unit: "A", answer: I1, tol: 0.02 },
        { label: "Total power", unit: "W", answer: P, tol: 0.02 }
      ],
      hint: "Each parallel resistor has the full voltage V. Add the branch currents to get the total.",
      formula: [R`\frac{1}{R_{\text{total}}}=\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3}`, R`I=\frac{V}{R_{\text{total}}},\qquad I_i=\frac{V}{R_i},\qquad P=VI`],
      steps: [
        R`<b>Total resistance:</b> \(\dfrac{1}{R_{\text{total}}}=\dfrac{1}{${fmt(R1)}}+\dfrac{1}{${fmt(R2)}}+\dfrac{1}{${fmt(R3)}}=${fmt(1 / R1 + 1 / R2 + 1 / R3, 4)}\ \Omega^{-1}\), so \(R_{\text{total}}=${fmt(Req, 4)}\ \Omega\).`,
        R`<b>Total current:</b> \(I=\dfrac{V}{R_{\text{total}}}=\dfrac{${fmt(V)}}{${fmt(Req, 4)}}=${fmt(I, 4)}\ \text{A}\).`,
        R`<b>Current in R1:</b> \(I_1=\dfrac{V}{R_1}=\dfrac{${fmt(V)}}{${fmt(R1)}}=${fmt(I1, 4)}\ \text{A}\). Also \(I_2=${fmt(I2, 4)}\ \text{A}\), \(I_3=${fmt(I3, 4)}\ \text{A}\); their sum is ${fmt(I1 + I2 + I3, 4)} A. ✓`,
        R`<b>Total power:</b> \(P=VI=(${fmt(V)})(${fmt(I, 4)})=${fmt(P, 4)}\ \text{W}\).`
      ],
      answerSummary: `${fmt(Req, 4)} Ω; ${fmt(I, 4)} A; I₁ = ${fmt(I1, 4)} A; ${fmt(P, 4)} W.`
    };
  }
  T.push({
    id: "EP13", section: "Electricity", title: "Parallel circuit: R, currents, power",
    blurb: "Use reciprocals for resistance; every branch sees the full voltage.",
    formula: [R`\frac{1}{R_{\text{total}}}=\sum\frac{1}{R_i},\qquad I=\frac{V}{R_{\text{total}}},\qquad P=VI`],
    typical: () => makeEP13({ V: 3, R1: 1, R2: 2, R3: 2 }),
    generate: () => makeEP13({ V: pick([3, 6, 9, 12, 24]), R1: pick([1, 1.5, 2, 3]), R2: pick([2, 3, 4, 6]), R3: pick([2, 3, 4, 6]) })
  });

  /* ───────────────────────── EP14 ───────────────────────── */
  function makeEP14(v) {
    const { emf, r1, Rbig, Rmid, r3 } = v;
    const Ia = emf / (Rbig + r1), Va = Ia * Rbig;
    const Ib = emf / (Rmid + r1), Vb = Ib * Rmid, Pc = Ib * Ib * Rmid;
    const Id = emf / (Rmid + r3), Vd = Id * Rmid, Pd = Id * Id * Rmid;
    return {
      prompt: `<p>A battery has emf <b>ℰ = ${fmt(emf)} V</b> and internal resistance <b>r = ${fmt(r1)} Ω</b>.</p><p>(a) Find its terminal voltage when connected to a <b>${fmt(Rbig)} Ω</b> load.<br>(b) Find the terminal voltage when connected to a <b>${fmt(Rmid)} Ω</b> load.<br>(c) What power does the ${fmt(Rmid)} Ω load dissipate?<br>(d) If the internal resistance increases to <b>${fmt(r3)} Ω</b> (same ${fmt(Rmid)} Ω load), find the current, terminal voltage, and power dissipated by the load.</p>`,
      diagram: null,
      fields: [
        { label: "(a) Terminal voltage, high-R load", unit: "V", answer: Va, tol: 0.015 },
        { label: "(b) Terminal voltage, low-R load", unit: "V", answer: Vb, tol: 0.015 },
        { label: "(c) Power in low-R load", unit: "W", answer: Pc, tol: 0.02 },
        { label: "(d) Current with r′", unit: "A", answer: Id, tol: 0.015 },
        { label: "(d) Terminal voltage with r′", unit: "V", answer: Vd, tol: 0.015 },
        { label: "(d) Power in load with r′", unit: "W", answer: Pd, tol: 0.02 }
      ],
      hint: "For each load: first I = ℰ/(R + r), then V_terminal = IR and P = I²R.",
      formula: [R`I=\frac{\mathcal{E}}{R+r}`, R`V_{\text{terminal}}=IR=\mathcal{E}-Ir`, R`P_{\text{load}}=I^2R`],
      steps: [
        R`<b>(a) ${fmt(Rbig)} Ω load:</b> \(I=\dfrac{${fmt(emf)}}{${fmt(Rbig)}+${fmt(r1)}}=${fmt(Ia, 5)}\ \text{A}\), \(V_{\text{terminal}}=IR=(${fmt(Ia, 5)})(${fmt(Rbig)})=${fmt(Va, 5)}\ \text{V}\).`,
        R`<b>(b) ${fmt(Rmid)} Ω load:</b> \(I=\dfrac{${fmt(emf)}}{${fmt(Rmid)}+${fmt(r1)}}=${fmt(Ib, 5)}\ \text{A}\), \(V_{\text{terminal}}=IR=(${fmt(Ib, 5)})(${fmt(Rmid)})=${fmt(Vb, 5)}\ \text{V}\).`,
        R`<b>(c) Power in the ${fmt(Rmid)} Ω load:</b> \(P=I^2R=(${fmt(Ib, 5)})^2(${fmt(Rmid)})=${fmt(Pc, 5)}\ \text{W}\).`,
        R`<b>(d) Internal resistance rises to ${fmt(r3)} Ω:</b> \(I=\dfrac{${fmt(emf)}}{${fmt(Rmid)}+${fmt(r3)}}=${fmt(Id, 5)}\ \text{A}\), \(V_{\text{terminal}}=IR=${fmt(Vd, 5)}\ \text{V}\), \(P=I^2R=${fmt(Pd, 5)}\ \text{W}\).`
      ],
      answerSummary: `(a) ${fmt(Va, 5)} V; (b) ${fmt(Vb, 5)} V; (c) ${fmt(Pc, 5)} W; (d) ${fmt(Id, 5)} A, ${fmt(Vd, 5)} V, ${fmt(Pd, 5)} W.`
    };
  }
  T.push({
    id: "EP14", section: "Electricity", title: "Battery with internal resistance",
    blurb: "Terminal voltage and load power for different loads.",
    formula: [R`I=\frac{\mathcal{E}}{R+r},\qquad V_{\text{terminal}}=IR=\mathcal{E}-Ir,\qquad P=I^2R`],
    typical: () => makeEP14({ emf: 12, r1: 0.1, Rbig: 10, Rmid: 0.5, r3: 0.5 }),
    generate: () => makeEP14({ emf: pick([9, 12, 15, 18, 24]), r1: pick([0.05, 0.1, 0.2, 0.3, 0.5]), Rbig: pick([5, 8, 10, 12, 15]), Rmid: pick([0.2, 0.5, 1, 2]), r3: pick([0.5, 0.8, 1, 1.5, 2]) })
  });

  /* ───────────────────────── EP15 ───────────────────────── */
  function makeEP15(v) {
    const { C1, C2, C3, C4, C5, V } = v;
    const C23 = 1 / (1 / C2 + 1 / C3), Cblock = C23 + C4;
    const Ceq = 1 / (1 / C1 + 1 / Cblock + 1 / C5);
    const Qtot = Ceq * V, Vblock = Qtot / Cblock, Q3 = C23 * Vblock;
    return {
      prompt: `<p>Five capacitors are connected as shown. <b>C₁ = ${fmt(C1)} µF</b> is in series with the parallel block, which consists of the series pair <b>C₂ = ${fmt(C2)} µF, C₃ = ${fmt(C3)} µF</b> in parallel with <b>C₄ = ${fmt(C4)} µF</b>; the combination is then in series with <b>C₅ = ${fmt(C5)} µF</b>. The network is connected across a <b>${fmt(V)} V</b> battery.</p><p>Determine the charge on capacitor C₃ (in µC).</p>`,
      diagram: svgCapNetwork(v),
      fields: [{ label: "Charge on C3", unit: "µC", answer: Q3, tol: 0.025 }],
      hint: "Reduce the network from the inside out, find the total charge, then work back to the voltage across the middle block.",
      formula: [R`\frac{1}{C_{\text{series}}}=\frac{1}{C_1}+\frac{1}{C_2}+\cdots`, R`C_{\text{parallel}}=C_1+C_2+\cdots`, R`Q=CV`],
      steps: [
        R`<b>Step 1 — C₂ and C₃ in series:</b> \(C_{23}=\dfrac{C_2C_3}{C_2+C_3}=\dfrac{${fmt(C2)}\times${fmt(C3)}}{${fmt(C2)}+${fmt(C3)}}=${fmt(C23, 4)}\ \mu\text{F}\).`,
        R`<b>Step 2 — parallel block:</b> \(C_{\text{block}}=C_{23}+C_4=${fmt(C23, 4)}+${fmt(C4)}=${fmt(Cblock, 4)}\ \mu\text{F}\).`,
        R`<b>Step 3 — total capacitance:</b> \(\dfrac{1}{C_{\text{total}}}=\dfrac{1}{${fmt(C1)}}+\dfrac{1}{${fmt(Cblock, 4)}}+\dfrac{1}{${fmt(C5)}}\), so \(C_{\text{total}}=${fmt(Ceq, 4)}\ \mu\text{F}\).`,
        R`<b>Step 4 — total charge:</b> \(Q_{\text{total}}=C_{\text{total}}V=(${fmt(Ceq, 4)}\ \mu\text{F})(${fmt(V)}\ \text{V})=${fmt(Qtot, 4)}\ \mu\text{C}\).`,
        R`<b>Step 5 — voltage across the block:</b> \(V_{\text{block}}=\dfrac{Q_{\text{total}}}{C_{\text{block}}}=\dfrac{${fmt(Qtot, 4)}}{${fmt(Cblock, 4)}}=${fmt(Vblock, 4)}\ \text{V}\).`,
        R`<b>Step 6 — charge on C₃:</b> C₂ and C₃ are in series, so they have the same charge: \(Q_3=C_{23}V_{\text{block}}=(${fmt(C23, 4)}\ \mu\text{F})(${fmt(Vblock, 4)}\ \text{V})=${fmt(Q3, 4)}\ \mu\text{C}\).`
      ],
      answerSummary: `Total capacitance = ${fmt(Ceq, 4)} µF; total charge = ${fmt(Qtot, 4)} µC; Q₃ = ${fmt(Q3, 4)} µC.`
    };
  }
  T.push({
    id: "EP15", section: "Electricity", title: "Five-capacitor network — charge on C₃",
    blurb: "Reduce the network from the inside out, then work back to C₃.",
    formula: [R`\frac{1}{C_{\text{series}}}=\sum\frac{1}{C_i},\qquad C_{\text{parallel}}=\sum C_i,\qquad Q=CV`],
    typical: () => makeEP15({ C1: 9, C2: 6, C3: 6, C4: 6, C5: 9, V: 12 }),
    generate: () => makeEP15({ C1: pick([6, 8, 9, 10, 12]), C2: randInt(4, 8), C3: randInt(4, 8), C4: pick([4, 5, 6, 8]), C5: pick([6, 8, 9, 10, 12]), V: pick([9, 12, 15, 18, 24]) })
  });
})();
