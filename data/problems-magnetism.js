/* Magnetism & electromagnetism problem types MP1–MP14.
   Formula boxes and step-by-step solutions use real math (LaTeX rendered with KaTeX). */
(function () {
  const { MU0, C_LIGHT, E_CHARGE, M_P, rand, randInt, pick, fmt } = window.PHYS;
  const R = String.raw;
  const T = window.PROBLEM_TYPES;

  /* ───────────── diagrams ───────────── */
  function svgBentWire(v) {
    const { I, x_cm } = v;
    return `<svg viewBox="0 0 440 315" class="problem-svg" role="img" aria-label="Wire bent at a right angle">
      <path d="M140 275 L140 72 L35 72" fill="none" stroke="#1F4BFF" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="140" y="72" width="18" height="18" fill="none" stroke="#14213D" stroke-width="1.5"/>
      <path d="M182 72 L345 72" stroke="#9CA3AF" stroke-width="1.5" stroke-dasharray="7 6"/>
      <circle cx="345" cy="72" r="5" fill="#14213D"/><text x="353" y="66" class="svg-label">P</text>
      <line x1="305" y1="72" x2="305" y2="100" stroke="#14213D" stroke-width="1.4" marker-start="url(#arrM)" marker-end="url(#arrM)"/>
      <text x="316" y="96" class="svg-label">x = ${fmt(x_cm)} cm</text>
      <path d="M132 178 L140 198 L148 178 Z" fill="#1F4BFF"/>
      <text x="156" y="202" class="svg-label" fill="#1F4BFF">I = ${fmt(I)} A (up)</text>
      <path d="M100 64 L78 72 L100 80 Z" fill="#1F4BFF"/>
      <text x="45" y="50" class="svg-label" fill="#1F4BFF">I (left)</text>
      <defs><marker id="arrM" markerWidth="8" markerHeight="8" refX="4" refY="3" orient="auto-start-reverse"><path d="M0,0 L7,3 L0,6 Z" fill="#14213D"/></marker></defs>
    </svg>`;
  }
  function svgMagnetLoop() {
    return `<svg viewBox="0 0 600 345" class="problem-svg" role="img" aria-label="Bar magnet moving toward a loop connected to resistor">
      <rect x="40" y="55" width="165" height="44" rx="5" fill="#DCE7FF" stroke="#14213D" stroke-width="2.2"/>
      <line x1="95" y1="55" x2="95" y2="99" stroke="#14213D" stroke-width="2"/>
      <text x="68" y="84" text-anchor="middle" class="svg-label">N</text>
      <text x="130" y="84" text-anchor="middle" class="svg-label">S</text>
      <line x1="62" y1="122" x2="165" y2="122" stroke="#D9532B" stroke-width="3" marker-end="url(#arrowRed)"/>
      <text x="112" y="145" text-anchor="middle" class="svg-label" fill="#D9532B">motion toward loop</text>
      <defs><marker id="arrowRed" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#D9532B"/></marker></defs>
      <ellipse cx="295" cy="128" rx="66" ry="86" fill="none" stroke="#E08A2E" stroke-width="5"/>
      <rect x="280" y="207" width="30" height="14" fill="#FFFDF8"/>
      <path d="M272 205 L272 240 L338 222" fill="none" stroke="#4B5563" stroke-width="2"/>
      <circle cx="340" cy="222" r="4.5" fill="#14213D"/><text x="340" y="209" text-anchor="middle" class="svg-label">a</text>
      <path d="M318 214 L424 260" fill="none" stroke="#4B5563" stroke-width="2"/>
      <rect x="350" y="228" width="44" height="20" rx="4" fill="#FDE6D6" stroke="#D9532B" stroke-width="2.2" transform="rotate(24 372 238)"/>
      <text x="386" y="226" class="svg-label" fill="#D9532B">R</text>
      <circle cx="432" cy="262" r="4.5" fill="#14213D"/><text x="442" y="276" class="svg-label">b</text>
      <path d="M280 207 L280 266 L188 284 L260 326 L432 262" fill="none" stroke="#4B5563" stroke-width="2"/>
    </svg>`;
  }
  function svgSquareLoop(v) {
    const { s_cm, I_mA, dirCW } = v, arrow = dirCW ? "clockwise" : "counterclockwise";
    return `<svg viewBox="0 0 440 330" class="problem-svg" role="img" aria-label="Horizontal square current loop seen from above">
      <text x="220" y="30" text-anchor="middle" class="svg-label">top view · current ${arrow}</text>
      <rect x="100" y="88" width="180" height="180" fill="#FFF1DF" stroke="#E08A2E" stroke-width="4" rx="2"/>
      <text x="190" y="168" text-anchor="middle" class="svg-label">side = ${fmt(s_cm)} cm</text>
      <text x="190" y="194" text-anchor="middle" class="svg-label">I = ${fmt(I_mA)} mA</text>
      <line x1="350" y1="248" x2="350" y2="106" stroke="#14213D" stroke-width="1.8" marker-end="url(#arrN)"/>
      <text x="350" y="92" text-anchor="middle" class="svg-label small">N (B_E)</text>
      <defs><marker id="arrN" markerWidth="8" markerHeight="8" refX="4" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14213D"/></marker></defs>
    </svg>`;
  }

  /* ───────────────────────── MP1 ───────────────────────── */
  function makeMP1(v) {
    const { B_uT, v_e7, theta } = v, vv = v_e7 * 1e7, B = B_uT * 1e-6, th = theta * Math.PI / 180;
    const F = E_CHARGE * vv * B * Math.sin(th), Fdisp = F / 1e-16;
    return {
      prompt: `<p>A cosmic-ray proton moves toward Earth at <b>v = ${fmt(v_e7)}×10⁷ m/s</b> and experiences a magnetic force of <b>${fmt(Fdisp, 3)}×10⁻¹⁶ N</b>. The angle between the velocity and the magnetic field is <b>${fmt(theta)}°</b>.</p><p>What is the magnetic field strength B (in µT)?</p>`,
      diagram: null,
      fields: [{ label: "Magnetic field B", unit: "µT", answer: B_uT, tol: 0.03 }],
      hint: "Use the magnetic force F = qvB sinθ and solve for B.",
      formula: [R`F=qvB\sin\theta\quad\Rightarrow\quad B=\frac{F}{qv\sin\theta}`],
      steps: [
        R`<b>Formula:</b> \(F=qvB\sin\theta\), with \(q=e=1.602\times10^{-19}\ \text{C}\).`,
        R`<b>Substitute:</b> \(B=\dfrac{F}{qv\sin\theta}=\dfrac{${fmt(Fdisp, 3)}\times10^{-16}}{(1.602\times10^{-19})(${fmt(v_e7)}\times10^7)\sin${fmt(theta)}^\circ}=${fmt(B, 4)}\ \text{T}\).`,
        R`<b>Convert:</b> \(B=${fmt(B, 4)}\times10^6\ \mu\text{T}=${fmt(B_uT, 4)}\ \mu\text{T}\).`,
        R`<b>Part (b):</b> Earth's surface field is about 25–65 µT, so ${fmt(B_uT, 3)} µT is reasonable.`
      ],
      answerSummary: `${fmt(B_uT, 3)} µT.`
    };
  }
  T.push({
    id: "MP1", section: "Magnetism", title: "Cosmic-ray proton: find B",
    blurb: "Use F = qvB sinθ.",
    formula: [R`F=qvB\sin\theta\quad\Rightarrow\quad B=\frac{F}{qv\sin\theta}`],
    typical: () => makeMP1({ B_uT: 30, v_e7: 5, theta: 45 }),
    generate: () => makeMP1({ B_uT: rand(15, 80), v_e7: pick([2, 3, 4, 5, 6, 7, 8]), theta: pick([30, 45, 60]) })
  });

  /* ───────────────────────── MP2 ───────────────────────── */
  function makeMP2(opts) {
    const { F_pN, v, B_uT } = opts, F = F_pN * 1e-12, B = B_uT * 1e-6;
    const q_nC = F / (v * B) * 1e9;
    return {
      prompt: `<p>A physicist wants to limit the magnetic force on a moving charge in her equipment to less than <b>${fmt(F_pN)}×10⁻¹² N</b>. The charge can move at a maximum speed of <b>${fmt(v)} m/s</b> in a magnetic field of <b>${fmt(B_uT)} µT</b> (perpendicular to v).</p><p>What is the greatest charge (in nC) that is allowed? (1 nC = 10⁻⁹ C.)</p>`,
      diagram: null,
      fields: [{ label: "Maximum charge", unit: "nC", answer: q_nC, tol: 0.025 }],
      hint: "Set F = qvB and solve for q.",
      formula: [R`F=qvB\quad\Rightarrow\quad q_{\max}=\frac{F}{vB}`],
      steps: [
        R`<b>Maximum force:</b> \(F=qvB\) (since \(\sin90^\circ=1\)).`,
        R`<b>Solve for q:</b> \(q_{\max}=\dfrac{F}{vB}=\dfrac{${fmt(F_pN)}\times10^{-12}}{(${fmt(v)})(${fmt(B_uT)}\times10^{-6})}=${fmt(q_nC, 4)}\times10^{-9}\ \text{C}\).`,
        R`<b>Answer:</b> \(q_{\max}=${fmt(q_nC, 3)}\ \text{nC}\). This is smaller than 1 nC, while ordinary static charges are often several nC or more — so the limit would be difficult to guarantee.`
      ],
      answerSummary: `${fmt(q_nC, 3)} nC.`
    };
  }
  T.push({
    id: "MP2", section: "Magnetism", title: "Largest charge for a force limit",
    blurb: "Rearrange F = qvB.",
    formula: [R`q_{\max}=\frac{F}{vB}`],
    typical: () => makeMP2({ F_pN: 1, v: 30, B_uT: 50 }),
    generate: () => makeMP2({ F_pN: Number(rand(0.5, 5).toFixed(1)), v: pick([20, 25, 30, 40, 50, 60, 80, 100]), B_uT: rand(30, 60) })
  });

  /* ───────────────────────── MP3 ───────────────────────── */
  function makeMP3(v) {
    const { N, l, I } = v, B = MU0 * N * I / l;
    return {
      prompt: `<p>A solenoid of length <b>${fmt(l)} m</b> has <b>${fmt(N)} loops</b> and carries a current of <b>${fmt(I)} A</b>.</p><p>What is the magnetic field inside the solenoid (in tesla)?</p>`,
      diagram: null,
      fields: [{ label: "Magnetic field inside", unit: "T", answer: B, tol: 0.02 }],
      hint: "B = μ₀NI/l, where N/l is the number of turns per metre.",
      formula: [R`B=\mu_0 nI=\mu_0\frac{NI}{l},\qquad n=\frac{N}{l}`],
      steps: [
        R`<b>Turns per metre:</b> \(n=\dfrac{N}{l}=\dfrac{${fmt(N)}}{${fmt(l)}}=${fmt(N / l, 5)}\ \text{m}^{-1}\).`,
        R`<b>Magnetic field:</b> \(B=\mu_0nI=(4\pi\times10^{-7})(${fmt(N / l, 5)})(${fmt(I)})=${fmt(B, 4)}\ \text{T}\).`
      ],
      answerSummary: `${fmt(B, 4)} T.`
    };
  }
  T.push({
    id: "MP3", section: "Magnetism", title: "Field inside a long solenoid",
    blurb: "Use B = μ₀NI/l.",
    formula: [R`B=\mu_0 nI=\mu_0\frac{NI}{l}`],
    typical: () => makeMP3({ N: 2000, l: 2, I: 1600 }),
    generate: () => makeMP3({ N: randInt(10, 50) * 100, l: pick([1, 1.5, 2, 2.5, 3]), I: pick([200, 400, 600, 800, 1000, 1200, 1600, 2000]) })
  });

  /* ───────────────────────── MP4 ───────────────────────── */
  function makeMP4(v) {
    const { BE_uT, factor, r_cm } = v, BE = BE_uT * 1e-6, Btarget = factor * BE, r = r_cm / 100;
    const I = 2 * Math.PI * r * Btarget / MU0;
    return {
      prompt: `<p>At a certain location Earth's magnetic field has magnitude <b>B<sub>E</sub> = ${fmt(BE_uT)} µT</b>. A long straight wire is to produce a magnetic field whose strength is <b>${fmt(factor)} times</b> Earth's field at a perpendicular distance of <b>${fmt(r_cm)} cm</b> from the wire.</p><p>Find the current in the wire (in A).</p>`,
      diagram: null,
      fields: [{ label: "Current in the wire", unit: "A", answer: I, tol: 0.02 }],
      hint: "Set B = μ₀I/(2πr) equal to the target field.",
      formula: [R`B=\frac{\mu_0 I}{2\pi r}\quad\Rightarrow\quad I=\frac{2\pi rB}{\mu_0}`],
      steps: [
        R`<b>Target field:</b> \(B=${fmt(factor)}\times(${fmt(BE_uT)}\times10^{-6})=${fmt(Btarget * 1e6, 4)}\ \mu\text{T}=${fmt(Btarget, 4)}\ \text{T}\).`,
        R`<b>Solve for current:</b> \(I=\dfrac{2\pi rB}{\mu_0}=\dfrac{2\pi(${fmt(r)})(${fmt(Btarget, 4)})}{4\pi\times10^{-7}}=${fmt(I, 4)}\ \text{A}\).`,
        R`<b>Check:</b> \(\dfrac{\mu_0I}{2\pi r}=${fmt(Btarget * 1e6, 4)}\ \mu\text{T}=${fmt(factor)}\times B_E\). ✓`
      ],
      answerSummary: `${fmt(I, 4)} A.`
    };
  }
  T.push({
    id: "MP4", section: "Magnetism", title: "Current in a long wire for a target field",
    blurb: "Use the infinite-wire field formula.",
    formula: [R`I=\frac{2\pi rB}{\mu_0}`],
    typical: () => makeMP4({ BE_uT: 50, factor: 2, r_cm: 5 }),
    generate: () => makeMP4({ BE_uT: rand(25, 60), factor: pick([2, 3, 4, 5]), r_cm: pick([2, 3, 4, 5, 6, 8, 10, 12]) })
  });

  /* ───────────────────────── MP5 ───────────────────────── */
  function makeMP5(v) {
    const { r_cm, I_mA, B, theta } = v, r = r_cm / 100, I = I_mA / 1000, th = theta * Math.PI / 180;
    const m = I * Math.PI * r * r, tau = m * B * Math.sin(th), m_u = m * 1e6, tau_u = tau * 1e6;
    return {
      prompt: `<p>A circular current loop of radius <b>${fmt(r_cm)} cm</b> carries a current of <b>${fmt(I_mA)} mA</b>.</p><p>(a) What is the magnitude of its magnetic dipole moment (in µA·m²)?<br>(b) If the loop's magnetic moment is oriented at <b>${fmt(theta)}°</b> to a uniform magnetic field of <b>${fmt(B)} T</b>, what is the magnitude of the torque it experiences (in µN·m)?</p>`,
      diagram: null,
      fields: [
        { label: "Magnetic moment μ", unit: "µA·m²", answer: m_u, tol: 0.02 },
        { label: "Torque τ", unit: "µN·m", answer: tau_u, tol: 0.025 }
      ],
      hint: "μ = Iπr² and τ = μB sinθ.",
      formula: [R`\mu=IA=I\pi r^2`, R`\tau=\mu B\sin\theta`],
      steps: [
        R`<b>Magnetic moment:</b> \(\mu=I\pi r^2=(${fmt(I)}\ \text{A})\,\pi(${fmt(r)}\ \text{m})^2=${fmt(m, 4)}\ \text{A·m}^2=${fmt(m_u, 4)}\ \mu\text{A·m}^2\).`,
        R`<b>Torque:</b> \(\tau=\mu B\sin\theta=(${fmt(m, 4)})(${fmt(B)})\sin${fmt(theta)}^\circ=${fmt(tau, 4)}\ \text{N·m}=${fmt(tau_u, 4)}\ \mu\text{N·m}\).`,
        R`<b>Direction:</b> \(\vec{\tau}=\vec{\mu}\times\vec{B}\) tries to align the loop normal \(\vec{\mu}\) with \(\vec{B}\).`
      ],
      answerSummary: `μ = ${fmt(m_u, 3)} µA·m²; τ = ${fmt(tau_u, 3)} µN·m.`
    };
  }
  T.push({
    id: "MP5", section: "Magnetism", title: "Magnetic moment and torque on a loop",
    blurb: "Use μ = IA and τ = μB sinθ.",
    formula: [R`\mu=I\pi r^2,\qquad \tau=\mu B\sin\theta`],
    typical: () => makeMP5({ r_cm: 2, I_mA: 2, B: 0.5, theta: 30 }),
    generate: () => makeMP5({ r_cm: pick([1, 1.5, 2, 2.5, 3, 4, 5]), I_mA: pick([1, 2, 3, 4, 5, 6, 8, 10]), B: pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), theta: pick([30, 45, 60]) })
  });

  /* ───────────────────────── MP6 ───────────────────────── */
  function makeMP6(v) {
    const { I, x_cm } = v, x = x_cm / 100, B = MU0 * I / (4 * Math.PI * x), B_uT = B * 1e6;
    return {
      prompt: `<p>A long wire carrying a steady current <b>I = ${fmt(I)} A</b> is bent at a right angle: it comes vertically upward, then turns and runs horizontally to the left. Point P lies a distance <b>x = ${fmt(x_cm)} cm</b> to the right of the corner, on the line extending the horizontal segment.</p><p>Find the magnitude (in µT) and direction of the magnetic field at P.</p>`,
      diagram: svgBentWire(v),
      fields: [
        { label: "Field magnitude at P", unit: "µT", answer: B_uT, tol: 0.025 },
        { type: "mc", label: "Field direction at P", options: ["Into the page", "Out of the page", "To the right", "Upward"], answer: 0 }
      ],
      hint: "The horizontal part points straight at P (zero field there). The vertical part is a semi-infinite wire, so its field is half of an infinite wire.",
      formula: [R`B_{\text{horizontal}}=0`, R`B_{\text{vertical}}=\frac{\mu_0 I}{4\pi x}`],
      steps: [
        R`<b>Horizontal part:</b> P lies on its line, so \(d\vec{l}\parallel\hat{r}\) and \(B_{\text{horizontal}}=0\).`,
        R`<b>Vertical part:</b> at distance \(x=${fmt(x)}\ \text{m}\) to the side of its endpoint, \(B=\dfrac{\mu_0 I}{4\pi x}=\dfrac{(4\pi\times10^{-7})(${fmt(I)})}{4\pi(${fmt(x)})}=${fmt(B, 4)}\ \text{T}=${fmt(B_uT, 4)}\ \mu\text{T}\).`,
        R`<b>Direction:</b> using the right-hand grip rule, the field on the right side of an upward current points <b>into the page</b>.`
      ],
      answerSummary: `${fmt(B_uT, 3)} µT, into the page.`
    };
  }
  T.push({
    id: "MP6", section: "Magnetism", title: "Field at the corner of a bent wire",
    blurb: "One part gives zero; the other is a semi-infinite wire.",
    formula: [R`B=\frac{\mu_0 I}{4\pi x}\quad\text{(vertical part only)}`],
    typical: () => makeMP6({ I: 10, x_cm: 5 }),
    generate: () => makeMP6({ I: pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), x_cm: pick([2, 3, 4, 5, 6, 8, 10, 12, 15]) })
  });

  /* ───────────────────────── MP7 ───────────────────────── */
  function makeMP7() {
    return {
      prompt: `<p>A bar magnet with its <b>S pole facing the loop</b> is moved <b>toward</b> the loop, as shown. The loop is connected to a resistor R between points a and b.</p><p>(a) Is <b>V_a − V_b</b> positive, negative, or zero when the magnet approaches as shown?<br>(b) If the magnet is instead <b>pulled away</b> from the loop, is V_a − V_b positive, negative, or zero?</p>`,
      diagram: svgMagnetLoop(),
      fields: [
        { type: "mc", label: "(a) Approaching (S pole first)", options: ["Positive", "Negative", "Zero"], answer: 1 },
        { type: "mc", label: "(b) Pulled away", options: ["Positive", "Negative", "Zero"], answer: 0 }
      ],
      hint: "Lenz's law: the induced current creates a field that opposes the change in flux.",
      formula: [R`\mathcal{E}=-\frac{d\Phi_B}{dt}`, R`B_{\text{induced}}\ \text{opposes the change in }\Phi_B`],
      steps: [
        R`<b>Approaching S pole:</b> the field at the loop points toward the magnet (to the left) and its leftward flux increases.`,
        R`<b>Lenz's law:</b> the induced current must make a magnetic field to the right. Viewed from the magnet side, this is a <b>clockwise</b> current.`,
        R`<b>Sign of V:</b> the induced current leaves the loop at the left side of the bottom gap, which is wired to b. So b is the positive terminal and a is negative: \(V_a-V_b<0\) → <b>negative</b>.`,
        R`<b>Pulled away:</b> the leftward flux decreases, so the induced field reverses (points left). Now a is positive, so \(V_a-V_b\) is <b>positive</b>.`
      ],
      answerSummary: `(a) Negative; (b) Positive.`
    };
  }
  T.push({
    id: "MP7", section: "Magnetism", title: "Magnet moving toward/away from a loop",
    blurb: "Use Lenz's law to find the sign of V_a − V_b.",
    formula: [R`\mathcal{E}=-\frac{d\Phi_B}{dt}`],
    typical: () => makeMP7(),
    generate: () => makeMP7()
  });

  /* ───────────────────────── MP8 ───────────────────────── */
  function makeMP8(v) {
    const { s_cm, I_mA, BE_uT, dirCW } = v, s = s_cm / 100, I = I_mA / 1000, B = BE_uT * 1e-6;
    const F = I * s * B, tauSq = I * s * s * B, P = 4 * s, Acirc = P * P / (4 * Math.PI), tauCirc = I * Acirc * B;
    const F_u = F * 1e6, tauSq_n = tauSq * 1e9, tauCirc_n = tauCirc * 1e9;
    const dirText = dirCW ? "clockwise" : "counterclockwise";
    return {
      prompt: `<p>A wire loop is a square of side <b>${fmt(s_cm)} cm</b>, lying horizontally on a tabletop. Its sides are oriented north–south and east–west. A current of <b>${fmt(I_mA)} mA</b> flows <b>${dirText}</b> viewed from above. Earth's magnetic field at this spot is horizontal, points due north, and has magnitude <b>${fmt(BE_uT)} µT</b> (ignore the vertical component).</p><p>Find (a) the magnitude of the force on each north/south side (in µN), (b) the torque on the square loop (in nN·m), and (c) the torque if the same length of wire were bent into a circle instead (same current, in nN·m).</p>`,
      diagram: svgSquareLoop(v),
      fields: [
        { label: "(a) Force on each N/S side", unit: "µN", answer: F_u, tol: 0.025 },
        { label: "(b) Torque, square loop", unit: "nN·m", answer: tauSq_n, tol: 0.025 },
        { label: "(c) Torque, circular loop", unit: "nN·m", answer: tauCirc_n, tol: 0.025 }
      ],
      hint: "N/S sides are perpendicular to B; E/W sides are parallel to B (zero force). Torque = IAB.",
      formula: [R`F=ILB\sin\theta`, R`\tau=IAB\sin\theta=\mu B\sin\theta`, R`A_{\text{circle}}=\frac{P^2}{4\pi},\qquad P=2\pi r`],
      steps: [
        R`<b>Forces:</b> the north and south sides are perpendicular to \(\vec{B}\): \(F=ILB=(${fmt(I)})(${fmt(s)})(${fmt(B)})=${fmt(F, 4)}\ \text{N}=${fmt(F_u, 4)}\ \mu\text{N}\). The east and west sides are parallel to \(\vec{B}\), so \(F=0\).`,
        R`<b>(b) Square loop:</b> \(A=s^2=(${fmt(s)})^2=${fmt(s * s, 4)}\ \text{m}^2\); the loop normal is vertical, perpendicular to \(\vec{B}\), so \(\tau=IAB=(${fmt(I)})(${fmt(s * s, 4)})(${fmt(B)})=${fmt(tauSq, 4)}\ \text{N·m}=${fmt(tauSq_n, 4)}\ \text{nN·m}\).`,
        R`<b>(c) Circle with the same perimeter:</b> \(2\pi r=4s=${fmt(P)}\ \text{m}\), so \(r=${fmt(P / (2 * Math.PI), 4)}\ \text{m}\) and \(A=\dfrac{P^2}{4\pi}=${fmt(Acirc, 4)}\ \text{m}^2\).`,
        R`<b>Torque on the circle:</b> \(\tau=IAB=(${fmt(I)})(${fmt(Acirc, 4)})(${fmt(B)})=${fmt(tauCirc, 4)}\ \text{N·m}=${fmt(tauCirc_n, 4)}\ \text{nN·m}\). The circle gives \(4/\pi\approx1.273\) times more torque.`
      ],
      answerSummary: `Force on N/S side = ${fmt(F_u, 3)} µN; square torque = ${fmt(tauSq_n, 3)} nN·m; circle torque = ${fmt(tauCirc_n, 3)} nN·m.`
    };
  }
  T.push({
    id: "MP8", section: "Magnetism", title: "Square vs circular loop in Earth's field",
    blurb: "Forces on the sides and torque on the loop.",
    formula: [R`F=ILB\sin\theta,\qquad \tau=IAB\sin\theta`, R`A_{\text{circle}}=\frac{P^2}{4\pi}`],
    typical: () => makeMP8({ s_cm: 4.5, I_mA: 24, BE_uT: 50, dirCW: true }),
    generate: () => makeMP8({ s_cm: pick([3, 3.5, 4, 4.5, 5, 6, 7, 8]), I_mA: pick([10, 12, 15, 20, 24, 30, 40, 50]), BE_uT: rand(30, 60), dirCW: pick([true, false]) })
  });

  /* ───────────────────────── MP9 ───────────────────────── */
  function makeMP9(opts) {
    const { v_k, B } = opts, v = v_k * 1000, r = M_P * v / (E_CHARGE * B), r_mm = r * 1000, E = v * B, E_kV = E / 1000;
    return {
      prompt: `<p>A cyclotron is used to accelerate protons to a speed of <b>${fmt(v_k)}×10³ m/s</b>. The magnetic field in the cyclotron is <b>${fmt(B)} T</b>.</p><p>(a) What radius (in mm) must the cyclotron have?<br>(b) The protons are then sent into a velocity selector with the same magnetic field. What electric field (in kV/m) is needed for the protons to pass straight through?</p>`,
      diagram: null,
      fields: [
        { label: "(a) Cyclotron radius", unit: "mm", answer: r_mm, tol: 0.025 },
        { label: "(b) Electric field for velocity selector", unit: "kV/m", answer: E_kV, tol: 0.02 }
      ],
      hint: "Circular motion: qvB = mv²/r. Velocity selector: qE = qvB.",
      formula: [R`qvB=\frac{mv^2}{r}\quad\Rightarrow\quad r=\frac{mv}{qB}`, R`qE=qvB\quad\Rightarrow\quad E=vB`],
      steps: [
        R`<b>(a) Radius:</b> \(r=\dfrac{mv}{qB}=\dfrac{(1.673\times10^{-27})(${fmt(v)})}{(1.602\times10^{-19})(${fmt(B)})}=${fmt(r, 4)}\ \text{m}=${fmt(r_mm, 4)}\ \text{mm}\).`,
        R`<b>(b) Velocity selector:</b> electric and magnetic forces balance, \(qE=qvB\), so \(E=vB=(${fmt(v)})(${fmt(B)})=${fmt(E, 4)}\ \text{V/m}=${fmt(E_kV, 4)}\ \text{kV/m}\).`
      ],
      answerSummary: `r = ${fmt(r_mm, 3)} mm; E = ${fmt(E_kV, 3)} kV/m.`
    };
  }
  T.push({
    id: "MP9", section: "Magnetism", title: "Cyclotron radius and velocity selector",
    blurb: "Circular motion in B, then balanced E and B forces.",
    formula: [R`r=\frac{mv}{qB},\qquad E=vB`],
    typical: () => makeMP9({ v_k: 35, B: 0.75 }),
    generate: () => makeMP9({ v_k: pick([20, 25, 30, 35, 40, 50, 60]), B: pick([0.4, 0.5, 0.6, 0.75, 0.9, 1, 1.2]) })
  });

  /* ───────────────────────── MP10 ───────────────────────── */
  function makeMP10(v) {
    const { frac, angle_deg, B_uT } = v, vv = frac * C_LIGHT, B = B_uT * 1e-6;
    const F = E_CHARGE * vv * B, F_e16 = F / 1e-16, r = M_P * vv / (E_CHARGE * B), r_km = r / 1000;
    const gamma = 1 / Math.sqrt(1 - frac * frac), r_rel = gamma * r_km;
    return {
      prompt: `<p>A proton moves at <b>${fmt(frac * 100)}% of the speed of light</b> in a direction <b>${fmt(angle_deg)}° above west</b> (westward and upward). It passes through Earth's magnetic field, which points <b>due north</b> with magnitude <b>${fmt(B_uT)} µT</b>.</p><p>Find (a) the magnitude of the magnetic force (in 10⁻¹⁶ N), (b) the radius of curvature of its path (in km), and (c) the direction of the magnetic force.</p>`,
      diagram: null,
      fields: [
        { label: "(a) Magnetic force", unit: "×10⁻¹⁶ N", answer: F_e16, tol: 0.025 },
        { label: "(b) Radius of curvature", unit: "km", answer: r_km, tol: 0.03 },
        { type: "mc", label: "(c) Force direction", options: ["Downward and westward", "Upward and eastward", "Due north", "Due south"], answer: 0 }
      ],
      hint: "The velocity is perpendicular to the northward field. Use F = qvB and r = mv/(qB). For direction use v × B.",
      formula: [R`F=qvB\sin90^\circ=qvB`, R`r=\frac{mv}{qB}`, R`\vec{F}=q\vec{v}\times\vec{B}`],
      steps: [
        R`<b>Speed:</b> \(v=${fmt(frac)}c=${fmt(frac)}\times3.00\times10^8=${fmt(vv, 4)}\ \text{m/s}\). The velocity lies in the vertical west–east plane, so it is perpendicular to the northward \(\vec{B}\): \(\sin\theta=1\).`,
        R`<b>(a) Force:</b> \(F=qvB=(1.602\times10^{-19})(${fmt(vv, 4)})(${fmt(B, 4)})=${fmt(F, 4)}\ \text{N}=${fmt(F_e16, 4)}\times10^{-16}\ \text{N}\).`,
        R`<b>(b) Radius:</b> \(r=\dfrac{mv}{qB}=\dfrac{(1.673\times10^{-27})(${fmt(vv, 4)})}{(1.602\times10^{-19})(${fmt(B, 4)})}=${fmt(r, 4)}\ \text{m}=${fmt(r_km, 4)}\ \text{km}\). (Relativistically, \(\gamma=${fmt(gamma, 4)}\), giving about ${fmt(r_rel, 4)} km.)`,
        R`<b>(c) Direction:</b> west × north = down; up × north = west. So \(\vec{v}\times\vec{B}\) points <b>downward and westward</b>.`
      ],
      answerSummary: `F = ${fmt(F_e16, 3)}×10⁻¹⁶ N; r = ${fmt(r_km, 3)} km; force is downward and westward.`
    };
  }
  T.push({
    id: "MP10", section: "Magnetism", title: "Proton at 12% of c in Earth's field",
    blurb: "Combine F = qvB, r = mv/qB and the cross-product direction.",
    formula: [R`F=qvB,\qquad r=\frac{mv}{qB}`],
    typical: () => makeMP10({ frac: 0.12, angle_deg: 20, B_uT: 50 }),
    generate: () => makeMP10({ frac: pick([0.08, 0.1, 0.12, 0.15, 0.18, 0.2]), angle_deg: randInt(10, 35), B_uT: rand(30, 60) })
  });

  /* ───────────────────────── MP11 ───────────────────────── */
  function makeMP11(v) {
    const { E0 } = v, B0 = E0 / C_LIGHT, B_uT = B0 * 1e6;
    return {
      prompt: `<p>A plane electromagnetic wave propagates in vacuum. The electric field has a peak amplitude of <b>E₀ = ${fmt(E0)} V/m</b>.</p><p>What is the peak value of the magnetic field B₀ (in µT)? (c = 3.00×10⁸ m/s.)</p>`,
      diagram: null,
      fields: [{ label: "Peak magnetic field B₀", unit: "µT", answer: B_uT, tol: 0.02 }],
      hint: "In vacuum E₀ = cB₀.",
      formula: [R`E_0=cB_0\quad\Rightarrow\quad B_0=\frac{E_0}{c}`],
      steps: [
        R`<b>Relation:</b> \(E_0=cB_0\), so \(B_0=\dfrac{E_0}{c}=\dfrac{${fmt(E0)}}{3.00\times10^8}=${fmt(B0, 4)}\ \text{T}\).`,
        R`<b>Convert:</b> \(B_0=${fmt(B0, 4)}\times10^6\ \mu\text{T}=${fmt(B_uT, 4)}\ \mu\text{T}\).`
      ],
      answerSummary: `${fmt(B_uT, 4)} µT.`
    };
  }
  T.push({
    id: "MP11", section: "Magnetism", title: "Peak B of a plane EM wave",
    blurb: "Use E₀ = cB₀.",
    formula: [R`B_0=\frac{E_0}{c}`],
    typical: () => makeMP11({ E0: 150 }),
    generate: () => makeMP11({ E0: pick([60, 90, 120, 150, 180, 210, 240, 300, 360, 420, 500, 600]) })
  });

  /* ───────────────────────── MP12 ───────────────────────── */
  function makeMP12(v) {
    const { E0 } = v, Esw = 2 * E0, Bsw_uT = (2 * E0 / C_LIGHT) * 1e6;
    return {
      prompt: `<p>Two plane electromagnetic waves of the same frequency and amplitude <b>E₀ = ${fmt(E0)} V/m</b> propagate in vacuum in the +x and −x directions. Take</p><p>E₁ = E₀ cos(kx − ωt) ŷ, &nbsp; E₂ = E₀ cos(kx + ωt) ŷ.</p><p>Their superposition is E_total = 2E₀ cos(kx)cos(ωt) ŷ (a standing wave). Find:<br>(a) the peak amplitude of the standing-wave electric field (V/m);<br>(b) the spacing between adjacent electric-field nodes, in units of λ;<br>(c) the distance of the nearest electric-field node from x = 0, in units of λ;<br>(d) the peak amplitude of the standing-wave magnetic field (µT).</p>`,
      diagram: null,
      fields: [
        { label: "(a) Peak E standing-wave amplitude", unit: "V/m", answer: Esw, tol: 0.02 },
        { label: "(b) Node spacing", unit: "λ", answer: 0.5, tol: 0.02 },
        { label: "(c) Nearest node to x = 0", unit: "λ", answer: 0.25, tol: 0.02 },
        { label: "(d) Peak B standing-wave amplitude", unit: "µT", answer: Bsw_uT, tol: 0.025 }
      ],
      hint: "Add the waves: E_total = 2E₀ cos(kx)cos(ωt). Nodes are where cos(kx) = 0.",
      formula: [R`E_{\text{total}}=2E_0\cos(kx)\cos(\omega t)`, R`B_{\text{total}}=\frac{2E_0}{c}\sin(kx)\sin(\omega t)`, R`x_{\text{node}}=\frac{(2n+1)\lambda}{4}`],
      steps: [
        R`<b>(a) Electric standing wave:</b> \(E_{\text{total}}=E_1+E_2=2E_0\cos(kx)\cos(\omega t)\), so the peak amplitude is \(2E_0=2(${fmt(E0)})=${fmt(Esw)}\ \text{V/m}\).`,
        R`<b>(b) Node spacing:</b> nodes occur where \(\cos(kx)=0\), so \(kx=(n+\tfrac12)\pi\) and \(x=\dfrac{(2n+1)\lambda}{4}\). Adjacent nodes are \(\dfrac{\lambda}{2}\) apart (<b>0.5λ</b>).`,
        R`<b>(c) Nearest node to x = 0:</b> \(n=0\) gives \(x=\dfrac{\lambda}{4}\) (<b>0.25λ</b>).`,
        R`<b>(d) Magnetic standing wave:</b> for the −x wave, B must flip sign so that E × B points in −x: \(B_{\text{total}}=\dfrac{2E_0}{c}\sin(kx)\sin(\omega t)\). Peak: \(\dfrac{2E_0}{c}=\dfrac{2(${fmt(E0)})}{3.00\times10^8}=${fmt(Bsw_uT, 3)}\times10^{-6}\ \text{T}=${fmt(Bsw_uT, 3)}\ \mu\text{T}\).`
      ],
      answerSummary: `2E₀ = ${fmt(Esw)} V/m; node spacing 0.5λ; nearest node 0.25λ; B peak ${fmt(Bsw_uT, 3)} µT.`
    };
  }
  T.push({
    id: "MP12", section: "Magnetism", title: "Standing EM wave",
    blurb: "Add the two waves, find nodes, and use amplitude ratio c.",
    formula: [R`E_{\text{total}}=2E_0\cos(kx)\cos(\omega t)`, R`x_{\text{node}}=\frac{(2n+1)\lambda}{4}`],
    typical: () => makeMP12({ E0: 100 }),
    generate: () => makeMP12({ E0: pick([50, 60, 80, 100, 120, 150, 180, 200, 240, 300]) })
  });

  /* ───────────────────────── MP13 ───────────────────────── */
  function makeMP13(v) {
    const { epsr, mur, f_GHz } = v, n = Math.sqrt(epsr * mur), speed = C_LIGHT / n, v1e8 = speed / 1e8, lam = speed / (f_GHz * 1e9), lam_cm = lam * 100;
    return {
      prompt: `<p>An electromagnetic wave travels through a dielectric medium with relative permittivity <b>ε<sub>r</sub> = ${fmt(epsr)}</b> and relative permeability <b>μ<sub>r</sub> = ${fmt(mur)}</b>.</p><p>(a) What is the speed of the wave in this medium (in 10⁸ m/s)?<br>(b) What is its wavelength (in cm) if the wave frequency is <b>${fmt(f_GHz)}×10⁹ Hz</b>?</p>`,
      diagram: null,
      fields: [
        { label: "(a) Wave speed", unit: "×10⁸ m/s", answer: v1e8, tol: 0.02 },
        { label: "(b) Wavelength", unit: "cm", answer: lam_cm, tol: 0.025 }
      ],
      hint: "v = c/√(ε_rμ_r), then λ = v/f.",
      formula: [R`v=\frac{c}{\sqrt{\varepsilon_r\mu_r}}=\frac{c}{n}`, R`\lambda=\frac{v}{f}`],
      steps: [
        R`<b>Refractive index:</b> \(n=\sqrt{\varepsilon_r\mu_r}=\sqrt{${fmt(epsr)}\times${fmt(mur)}}=${fmt(n, 4)}\).`,
        R`<b>(a) Speed:</b> \(v=\dfrac{c}{n}=\dfrac{3.00\times10^8}{${fmt(n, 4)}}=${fmt(speed, 4)}\ \text{m/s}=${fmt(v1e8, 4)}\times10^8\ \text{m/s}\).`,
        R`<b>(b) Wavelength:</b> \(\lambda=\dfrac{v}{f}=\dfrac{${fmt(speed, 4)}}{${fmt(f_GHz)}\times10^9}=${fmt(lam, 4)}\ \text{m}=${fmt(lam_cm, 4)}\ \text{cm}\).`
      ],
      answerSummary: `v = ${fmt(v1e8, 3)}×10⁸ m/s; λ = ${fmt(lam_cm, 3)} cm.`
    };
  }
  T.push({
    id: "MP13", section: "Magnetism", title: "EM wave in a dielectric",
    blurb: "Find speed with ε_r and μ_r, then wavelength with v = fλ.",
    formula: [R`v=\frac{c}{\sqrt{\varepsilon_r\mu_r}},\qquad \lambda=\frac{v}{f}`],
    typical: () => makeMP13({ epsr: 4, mur: 1, f_GHz: 2 }),
    generate: () => makeMP13({ epsr: pick([2.25, 3, 4, 6.25, 9]), mur: pick([1, 1.5, 2]), f_GHz: pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) })
  });

  /* ───────────────────────── MP14 ───────────────────────── */
  function makeMP14(v) {
    const { L_mH, I1, I2, dt_ms } = v, L = L_mH / 1000, dI = I2 - I1, dt = dt_ms / 1000, emf = L * dI / dt;
    return {
      prompt: `<p>The current in a <b>${fmt(L_mH)} mH</b> inductor changes from <b>${fmt(I1)} A</b> to <b>${fmt(I2)} A</b> in <b>${fmt(dt_ms)} ms</b>.</p><p>What is the magnitude of the induced (back) emf in the coil, and what is its direction relative to the original current?</p>`,
      diagram: null,
      fields: [
        { label: "Induced emf magnitude", unit: "V", answer: emf, tol: 0.02 },
        { type: "mc", label: "Direction of induced emf", options: ["Same direction as the original current (aids the increase)", "Opposite to the original current (opposes the increase)", "Perpendicular to the current", "Zero — no emf is induced"], answer: 1 }
      ],
      hint: "Use |ℰ| = L|ΔI|/Δt. The current is rising, so the back emf opposes the rise.",
      formula: [R`\mathcal{E}_L=-L\frac{\Delta I}{\Delta t}`, R`|\mathcal{E}|=L\frac{|\Delta I|}{\Delta t}`],
      steps: [
        R`<b>Convert units:</b> \(L=${fmt(L_mH)}\ \text{mH}=${fmt(L)}\ \text{H}\), \(\Delta I=${fmt(I2)}-${fmt(I1)}=${fmt(dI)}\ \text{A}\), \(\Delta t=${fmt(dt_ms)}\ \text{ms}=${fmt(dt)}\ \text{s}\).`,
        R`<b>Magnitude:</b> \(|\mathcal{E}|=L\dfrac{|\Delta I|}{\Delta t}=(${fmt(L)})\dfrac{${fmt(dI)}}{${fmt(dt)}}=${fmt(emf, 4)}\ \text{V}\).`,
        R`<b>Direction:</b> by Lenz's law, the induced back emf <b>opposes the increase</b> in current, so it acts opposite to the original current.`
      ],
      answerSummary: `${fmt(emf, 3)} V, opposite to the original current (back emf).`
    };
  }
  T.push({
    id: "MP14", section: "Magnetism", title: "Induced emf in an inductor",
    blurb: "Use ℰ = −L ΔI/Δt and Lenz's law.",
    formula: [R`|\mathcal{E}|=L\frac{|\Delta I|}{\Delta t}`],
    typical: () => makeMP14({ L_mH: 25, I1: 12, I2: 27, dt_ms: 125 }),
    generate: () => { const I1 = randInt(2, 20), dI = randInt(5, 20); return makeMP14({ L_mH: pick([10, 15, 20, 25, 30, 40, 50, 60, 75, 80]), I1, I2: I1 + dI, dt_ms: pick([50, 75, 100, 125, 150, 200, 250]) }); }
  });
})();
