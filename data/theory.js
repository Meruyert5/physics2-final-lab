/* Physics-II Final — 33 fixed theory topics.
   Bullets follow the official question parts in order.
   Each card: points (short one-line memory cues), details (full exam wording), formulas, hook (memory line), more (short background). */
window.THEORY = [
  /* ───────── ELECTRICITY ───────── */
  {
    id: "E1", section: "Electricity", num: 1,
    title: "Electrostatic properties of electric charges. The law of conservation of charge. Elementary charges.",
    points: [
      String.raw`<b>Electrostatic properties</b> — two signs (+ / −); like repel, unlike attract; charge is quantized in units of \(e\).`,
      String.raw`<b>Law of conservation of charge</b> — isolated system keeps its total charge; charge only moves between bodies.`,
      String.raw`<b>Elementary charge</b> — smallest free charge \(e=1.602\times10^{-19}\,\mathrm{C}\); electron \(-e\), proton \(+e\); any charge \(q=Ne\).`
    ],
    details: [
      String.raw`<b>Electrostatic properties</b> — charge has two kinds, positive and negative; like charges repel, unlike attract, and charge is quantized (comes in whole multiples of \(e\)).`,
      String.raw`<b>Law of conservation of charge</b> — the total charge of an isolated system stays constant; charge is only transferred from one body to another, never created or destroyed.`,
      String.raw`<b>Elementary charge</b> — the smallest free charge, \(e=1.602\times10^{-19}\,\mathrm{C}\); electron \(-e\), proton \(+e\), neutron \(0\), and any charge is \(q=Ne\).`
    ],
    formulas: ["q=Ne", "e=1.602\\times10^{-19}\\ \\mathrm{C}"],
    hook: "Charge is counted electrons — move them, never make them.",
    more: String.raw`Charge is not created — electrons simply move from one body to another, so the total charge stays constant. Since charge comes only in whole multiples of the elementary charge, any amount is \(q=Ne\) with \(N\) a whole number.`
  },
  {
    id: "E2", section: "Electricity", num: 2,
    title: "Coulomb’s law. Electric field properties. Electric field of a point charge.",
    points: [
      String.raw`<b>Coulomb’s law</b> — point charges: \(F=k\dfrac{|q_1q_2|}{r^2}\) along the joining line; like repel, unlike attract.`,
      String.raw`<b>Electric field properties</b> — \(\vec E=\vec F/q_0\), unit \(\mathrm{N/C}=\mathrm{V/m}\); vector; superposition; lines go from + to −.`,
      String.raw`<b>Electric field of a point charge</b> — \(E=k\dfrac{|q|}{r^2}\) radially out from \(+q\), in toward \(-q\); falls as \(1/r^2\).`
    ],
    details: [
      String.raw`<b>Coulomb’s law</b> — the force between two point charges is \(F=k\dfrac{|q_1q_2|}{r^2}\) along the line joining them; repulsive for like charges, attractive for unlike; \(k=\dfrac{1}{4\pi\varepsilon_0}=8.99\times10^9\,\mathrm{N\,m^2/C^2}\).`,
      String.raw`<b>Electric field properties</b> — \(\vec E=\vec F/q_0\) is the force per unit positive test charge, measured in \(\mathrm{N/C}=\mathrm{V/m}\); it is a vector, fields of several charges add by superposition, and field lines start on positive and end on negative charges.`,
      String.raw`<b>Electric field of a point charge</b> — \(E=k\dfrac{|q|}{r^2}\) (or \(\vec E=k\dfrac{q}{r^2}\hat r\)): radially outward for \(+q\), inward for \(-q\), falling as \(1/r^2\).`
    ],
    formulas: ["F=k\\frac{|q_1q_2|}{r^2}", "\\vec{E}=\\frac{\\vec{F}}{q_0}", "E=k\\frac{|q|}{r^2}"],
    hook: "E is the force a +1 C test charge would feel.",
    more: String.raw`The field separates the source charges from the test charge: it exists around a charge whether or not something is there to feel it. Superposition works because the equations are linear, so fields of several charges add as vectors.`
  },
  {
    id: "E3", section: "Electricity", num: 3,
    title: "Volume, surface, linear charge density of a uniformly charged object. Electric field of a uniformly charged ring.",
    points: [
      String.raw`<b>Charge densities</b> — uniform: volume \(\rho=Q/V\), surface \(\sigma=Q/A\), linear \(\lambda=Q/L\).`,
      String.raw`<b>Electric field of a uniformly charged ring</b> — on axis sideways cancel: \(E=\dfrac{kQz}{(z^2+R^2)^{3/2}}\); centre \(E=0\), far \(E\approx kQ/z^2\).`
    ],
    details: [
      String.raw`<b>Charge densities</b> — for a uniform distribution: volume \(\rho=Q/V\), surface \(\sigma=Q/A\), linear \(\lambda=Q/L\); a small element carries \(dq=\rho\,dV=\sigma\,dA=\lambda\,dl\).`,
      String.raw`<b>Electric field of a uniformly charged ring</b> — on the axis at distance \(z\) from the centre, sideways components cancel and only the axial parts add: \(E=\dfrac{kQz}{(z^2+R^2)^{3/2}}\), pointing along the axis away from a positive ring; at the centre \(z=0\) gives \(E=0\) by symmetry, and far away \(z\gg R\) gives \(E\approx kQ/z^2\), the field of a point charge.`
    ],
    formulas: ["\\rho=\\frac{Q}{V},\\quad \\sigma=\\frac{Q}{A},\\quad \\lambda=\\frac{Q}{L}", "E_{\\text{axis}}=\\frac{kQz}{(z^2+R^2)^{3/2}}", "E_{\\text{centre}}=0,\\quad E(z\\gg R)\\approx\\frac{kQ}{z^2}"],
    hook: "Ring: symmetry kills the sideways push; only the z-part is left.",
    more: String.raw`Density measures how tightly charge is packed on a line, an area or in a volume. For the ring, mirror parts on opposite sides cancel sideways and only the axial components add, which is why symmetry simplifies the field.`
  },
  {
    id: "E4", section: "Electricity", num: 4,
    title: "Gauss’s law. Electric flux.",
    points: [
      String.raw`<b>Gauss’s law</b> — flux through a closed surface: \(\oint \vec E\cdot d\vec A=\dfrac{q_{\text{enc}}}{\varepsilon_0}\); only enclosed charge counts.`,
      String.raw`<b>Electric flux</b> — \(\Phi_E=\int E\,dA\cos\theta=\vec E\cdot\vec A\); counts field through an area, unit \(\mathrm{N\,m^2/C}=\mathrm{V\,m}\).`
    ],
    details: [
      String.raw`<b>Gauss’s law</b> — the total electric flux through any closed surface equals the enclosed charge divided by \(\varepsilon_0\): \(\oint \vec E\cdot d\vec A=\dfrac{q_{\text{enc}}}{\varepsilon_0}\); charges outside the surface contribute zero net flux.`,
      String.raw`<b>Electric flux</b> — \(\Phi_E=\int E\,dA\cos\theta=\vec E\cdot\vec A\) for a uniform field through a flat area; it counts how much field passes through the surface, with unit \(\mathrm{N\,m^2/C}=\mathrm{V\,m}\), and sign from the angle between \(\vec E\) and the outward normal.`
    ],
    formulas: ["\\Phi_E=\\oint \\vec{E}\\cdot d\\vec{A}=\\frac{q_{\\text{enc}}}{\\varepsilon_0}", "\\varepsilon_0=8.854\\times10^{-12}\\ \\mathrm{C^2/(N\\,m^2)}"],
    hook: "Gauss counts what is inside the bag: only enclosed charge matters.",
    more: String.raw`Flux counts field lines crossing a surface; tilting the surface gives the \(\cos\theta\) factor, and an outward normal makes leaving field positive. Gauss's law is most useful when symmetry makes \(E\) constant over the surface and lets it pull out of the integral.`
  },
  {
    id: "E5", section: "Electricity", num: 5,
    title: "Electric potential energy, electric potential, electric potential properties. The work of an electric field when a charge is passing difference of potentials. Relations among units.",
    points: [
      String.raw`<b>Electric potential energy and potential</b> — \(U=\dfrac{kq_1q_2}{r}\); scalar \(V=\dfrac{U}{q}=\dfrac{kQ}{r}\), unit \(1\,\mathrm{V}=1\,\mathrm{J/C}\).`,
      String.raw`<b>Work of the electric field</b> — \(W_{\text{field}}=q(V_A-V_B)=-q\Delta V\); positive charge moves from high to low potential.`,
      String.raw`<b>Relations among units</b> — \(1\,\mathrm{V}=1\,\mathrm{J/C}\), \(1\,\mathrm{J}=1\,\mathrm{C\,V}\), \(1\,\mathrm{V/m}=1\,\mathrm{N/C}\), \(1\,\mathrm{eV}=1.6\times10^{-19}\,\mathrm{J}\).`
    ],
    details: [
      String.raw`<b>Electric potential energy and potential</b> — \(U=\dfrac{kq_1q_2}{r}\) for two point charges (zero at infinity); electric potential \(V=\dfrac{U}{q}=\dfrac{kQ}{r}\) is a scalar, measured in volts: \(1\,\mathrm{V}=1\,\mathrm{J/C}\); the potential is the same on an equipotential surface, which is perpendicular to \(\vec E\).`,
      String.raw`<b>Work of the electric field</b> — when a charge \(q\) moves from A to B, \(W_{\text{field}}=q(V_A-V_B)=-q\Delta V\), so \(V_B-V_A=-\int_A^B E\,ds\); a positive charge naturally moves from high potential to low potential.`,
      String.raw`<b>Relations among units</b> — \(1\,\mathrm{V}=1\,\mathrm{J/C}\), \(1\,\mathrm{J}=1\,\mathrm{C\,V}\), \(1\,\mathrm{V/m}=1\,\mathrm{N/C}\), and \(1\,\mathrm{eV}=1.6\times10^{-19}\,\mathrm{J}\).`
    ],
    formulas: ["U=\\frac{kq_1q_2}{r}", "V=\\frac{kQ}{r}", "W_{\\text{field}}=q(V_A-V_B)", "1\\ \\mathrm{V}=1\\ \\mathrm{J/C}"],
    hook: "Positive charge falls from high V to low V; the field does the work.",
    more: String.raw`Potential energy belongs to a pair of charges, while potential belongs to a point in space created by the source charges. Because the electrostatic field is conservative, work depends only on the endpoints: \(\oint E\cdot dl=0\).`
  },
  {
    id: "E6", section: "Electricity", num: 6,
    title: "Conductors and insulators. Capacitance. Parallel-plate capacitor. Capacitance of a parallel-plate capacitor.",
    points: [
      String.raw`<b>Conductors and insulators</b> — conductor: \(E=0\) inside, charge on surface, one potential; insulator: no free carriers, only polarization.`,
      String.raw`<b>Capacitance</b> — \(C=Q/V\); unit \(1\,\mathrm{F}=1\,\mathrm{C/V}\); depends on geometry, not on \(Q\) or \(V\).`,
      String.raw`<b>Parallel-plate capacitor</b> — field \(E=V/d\); \(C=\dfrac{\varepsilon_0A}{d}\), with dielectric \(C=\kappa\dfrac{\varepsilon_0A}{d}\).`
    ],
    details: [
      String.raw`<b>Conductors and insulators</b> — in a conductor at equilibrium \(E=0\) inside, excess charge sits on the surface and the whole body is at one potential; an insulator has no free carriers, so charge stays where it is placed and only shifts slightly (polarization).`,
      String.raw`<b>Capacitance</b> — \(C=Q/V\) for a capacitor carrying charges \(+Q\) and \(-Q\); the unit is the farad, \(1\,\mathrm{F}=1\,\mathrm{C/V}\); \(C\) depends on geometry, not on \(Q\) or \(V\).`,
      String.raw`<b>Parallel-plate capacitor</b> — two plates of area \(A\) separated by \(d\) have a uniform field \(E=V/d\) (ignoring edges) and capacitance \(C=\dfrac{\varepsilon_0A}{d}\); with a dielectric \(C=\kappa\dfrac{\varepsilon_0A}{d}\).`
    ],
    formulas: ["C=\\frac{Q}{V}", "E=\\frac{V}{d}", "C=\\frac{\\varepsilon_0A}{d}", "C=\\kappa\\frac{\\varepsilon_0A}{d}"],
    hook: "Capacitance is the shape of the bucket, not how much water you pour in.",
    more: String.raw`In equilibrium a conductor has no field inside, so free charges move to the surface and the whole conductor is an equipotential. A capacitor stores energy by separating charge; large capacitance means more charge at the same voltage, which is why real capacitors use large area and small spacing.`
  },
  {
    id: "E7", section: "Electricity", num: 7,
    title: "Parallel combination of capacitors. Series combination of capacitors. Complex combination of capacitors.",
    points: [
      String.raw`<b>Parallel combination</b> — same voltage \(V\), charges add: \(C_{\text{parallel}}=C_1+C_2+\cdots\).`,
      String.raw`<b>Series combination</b> — same charge \(Q\), voltages add: \(\dfrac{1}{C_{\text{series}}}=\dfrac{1}{C_1}+\dfrac{1}{C_2}+\cdots\).`,
      String.raw`<b>Complex combination</b> — collapse inner blocks to one \(C\), then work back with \(Q=CV\).`
    ],
    details: [
      String.raw`<b>Parallel combination</b> — capacitors share the same voltage \(V\) and their charges add: \(C_{\text{parallel}}=C_1+C_2+\cdots\), larger than the largest capacitor.`,
      String.raw`<b>Series combination</b> — capacitors carry the same charge \(Q\) and their voltages add: \(\dfrac{1}{C_{\text{series}}}=\dfrac{1}{C_1}+\dfrac{1}{C_2}+\cdots\), smaller than the smallest; for two, \(C=\dfrac{C_1C_2}{C_1+C_2}\).`,
      String.raw`<b>Complex combination</b> — reduce the network inside-out: combine parallel and series blocks one at a time until one equivalent capacitance is left, then use \(Q=CV\) and work back to find charges, voltages and energies.`
    ],
    formulas: ["C_{\\text{parallel}}=C_1+C_2+\\cdots", "\\frac{1}{C_{\\text{series}}}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots", "Q=CV"],
    hook: "Capacitors are opposite to resistors: parallel adds, series uses reciprocals.",
    more: String.raw`In parallel, capacitors share the same voltage and their charges add, so capacitances add directly. In series, each carries the same charge and the voltages split in inverse proportion to \(C\). In a mixed network, simplify inner blocks step by step, then work back to find each voltage and charge.`
  },
  {
    id: "E8", section: "Electricity", num: 8,
    title: "Energy stored in a charged capacitor. Three formulas for energy in a capacitor.",
    points: [
      String.raw`<b>Energy stored in a charged capacitor</b> — charging from 0 to \(Q\) gives \(U=\dfrac{Q^2}{2C}\), stored in its electric field.`,
      String.raw`<b>Three formulas for energy</b> — \(U=\dfrac{Q^2}{2C}=\dfrac12CV^2=\dfrac12QV\); field density \(u_E=\dfrac12\varepsilon_0E^2\).`
    ],
    details: [
      String.raw`<b>Energy stored in a charged capacitor</b> — the battery does work pushing charge through the growing voltage; charging from \(0\) to \(Q\) gives \(U=\displaystyle\int_0^Q \frac{q}{C}\,dq=\frac{Q^2}{2C}\), so a charged capacitor stores energy in its electric field.`,
      String.raw`<b>Three formulas for energy</b> — using \(Q=CV\), the same energy is \(U=\dfrac{Q^2}{2C}=\dfrac12CV^2=\dfrac12QV\); the energy density of the electric field is \(u_E=\dfrac12\varepsilon_0E^2\).`
    ],
    formulas: ["U=\\frac{Q^2}{2C}=\\frac12CV^2=\\frac12QV", "u_E=\\frac12\\varepsilon_0E^2"],
    hook: "One energy, three outfits: Q²/2C, ½CV², ½QV.",
    more: String.raw`During charging the voltage rises from zero to \(V\), so the average voltage is \(V/2\) and the stored energy is \(U=\frac12QV\). The three formulas are equivalent — pick the one whose two quantities you know, and remember energy grows as the square of voltage.`
  },
  {
    id: "E9", section: "Electricity", num: 9,
    title: "Dielectrics. Dielectric strength. Properties of dielectrics: polarization, polar and nonpolar types of dielectrics.",
    points: [
      String.raw`<b>Dielectrics</b> — polarize and weaken the field: \(E=\dfrac{E_0}{\kappa}\), raising capacitance \(C=\kappa C_0\), with \(\kappa=\varepsilon_r=\varepsilon/\varepsilon_0>1\).`,
      String.raw`<b>Dielectric strength</b> — max field before breakdown, in V/m (air about \(3\times10^6\,\mathrm{V/m}\)).`,
      String.raw`<b>Polarization of polar and nonpolar dielectrics</b> — polar: dipoles rotate; nonpolar: induced dipoles; both create an opposing field.`
    ],
    details: [
      String.raw`<b>Dielectrics</b> — insulating materials placed between capacitor plates; they polarize and weaken the field inside to \(E=\dfrac{E_0}{\kappa}\), raising the capacitance to \(C=\kappa C_0\), where \(\kappa=\varepsilon_r=\varepsilon/\varepsilon_0>1\).`,
      String.raw`<b>Dielectric strength</b> — the maximum electric field a dielectric can withstand before it breaks down and conducts; measured in V/m (air is about \(3\times10^6\,\mathrm{V/m}\)).`,
      String.raw`<b>Polarization of polar and nonpolar dielectrics</b> — in polar dielectrics (e.g. water) molecules have permanent dipoles that align with the field and may rotate; in nonpolar dielectrics the field stretches molecules and induces dipoles; in both cases the aligned dipoles create an opposing internal field.`
    ],
    formulas: ["E=\\frac{E_0}{\\kappa}", "C=\\kappa C_0", "\\kappa=\\varepsilon_r=\\frac{\\varepsilon}{\\varepsilon_0}"],
    hook: "Dielectrics do not conduct — they lean, and that weakens E inside.",
    more: String.raw`In a dielectric, bound charges shift slightly and create a surface charge whose field opposes the external one, so the total field inside is reduced by \(\kappa\) and capacitance rises. Exceeding the dielectric strength causes breakdown, which is why capacitors have a maximum voltage rating.`
  },
  {
    id: "E10", section: "Electricity", num: 10,
    title: "Capacitor with dielectric. Usage of dielectrics in capacitors.",
    points: [
      String.raw`<b>Capacitor with a dielectric</b> — always \(C=\kappa C_0\); \(Q\) fixed: \(V=\dfrac{V_0}{\kappa}\); \(V\) fixed: \(Q=\kappa Q_0\).`,
      String.raw`<b>Usage of dielectrics in capacitors</b> — raise capacitance, increase breakdown voltage, keep plates apart, store more energy.`
    ],
    details: [
      String.raw`<b>Capacitor with a dielectric</b> — with the battery disconnected, charge \(Q\) is fixed: \(V=\dfrac{V_0}{\kappa}\) falls; with the battery connected, voltage \(V\) is fixed: \(Q=\kappa Q_0\) rises; in both cases \(C=\kappa C_0\).`,
      String.raw`<b>Usage of dielectrics in capacitors</b> — they raise capacitance in a smaller size, increase the maximum voltage before breakdown, keep the plates from touching, and allow more energy to be stored.`
    ],
    formulas: ["C=\\kappa\\varepsilon_0\\frac{A}{d}", "Q\\ \\text{fixed}:\\ V=\\frac{Q}{C}", "V\\ \\text{fixed}:\\ Q=CV"],
    hook: "Disconnected: charge trapped, so V drops. Connected: voltage held, so Q rises.",
    more: String.raw`With the battery disconnected the charge is fixed, so inserting a dielectric lowers the field and voltage and the energy \(U=Q^2/(2C)\) drops. With the battery connected the voltage stays fixed, the battery adds charge, and \(U=\frac12CV^2\) rises.`
  },
  {
    id: "E11", section: "Electricity", num: 11,
    title: "Electric current. Direction of electric current. Ohm’s law. Electromotive force.",
    points: [
      String.raw`<b>Electric current</b> — rate of charge flow \(I=\dfrac{\Delta q}{\Delta t}\); unit \(1\,\mathrm{A}=1\,\mathrm{C/s}\).`,
      String.raw`<b>Direction of electric current</b> — conventional current: from \(+\) to −; in metals electrons drift opposite.`,
      String.raw`<b>Ohm’s law</b> — at constant temperature \(V=IR\); resistance unit \(1\,\Omega=1\,\mathrm{V/A}\).`,
      String.raw`<b>Electromotive force</b> — \(\mathcal E=\dfrac{W}{q}\), work per unit charge; real battery: \(V=\mathcal E-Ir\).`
    ],
    details: [
      String.raw`<b>Electric current</b> — the rate of charge flow, \(I=\dfrac{\Delta q}{\Delta t}\), measured in amperes: \(1\,\mathrm{A}=1\,\mathrm{C/s}\).`,
      String.raw`<b>Direction of electric current</b> — conventional current points in the direction positive charge would move, from \(+\) to \(-\); in metal wires the real carriers are electrons and they drift opposite to the conventional current.`,
      String.raw`<b>Ohm’s law</b> — at constant temperature \(V=IR\), or \(R=\dfrac{V}{I}\); resistance is measured in ohms, \(1\,\Omega=1\,\mathrm{V/A}\).`,
      String.raw`<b>Electromotive force</b> — \(\mathcal E=\dfrac{W}{q}\) is the work the source does per coulomb of charge (energy supplied per unit charge), measured in volts; for a real battery the terminal voltage is \(V=\mathcal E-Ir\).`
    ],
    formulas: ["I=\\frac{\\Delta q}{\\Delta t}", "V=IR", "\\mathcal{E}=\\frac{W}{q}", "V_{\\text{terminal}}=\\mathcal{E}-Ir"],
    hook: "Current is charge per second; emf is joules per coulomb supplied.",
    more: String.raw`Electrons drift slowly, but the electric field that pushes them spreads through the wire at nearly the speed of light, so a lamp lights at once. Ohm's law \(V=IR\) holds only for metallic resistors at constant temperature, and emf \(\mathcal E=W/q\) is energy per unit charge, not a force.`
  },
  {
    id: "E12", section: "Electricity", num: 12,
    title: "Battery, internal resistance. Direct and alternating current.",
    points: [
      String.raw`<b>Battery and internal resistance</b> — emf \(\mathcal E\) in series with \(r\): \(V=\mathcal E-Ir\), \(I=\dfrac{\mathcal E}{R+r}\).`,
      String.raw`<b>Direct and alternating current</b> — DC: one direction; AC: sinusoidal, \(i=I_0\sin\omega t\); rms: \(V_{\text{rms}}=\dfrac{V_0}{\sqrt2}\), \(I_{\text{rms}}=\dfrac{I_0}{\sqrt2}\).`
    ],
    details: [
      String.raw`<b>Battery and internal resistance</b> — a real battery is an emf \(\mathcal E\) in series with a small internal resistance \(r\): terminal voltage \(V=\mathcal E-Ir\), current in a circuit with load \(R\) is \(I=\dfrac{\mathcal E}{R+r}\), and source power splits as \(\mathcal EI=I^2R+I^2r\).`,
      String.raw`<b>Direct and alternating current</b> — DC keeps one direction with constant value; AC changes direction periodically, usually sinusoidally, \(i=I_0\sin\omega t\); its effective (rms) values are \(V_{\text{rms}}=\dfrac{V_0}{\sqrt2}\) and \(I_{\text{rms}}=\dfrac{I_0}{\sqrt2}\).`
    ],
    formulas: ["V=\\mathcal{E}-Ir", "I=\\frac{\\mathcal{E}}{R+r}", "V_{\\text{rms}}=\\frac{V_0}{\\sqrt2}"],
    hook: "Internal resistance is a tax on every volt: V = ℰ − Ir.",
    more: String.raw`A real battery has internal resistance \(r\) in series with its emf \(\mathcal E\), so its terminal voltage is \(V=\mathcal E-Ir\) and drops as current grows. For AC, rms values give the same average power as steady DC: \(P=I_{\text{rms}}^2R=V_{\text{rms}}I_{\text{rms}}\).`
  },
  {
    id: "E13", section: "Electricity", num: 13,
    title: "Definition of the resistor. Parallel combination of resistors. Series combination of resistors. Complex combination of resistors.",
    points: [
      String.raw`<b>Definition of the resistor</b> — \(R=V/I\), unit \(\Omega=\mathrm{V/A}\); power \(P=IV=I^2R=\dfrac{V^2}{R}\).`,
      String.raw`<b>Parallel combination</b> — same voltage, currents add: \(\dfrac{1}{R_{\text{parallel}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}+\cdots\) (smaller than smallest).`,
      String.raw`<b>Series combination</b> — same current, voltages add: \(R_{\text{series}}=R_1+R_2+\cdots\) (larger than largest).`,
      String.raw`<b>Complex combination</b> — collapse inner blocks step by step to one \(R_{\text{eq}}\), then work back with Ohm's law.`
    ],
    details: [
      String.raw`<b>Definition of the resistor</b> — a component that obeys \(R=V/I\), measured in ohms (\(\Omega=\mathrm{V/A}\)); its power is \(P=IV=I^2R=\dfrac{V^2}{R}\).`,
      String.raw`<b>Parallel combination</b> — resistors share the same voltage and their currents add: \(\dfrac{1}{R_{\text{parallel}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}+\cdots\), so the equivalent resistance is smaller than the smallest branch and current divides inversely with resistance.`,
      String.raw`<b>Series combination</b> — resistors carry the same current and their voltages add: \(R_{\text{series}}=R_1+R_2+\cdots\), so the equivalent resistance is larger than the largest and voltage divides in proportion to resistance.`,
      String.raw`<b>Complex combination</b> — reduce inner parallel and series blocks step by step, redrawing the circuit, until one equivalent resistance is left; then work back with Ohm's law to find each current and voltage.`
    ],
    formulas: ["R_{\\text{series}}=R_1+R_2+\\cdots", "\\frac{1}{R_{\\text{parallel}}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\cdots", "P=IV=I^2R=\\frac{V^2}{R}"],
    hook: "Resistors are the mirror image of capacitors: series adds, parallel uses reciprocals.",
    more: String.raw`Combinations mirror the rules for capacitors: series adds resistances, parallel adds reciprocals. In a series chain the same current flows, so the largest resistance dissipates the most power (\(P=I^2R\)); in parallel the same voltage is across each branch, so the smallest resistance carries the most current.`
  },
  {
    id: "E14", section: "Electricity", num: 14,
    title: "Kirchhoff’s rules: loop rule, junction rule. Types of conductivity: conductors, semiconductors, insulators. Drift speed of electrons.",
    points: [
      String.raw`<b>Loop rule</b> — around any closed loop \(\sum\Delta V=0\): conservation of energy.`,
      String.raw`<b>Junction rule</b> — at a node \(\sum I_{\text{in}}=\sum I_{\text{out}}\): conservation of charge.`,
      String.raw`<b>Types of conductivity</b> — conductors: free electrons; semiconductors: small gap (doping, heat, light); insulators: large gap.`,
      String.raw`<b>Drift speed of electrons</b> — \(v_d=\dfrac{I}{nAe}\), very slow (\(\sim10^{-4}\,\mathrm{m/s}\)); the field signal travels near light speed.`
    ],
    details: [
      String.raw`<b>Loop rule</b> — around any closed loop the sum of potential changes is zero, \(\sum\Delta V=0\), which is conservation of energy: gains across sources equal drops across resistors.`,
      String.raw`<b>Junction rule</b> — at any junction the total current in equals the total current out, \(\sum I_{\text{in}}=\sum I_{\text{out}}\), which is conservation of charge.`,
      String.raw`<b>Types of conductivity</b> — conductors have many free electrons; semiconductors have a small energy gap and conduct more when doped, heated or illuminated; insulators have a large gap and almost no free carriers.`,
      String.raw`<b>Drift speed of electrons</b> — \(v_d=\dfrac{I}{nAe}\) is the slow average drift of carriers in a wire (usually \(\sim10^{-4}\,\mathrm{m/s}\)); the signal travels much faster because the electric field propagates near the speed of light.`
    ],
    formulas: ["\\sum I_{\\text{in}}=\\sum I_{\\text{out}}", "\\sum\\Delta V=0", "v_d=\\frac{I}{nAe}"],
    hook: "Charge in at a junction; energy around a loop. Electrons crawl, signals sprint.",
    more: String.raw`Kirchhoff's rules handle circuits that series-parallel reduction cannot simplify. The junction rule is conservation of charge and the loop rule is conservation of energy; choose current directions, write the equations and solve. A negative current simply means the real direction is opposite.`
  },
  {
    id: "E15", section: "Electricity", num: 15,
    title: "Current in metals. Resistivity, resistance, conductivity. Ohm’s law in differential form. Dependence of resistance on temperature. Units.",
    points: [
      String.raw`<b>Current in metals</b> — free electrons drift opposite \(\vec E\): \(I=nAev_d\); collisions with the lattice give resistance and heat.`,
      String.raw`<b>Resistivity, resistance, conductivity</b> — \(R=\rho\dfrac{L}{A}\); \(\rho\) is material, \(R\) is object; \(\sigma=\dfrac{1}{\rho}\).`,
      String.raw`<b>Ohm’s law in differential form</b> — locally \(\vec J=\sigma\vec E\), with current density \(J=I/A\).`,
      String.raw`<b>Dependence of resistance on temperature</b> — metals: \(R=R_0[1+\alpha(T-T_0)]\), \(\alpha>0\) (rises); semiconductors: falls (more carriers).`,
      String.raw`<b>Units</b> — C, A, V/m, V·m, \(F=C/V\), \(\Omega=V/A\), resistivity \(\Omega\,\mathrm{m}\).`
    ],
    details: [
      String.raw`<b>Current in metals</b> — free electrons drift opposite to \(\vec E\), giving \(I=nAev_d\); collisions with the vibrating lattice cause resistance and heat.`,
      String.raw`<b>Resistivity, resistance, conductivity</b> — \(R=\rho\dfrac{L}{A}\); resistivity \(\rho\) (in \(\Omega\,\mathrm{m}\)) is a material property, resistance \(R\) (in \(\Omega\)) is a property of the object, and conductivity is \(\sigma=\dfrac{1}{\rho}\).`,
      String.raw`<b>Ohm’s law in differential form</b> — at each point \(\vec J=\sigma\vec E\), where current density \(J=I/A\); it is Ohm's law applied locally inside a conductor.`,
      String.raw`<b>Dependence of resistance on temperature</b> — for metals \(R=R_0[1+\alpha(T-T_0)]\) with \(\alpha>0\), so resistance rises with temperature; for semiconductors resistance falls with temperature because more carriers are freed.`,
      String.raw`<b>Units</b> — charge C; electric field V/m = N/C; electric flux V·m = N·m²/C; current A; capacitance F = C/V; resistance \(\Omega\) = V/A; resistivity \(\Omega\,\mathrm{m}\).`
    ],
    formulas: ["R=\\rho\\frac{L}{A}", "J=\\sigma E", "\\sigma=\\frac{1}{\\rho}", "R=R_0[1+\\alpha(T-T_0)]"],
    hook: "ρ is the material, R is the object. J = σE is Ohm's law at a point.",
    more: String.raw`Resistivity \(\rho\) is a property of the material, while resistance \(R=\rho L/A\) depends on the shape of the piece. In the Drude picture electrons briefly accelerate in \(\vec E\) and scatter off vibrating ions; a hotter metal scatters more, so \(\rho\) rises, while a semiconductor's rising carrier density makes its resistance fall.`
  },

  /* ───────── MAGNETISM ───────── */
  {
    id: "M1", section: "Magnetism", num: 1,
    title: "Magnetic force of a magnetic field on a current. Magnetic force of a magnetic field on an arbitrary shaped wire with current. Curved wire in a uniform magnetic field.",
    points: [
      String.raw`<b>Force on a current</b> — \(d\vec F=I\,d\vec l\times\vec B\); straight wire \(F=BIL\sin\theta\), right-hand rule, max at \(90^\circ\), zero when parallel.`,
      String.raw`<b>Arbitrary shaped and curved wire in a uniform field</b> — \(\vec F=I\vec L\times\vec B\), with \(\vec L\) start→end; shape doesn't matter; closed loop: \(\vec L=0\).`
    ],
    details: [
      String.raw`<b>Force on a current</b> — \(d\vec F=I\,d\vec l\times\vec B\); for a straight wire of length \(L\), \(F=BIL\sin\theta\), where \(\theta\) is the angle between the current and \(\vec B\), direction from the right-hand rule \(I\vec L\times\vec B\); zero when parallel, maximum when perpendicular.`,
      String.raw`<b>Arbitrary shaped and curved wire in a uniform field</b> — the force is \(\vec F=I\vec L\times\vec B\), where \(\vec L\) points straight from the start to the end of the wire; the shape in between does not matter, and a closed loop has \(\vec L=0\), so its net force is zero.`
    ],
    formulas: ["d\\vec{F}=I\\,d\\vec{l}\\times\\vec{B}", "F=BIL\\sin\\theta", "\\vec{F}=I\\vec{L}\\times\\vec{B}"],
    hook: "In a uniform field a wiggly wire only remembers where it started and ended.",
    more: String.raw`For a uniform field, the integral \(\int I\,d\vec l\times\vec B\) depends only on the straight vector \(\vec L\) from the start to the end of the wire. That is why a bent wire behaves like its chord and why a closed loop feels no net force, though it can feel a torque.`
  },
  {
    id: "M2", section: "Magnetism", num: 2,
    title: "Direction and magnitude of the force acting on a straight wire with current in a uniform magnetic field. Loop wire in a uniform magnetic field. Current loop torque in a uniform magnetic field.",
    points: [
      String.raw`<b>Straight wire in a uniform field</b> — \(F=BIL\sin\theta\), direction \(I\vec L\times\vec B\); max at \(90^\circ\), zero when parallel.`,
      String.raw`<b>Loop wire in a uniform field</b> — opposite sides cancel: net force zero; the pair of forces can rotate it.`,
      String.raw`<b>Torque on a current loop</b> — \(\tau=NIAB\sin\theta=\mu B\sin\theta\), vector \(\vec\tau=\vec\mu\times\vec B\).`
    ],
    details: [
      String.raw`<b>Straight wire in a uniform field</b> — \(F=BIL\sin\theta\), direction by the right-hand rule \(I\vec L\times\vec B\); force is maximum at \(90^\circ\) and zero when the wire is parallel to \(\vec B\).`,
      String.raw`<b>Loop wire in a uniform field</b> — opposite sides feel equal and opposite forces, so the net force on a closed loop is zero, but the forces may make it rotate.`,
      String.raw`<b>Torque on a current loop</b> — \(\tau=NIAB\sin\theta=\mu B\sin\theta\), vector form \(\vec\tau=\vec\mu\times\vec B\); \(\theta\) is the angle between the loop normal (the magnetic moment \(\vec\mu\)) and \(\vec B\), \(N\) is the number of turns and \(A\) the loop area.`
    ],
    formulas: ["F=BIL\\sin\\theta", "\\mu=NIA", "\\tau=NIAB\\sin\\theta=\\mu B\\sin\\theta", "\\vec{\\tau}=\\vec{\\mu}\\times\\vec{B}"],
    hook: "Wire: I L × B. Loop: forces cancel, torques add.",
    more: String.raw`A current loop in a uniform field acts like a tiny magnet with magnetic moment \(\mu=NIA\). When the loop plane is parallel to \(\vec B\), opposite-side forces form a couple and the torque is maximum; when its normal is parallel to \(\vec B\), the forces cancel out and the torque is zero.`
  },
  {
    id: "M3", section: "Magnetism", num: 3,
    title: "Magnetic moment. Direction of magnetic moment of current loop. Potential Energy of a Magnetic Moment.",
    points: [
      String.raw`<b>Magnetic moment</b> — current loop: \(\mu=NIA\), unit \(\mathrm{A\,m^2}\); vector, acts like a tiny bar magnet.`,
      String.raw`<b>Direction of the magnetic moment</b> — perpendicular to the loop, right-hand rule: fingers along current, thumb along \(\vec\mu\).`,
      String.raw`<b>Potential energy of a magnetic moment</b> — \(U=-\vec\mu\cdot\vec B=-\mu B\cos\theta\); minimum when aligned, maximum when opposite.`
    ],
    details: [
      String.raw`<b>Magnetic moment</b> — a current loop of \(N\) turns, area \(A\) and current \(I\) has \(\mu=NIA\), a vector with unit \(\mathrm{A\,m^2}\); it produces the same torque as a tiny bar magnet.`,
      String.raw`<b>Direction of the magnetic moment</b> — perpendicular to the plane of the loop, given by the right-hand rule: curl the fingers in the direction of the current and the thumb points along \(\vec\mu\).`,
      String.raw`<b>Potential energy of a magnetic moment</b> — \(U=-\vec\mu\cdot\vec B=-\mu B\cos\theta\); it is lowest, \(-\mu B\), when \(\vec\mu\) is parallel to \(\vec B\) (stable), zero when perpendicular, and highest, \(+\mu B\), when antiparallel (unstable).`
    ],
    formulas: ["\\mu=NIA", "\\vec{\\tau}=\\vec{\\mu}\\times\\vec{B}", "U=-\\mu B\\cos\\theta"],
    hook: "Aligned is stable: U = −μB is lowest when μ hugs B.",
    more: String.raw`The energy \(U=-\mu B\cos\theta\) is minimum when \(\vec\mu\) is aligned with \(\vec B\), so a magnetic moment tends to turn toward the field. The torque \(\vec\tau=\vec\mu\times\vec B\) drives it toward that stable alignment, just like a spring twisting back.`
  },
  {
    id: "M4", section: "Magnetism", num: 4,
    title: "Motion of a charged particle in a uniform magnetic field. Lorentz force.",
    points: [
      String.raw`<b>Motion in a uniform magnetic field</b> — \(\vec v\perp\vec B\): circle, \(r=\dfrac{mv}{|q|B}\), \(T=\dfrac{2\pi m}{|q|B}\), independent of speed; with a parallel component: helix.`,
      String.raw`<b>Lorentz force</b> — \(\vec F=q(\vec E+\vec v\times\vec B)\); magnetic part changes direction, not speed; crossed fields \(E=vB\) pass undeflected.`
    ],
    details: [
      String.raw`<b>Motion in a uniform magnetic field</b> — if \(\vec v\perp\vec B\), the magnetic force is always perpendicular to \(\vec v\) and supplies centripetal force \(qvB=mv^2/r\), so the particle moves in a circle of radius \(r=\dfrac{mv}{|q|B}\) with period \(T=\dfrac{2\pi m}{|q|B}\), independent of speed; a velocity component along \(\vec B\) makes the path a helix.`,
      String.raw`<b>Lorentz force</b> — \(\vec F=q(\vec E+\vec v\times\vec B)\); the magnetic part \(F_B=|q|vB\sin\theta\) is perpendicular to both \(\vec v\) and \(\vec B\), so it does no work and changes direction, not speed, while the electric part \(q\vec E\) can change speed; in crossed fields a particle passes undeflected when \(qE=qvB\), i.e. \(E=vB\) (velocity selector).`
    ],
    formulas: ["\\vec F=q(\\vec E+\\vec v\\times\\vec B)", "r=\\frac{mv}{|q|B}", "T=\\frac{2\\pi m}{|q|B}", "E=vB"],
    hook: "Magnetic force turns, never speeds up. Period does not depend on speed.",
    more: String.raw`The magnetic force is always perpendicular to the velocity, so it does no work and only changes direction; the electric part changes speed. For perpendicular \(\vec v\) and \(\vec B\), the orbit radius is \(r=\dfrac{mv}{|q|B}\) and the period does not depend on speed.`
  },
  {
    id: "M5", section: "Magnetism", num: 5,
    title: "The Hall effect, Hall voltage, Hall constant. Usage of the Hall effect for magnetic field measuring. Usage of the Hall effect for determination of free charge carriers.",
    points: [
      String.raw`<b>Hall effect and Hall voltage</b> — magnetic force pushes carriers sideways until \(qE_H=qv_dB\); \(V_H=\dfrac{IB}{nqt}\).`,
      String.raw`<b>Hall constant</b> — \(R_H=\dfrac{1}{nq}\); sign gives carrier sign, size gives density \(n\).`,
      String.raw`<b>Using the Hall effect</b> — \(V_H\propto B\) measures magnetic field; \(n=\dfrac{IB}{q\,t\,V_H}\) gives carrier density.`
    ],
    details: [
      String.raw`<b>Hall effect and Hall voltage</b> — a current-carrying strip in a transverse magnetic field develops a sideways voltage because the magnetic force pushes carriers to one side until the electric force balances it, \(qE_H=qv_dB\), giving \(V_H=\dfrac{IB}{nqt}\) for thickness \(t\).`,
      String.raw`<b>Hall constant</b> — \(R_H=\dfrac{1}{nq}\), where \(n\) is the carrier density and \(q\) the carrier charge; its sign tells whether carriers are negative electrons or positive holes, and its size gives \(n\).`,
      String.raw`<b>Using the Hall effect</b> — measuring B: a Hall probe reads the Hall voltage, which is proportional to \(B\) (\(V_H\propto B\)), so it can be calibrated as a magnetometer; determining free charge carriers: \(n=\dfrac{IB}{q\,t\,V_H}\) gives the carrier density and the sign of \(R_H\) gives their sign.`
    ],
    formulas: ["qE_H=qv_dB", "V_H=\\frac{IB}{nqt}", "R_H=\\frac{1}{nq}"],
    hook: "Hall voltage tells you how many carriers there are and their sign.",
    more: String.raw`In a magnetic field moving charges are pushed sideways until their own electric field balances the magnetic force. The sign of the Hall voltage shows the sign of the carriers, and its size gives their concentration: \(n=\dfrac{IB}{q\,t\,V_H}\).`
  },
  {
    id: "M6", section: "Magnetism", num: 6,
    title: "The Biot-Savart law. Magnetic field of a thin straight wire.",
    points: [
      String.raw`<b>Biot–Savart law</b> — element \(I\,d\vec l\): \(d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec l\times\hat r}{r^2}\); total field = vector sum.`,
      String.raw`<b>Magnetic field of a thin straight wire</b> — infinite: \(B=\dfrac{\mu_0I}{2\pi a}\); near one end: \(B=\dfrac{\mu_0I}{4\pi a}\).`
    ],
    details: [
      String.raw`<b>Biot–Savart law</b> — a current element \(I\,d\vec l\) creates a magnetic field \(d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec l\times\hat r}{r^2}\), where \(\hat r\) points from the element to the field point; \(d\vec B\) is perpendicular to both \(d\vec l\) and \(\hat r\), and the total field is the vector sum over all elements.`,
      String.raw`<b>Magnetic field of a thin straight wire</b> — for an infinitely long wire \(B=\dfrac{\mu_0I}{2\pi a}\) at perpendicular distance \(a\); at a point level with one end of a semi-infinite wire \(B=\dfrac{\mu_0I}{4\pi a}\); \(\mu_0=4\pi\times10^{-7}\,\mathrm{T\,m/A}\).`
    ],
    formulas: ["d\\vec B=\\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2}", "B_{\\text{infinite}}=\\frac{\\mu_0I}{2\\pi a}", "B_{\\text{end}}=\\frac{\\mu_0I}{4\\pi a}"],
    hook: "Biot–Savart is Coulomb's law for a current element.",
    more: String.raw`The Biot–Savart law gives the field of one current element \(I\,d\vec l\); the full field is the vector sum over all elements. The cross product means the field curls around the current, so field lines form closed loops around a wire.`
  },
  {
    id: "M7", section: "Magnetism", num: 7,
    title: "Magnetic field of an infinitely long straight wire. Magnetic force between two parallel conductors.",
    points: [
      String.raw`<b>Field of an infinitely long straight wire</b> — \(B=\dfrac{\mu_0I}{2\pi r}\); concentric circles, right-hand grip rule.`,
      String.raw`<b>Force between two parallel conductors</b> — \(\dfrac{F}{L}=\dfrac{\mu_0I_1I_2}{2\pi d}\); same-direction currents attract, opposite repel.`
    ],
    details: [
      String.raw`<b>Field of an infinitely long straight wire</b> — \(B=\dfrac{\mu_0I}{2\pi r}\) at perpendicular distance \(r\); the field lines are concentric circles around the wire, direction given by the right-hand grip rule.`,
      String.raw`<b>Force between two parallel conductors</b> — each wire sits in the field of the other, so the force on length \(L\) is \(F=\dfrac{\mu_0I_1I_2L}{2\pi d}\), or \(\dfrac{F}{L}=\dfrac{\mu_0I_1I_2}{2\pi d}\); currents in the same direction attract, opposite currents repel.`
    ],
    formulas: ["B=\\frac{\\mu_0I}{2\\pi r}", "F=\\frac{\\mu_0I_1I_2L}{2\\pi d}"],
    hook: "Parallel currents are social: same direction attracts, opposite repels.",
    more: String.raw`Two parallel currents in the same direction attract because each sits in the other's field; opposite currents repel. The force per length is \(\dfrac{F}{L}=\dfrac{\mu_0I_1I_2}{2\pi d}\), and around a single wire the field circles the wire and falls as \(1/r\).`
  },
  {
    id: "M8", section: "Magnetism", num: 8,
    title: "Ampere’s law. Magnetic field of a solenoid. Magnetic flux.",
    points: [
      String.raw`<b>Ampère’s law</b> — \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}\); gives wire \(B=\dfrac{\mu_0I}{2\pi r}\); inside uniform wire \(B=\dfrac{\mu_0Ir}{2\pi R^2}\).`,
      String.raw`<b>Magnetic field of a solenoid</b> — inside long solenoid \(B=\mu_0nI=\dfrac{\mu_0NI}{L}\), uniform; outside nearly zero.`,
      String.raw`<b>Magnetic flux</b> — \(\Phi_B=\int B\,dA\cos\theta\); uniform flat field: \(\Phi_B=BA\cos\theta\), unit \(1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}\).`
    ],
    details: [
      String.raw`<b>Ampère’s law</b> — the circulation of \(\vec B\) around a closed path equals \(\mu_0\) times the enclosed current: \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}\); for a long straight wire it gives \(B=\dfrac{\mu_0I}{2\pi r}\), and inside a uniform wire of radius \(R\) at \(r<R\), \(B=\dfrac{\mu_0Ir}{2\pi R^2}\).`,
      String.raw`<b>Magnetic field of a solenoid</b> — inside a long solenoid \(B=\mu_0nI=\dfrac{\mu_0NI}{L}\), where \(n=N/L\) is turns per metre; the field is uniform inside and nearly zero outside.`,
      String.raw`<b>Magnetic flux</b> — \(\Phi_B=\int B\,dA\cos\theta\) measures the field passing through an area; for a uniform field and flat area, \(\Phi_B=BA\cos\theta\), with unit the weber, \(1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}\).`
    ],
    formulas: ["\\oint\\vec B\\cdot d\\vec l=\\mu_0I_{\\text{enc}}", "B_{\\text{solenoid}}=\\mu_0nI=\\frac{\\mu_0NI}{L}", "\\Phi_B=BA\\cos\\theta"],
    hook: "Ampère wraps a loop around current; a solenoid is just many loops giving μ₀nI.",
    more: String.raw`Ampère's law is the magnetic analogue of Gauss's law: choose a loop where symmetry makes \(B\) constant and parallel to the path, and the integral reduces to \(B\) times the length. Magnetic flux \(\Phi_B=\int B\,dA\cos\theta\) is the quantity induction depends on, since the induced emf follows its rate of change.`
  },
  {
    id: "M9", section: "Magnetism", num: 9,
    title: "The Gauss law in magnetism: magnetic flux through an enclosed surface. Displacement current. General form of the Ampere’s law.",
    points: [
      String.raw`<b>Gauss’s law in magnetism</b> — \(\oint \vec B\cdot d\vec A=0\): no magnetic monopoles; every line entering leaves.`,
      String.raw`<b>Displacement current</b> — changing electric flux acts like current: \(I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}\).`,
      String.raw`<b>General form of Ampère’s law (Ampère–Maxwell law)</b> — \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}\): conduction current + changing electric flux.`
    ],
    details: [
      String.raw`<b>Gauss’s law in magnetism</b> — the net magnetic flux through any closed surface is zero, \(\oint \vec B\cdot d\vec A=0\), because there are no magnetic monopoles; every field line that enters a closed surface must leave it.`,
      String.raw`<b>Displacement current</b> — a changing electric flux acts like a current and creates a magnetic field: \(I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}\).`,
      String.raw`<b>General form of Ampère’s law (Ampère–Maxwell law)</b> — \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}\): the magnetic field is produced both by conduction current and by changing electric flux.`
    ],
    formulas: ["\\oint\\vec B\\cdot d\\vec A=0", "I_d=\\varepsilon_0\\frac{d\\Phi_E}{dt}", "\\oint\\vec B\\cdot d\\vec l=\\mu_0I_{\\text{enc}}+\\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}"],
    hook: "No monopoles means every B line closes on itself. A changing E field is a 'current' too.",
    more: String.raw`There are no magnetic monopoles: every field line that enters a closed surface must leave it, so \(\oint \vec B\cdot d\vec A=0\). A changing electric flux acts like a current and creates a magnetic field — the displacement current \(I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}\), which completes Ampère's law.`
  },
  {
    id: "M10", section: "Magnetism", num: 10,
    title: "Faraday’s law of induction. Lenz’s law. Emf, induced in a loop, and direction of the induced current by the changing magnetic flux. General form of Faraday’s law of induction.",
    points: [
      String.raw`<b>Faraday’s law of induction</b> — \(\mathcal E=-N\dfrac{d\Phi_B}{dt}\); magnitude for constant rate: \(N\dfrac{|\Delta\Phi_B|}{\Delta t}\).`,
      String.raw`<b>Lenz’s law</b> — induced current opposes the flux change; explains the minus sign and energy conservation.`,
      String.raw`<b>Induced emf and direction of induced current</b> — flux change → opposing induced field → right-hand rule; moving rod: \(\mathcal E=BLv\).`,
      String.raw`<b>General form of Faraday’s law</b> — \(\oint \vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}\): changing magnetic field creates closed electric field lines.`
    ],
    details: [
      String.raw`<b>Faraday’s law of induction</b> — the induced emf in a coil of \(N\) turns equals the negative rate of change of magnetic flux: \(\mathcal E=-N\dfrac{d\Phi_B}{dt}\); for a constant rate its magnitude is \(N\dfrac{|\Delta\Phi_B|}{\Delta t}\), with \(\Phi_B=BA\cos\theta\).`,
      String.raw`<b>Lenz’s law</b> — the induced current always flows so that its own magnetic field opposes the change in flux that caused it; this is the origin of the minus sign in Faraday's law and a statement of energy conservation.`,
      String.raw`<b>Induced emf and direction of induced current</b> — find the change in flux, decide the direction of the induced magnetic field (opposing the change), then use the right-hand rule to get the current direction; a rod of length \(L\) moving with speed \(v\) perpendicular to \(B\) has motional emf \(\mathcal E=BLv\).`,
      String.raw`<b>General form of Faraday’s law</b> — a changing magnetic field creates an electric field even without a wire: \(\oint \vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}\); the induced electric field forms closed loops around the changing flux.`
    ],
    formulas: ["\\mathcal E=-N\\frac{d\\Phi_B}{dt}", "\\Phi_B=BA\\cos\\theta", "\\mathcal E=BLv", "\\oint\\vec E\\cdot d\\vec l=-\\frac{d\\Phi_B}{dt}"],
    hook: "Faraday: change flux, get emf. Lenz: nature pushes back against the change.",
    more: String.raw`Only a changing magnetic flux induces an emf: \(\mathcal E=-N\dfrac{d\Phi_B}{dt}\). Lenz's law says the induced field opposes the change that produced it, which is the meaning of the minus sign and a consequence of energy conservation.`
  },
  {
    id: "M11", section: "Magnetism", num: 11,
    title: "Eddy currents. Maxwell’s equations. Properties of Maxwell’s equations.",
    points: [
      String.raw`<b>Eddy currents</b> — changing flux induces circulating currents in solid conductors: heat and opposing forces; reduced by laminated cores.`,
      String.raw`<b>Maxwell’s equations</b> — \(\oint \vec E\cdot d\vec A=\dfrac{q_{\text{enc}}}{\varepsilon_0}\), \(\oint \vec B\cdot d\vec A=0\), \(\oint \vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}\), \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}\).`,
      String.raw`<b>Properties of Maxwell’s equations</b> — conserve charge, unify electricity and magnetism, linear (superposition), predict EM waves at \(c=1/\sqrt{\mu_0\varepsilon_0}\); light is an EM wave.`
    ],
    details: [
      String.raw`<b>Eddy currents</b> — a changing magnetic flux through a solid conductor induces circulating currents inside it; they produce heat and magnetic forces that oppose the motion (Lenz's law), and are reduced by using laminated cores.`,
      String.raw`<b>Maxwell’s equations</b> — Gauss for \(\vec E\): \(\oint \vec E\cdot d\vec A=\dfrac{q_{\text{enc}}}{\varepsilon_0}\); Gauss for \(\vec B\): \(\oint \vec B\cdot d\vec A=0\); Faraday: \(\oint \vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}\); Ampère–Maxwell: \(\oint \vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}\).`,
      String.raw`<b>Properties of Maxwell’s equations</b> — they are consistent with charge conservation, contain all of electricity and magnetism (Coulomb, Gauss, Faraday, Ampère), are linear so fields superpose, predict electromagnetic waves travelling at \(c=1/\sqrt{\mu_0\varepsilon_0}\), and show that light is an electromagnetic wave.`
    ],
    formulas: ["\\oint\\vec E\\cdot d\\vec A=\\frac{q_{\\text{enc}}}{\\varepsilon_0}", "\\oint\\vec B\\cdot d\\vec A=0", "\\oint\\vec E\\cdot d\\vec l=-\\frac{d\\Phi_B}{dt}", "\\oint\\vec B\\cdot d\\vec l=\\mu_0I_{\\text{enc}}+\\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}"],
    hook: "Two Gauss laws, one Faraday, one Ampère–Maxwell.",
    more: String.raw`Maxwell's four equations are the complete classical description of electromagnetism: two Gauss laws, Faraday's law and the Ampère–Maxwell law. In empty space they combine into a wave equation with speed \(c=1/\sqrt{\mu_0\varepsilon_0}\), showing that light is an electromagnetic wave.`
  },
  {
    id: "M12", section: "Magnetism", num: 12,
    title: "The phenomena of self-inductance. Self-induced emf. Inductance of an ideal solenoid. Series RL-circuit.",
    points: [
      String.raw`<b>Self-inductance</b> — changing own current induces emf in the same coil; \(L=\dfrac{N\Phi_B}{I}\), unit \(1\,\mathrm{H}=1\,\mathrm{V\,s/A}\).`,
      String.raw`<b>Self-induced emf</b> — \(\mathcal E_L=-L\dfrac{dI}{dt}\); minus sign (Lenz): opposes any change in current.`,
      String.raw`<b>Inductance of an ideal solenoid</b> — \(L=\mu_0\dfrac{N^2A}{l}=\mu_0n^2Al\), where \(n=N/l\).`,
      String.raw`<b>Series RL circuit</b> — current rises \(I=\dfrac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)\), time constant \(\tau=\dfrac{L}{R}\); \(63\%\) in one \(\tau\).`
    ],
    details: [
      String.raw`<b>Self-inductance</b> — a changing current in a coil changes its own flux and induces emf in the same coil; the inductance is \(L=\dfrac{N\Phi_B}{I}\), measured in henries, \(1\,\mathrm{H}=1\,\mathrm{V\,s/A}\).`,
      String.raw`<b>Self-induced emf</b> — \(\mathcal E_L=-L\dfrac{dI}{dt}\); the minus sign (Lenz's law) means the back emf opposes any change in current: it resists a rise and keeps current going when it falls.`,
      String.raw`<b>Inductance of an ideal solenoid</b> — \(L=\mu_0\dfrac{N^2A}{l}=\mu_0n^2Al\), where \(n=N/l\) is turns per metre and \(A\) is the cross-sectional area.`,
      String.raw`<b>Series RL circuit</b> — when a battery \(\mathcal E\) is connected, the current rises as \(I=\dfrac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)\) with time constant \(\tau=\dfrac{L}{R}\); after one time constant it reaches \(63.2\%\) of its final value \(\mathcal E/R\).`
    ],
    formulas: ["L=\\frac{N\\Phi_B}{I}", "\\mathcal E_L=-L\\frac{dI}{dt}", "L_{\\text{solenoid}}=\\mu_0\\frac{N^2A}{l}=\\mu_0n^2Al", "\\tau=\\frac{L}{R}"],
    hook: "An inductor is a flywheel for current: it refuses sudden changes.",
    more: String.raw`An inductor opposes changes in current: the induced emf \(\mathcal E_L=-L\dfrac{dI}{dt}\) slows the rise and sustains the fall. In a series RL circuit the current approaches \(\mathcal E/R\) exponentially with time constant \(\tau=L/R\).`
  },
  {
    id: "M13", section: "Magnetism", num: 13,
    title: "Energy in an inductor. Energy density of a magnetic field. Mutual Inductance.",
    points: [
      String.raw`<b>Energy in an inductor</b> — work against back emf: \(U=\dfrac12LI^2\); stored in the magnetic field.`,
      String.raw`<b>Energy density of a magnetic field</b> — \(u_B=\dfrac{B^2}{2\mu_0}\) in vacuum; mirrors electric \(\frac12\varepsilon_0E^2\).`,
      String.raw`<b>Mutual inductance</b> — \(M=\dfrac{N_2\Phi_{21}}{I_1}=\dfrac{N_1\Phi_{12}}{I_2}\); \(\mathcal E_2=-M\dfrac{dI_1}{dt}\); depends on geometry, in henries.`
    ],
    details: [
      String.raw`<b>Energy in an inductor</b> — the work done against the back emf to build current \(I\) is \(U=\dfrac12LI^2\); this energy is stored in the magnetic field and released when the current falls.`,
      String.raw`<b>Energy density of a magnetic field</b> — \(u_B=\dfrac{B^2}{2\mu_0}\) in vacuum (\(\dfrac{B^2}{2\mu}\) in a medium); it mirrors the electric energy density \(\frac12\varepsilon_0E^2\).`,
      String.raw`<b>Mutual inductance</b> — a changing current in coil 1 changes the flux through coil 2: \(M=\dfrac{N_2\Phi_{21}}{I_1}=\dfrac{N_1\Phi_{12}}{I_2}\), and \(\mathcal E_2=-M\dfrac{dI_1}{dt}\); \(M\) depends on the geometry and relative position of the coils and is measured in henries.`
    ],
    formulas: ["U=\\frac12LI^2", "u_B=\\frac{B^2}{2\\mu_0}", "M=\\frac{N_2\\Phi_{21}}{I_1}", "\\mathcal E_2=-M\\frac{dI_1}{dt}"],
    hook: "Inductor energy mirrors capacitor energy: ½LI² ↔ ½CV²; B²/2μ₀ ↔ ½ε₀E².",
    more: String.raw`The energy stored in an inductor is \(U=\frac12LI^2\), the magnetic counterpart of \(\frac12CV^2\); the \(\frac12\) comes from averaging over the build-up from zero current. In a vacuum the magnetic energy density is \(u_B=\dfrac{B^2}{2\mu_0}\), mirroring \(\frac12\varepsilon_0E^2\).`
  },
  {
    id: "M14", section: "Magnetism", num: 14,
    title: "Alternating Current (AC). Inductors in AC Circuits. Capacitors in AC Circuits.",
    points: [
      String.raw`<b>Alternating current (AC)</b> — \(v=V_0\sin\omega t\); \(V_{\text{rms}}=\dfrac{V_0}{\sqrt2}\), \(I_{\text{rms}}=\dfrac{I_0}{\sqrt2}\); resistor: \(P=I_{\text{rms}}^2R=V_{\text{rms}}I_{\text{rms}}\).`,
      String.raw`<b>Inductor in an AC circuit</b> — \(X_L=\omega L\) (rises with frequency); voltage leads current by \(90^\circ\); average power zero.`,
      String.raw`<b>Capacitor in an AC circuit</b> — \(X_C=\dfrac{1}{\omega C}\) (falls with frequency); current leads voltage by \(90^\circ\); average power zero.`
    ],
    details: [
      String.raw`<b>Alternating current (AC)</b> — a voltage that reverses periodically, usually \(v=V_0\sin\omega t\); the effective values are \(V_{\text{rms}}=\dfrac{V_0}{\sqrt2}\) and \(I_{\text{rms}}=\dfrac{I_0}{\sqrt2}\), with \(\omega=2\pi f\); a resistor has no phase shift, \(I_{\text{rms}}=V_{\text{rms}}/R\), and dissipates average power \(P=I_{\text{rms}}^2R=V_{\text{rms}}I_{\text{rms}}\).`,
      String.raw`<b>Inductor in an AC circuit</b> — inductive reactance is \(X_L=\omega L\) (rises with frequency); voltage leads the current by \(90^\circ\) (current lags), and the average power dissipated is zero because energy is stored and returned each cycle.`,
      String.raw`<b>Capacitor in an AC circuit</b> — capacitive reactance is \(X_C=\dfrac{1}{\omega C}\) (falls with frequency); current leads the voltage by \(90^\circ\), and the average power dissipated is zero for the same reason.`
    ],
    formulas: ["V_{\\text{rms}}=\\frac{V_0}{\\sqrt2}", "X_L=\\omega L", "X_C=\\frac{1}{\\omega C}", "P_{\\text{av}}=I_{\\text{rms}}^2R=V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi"],
    hook: "Inductor: voltage leads. Capacitor: current leads. Both waste zero average power.",
    more: String.raw`In a pure inductor the current lags the voltage by \(90^\circ\) because back emf opposes the current's rise; in a pure capacitor the current leads by \(90^\circ\) because charge must build up first. Both have zero average power, so they only exchange energy with the source: \(X_L=\omega L\) and \(X_C=\dfrac{1}{\omega C}\).`
  },
  {
    id: "M15", section: "Magnetism", num: 15,
    title: "Series RLC Circuit. Impedance. Power in AC Circuit. Series RLC Circuit Resonance.",
    points: [
      String.raw`<b>Series RLC circuit</b> — same current through \(R\), \(L\), \(C\); phasors: \(V=\sqrt{V_R^2+(V_L-V_C)^2}\), \(I_{\text{rms}}=\dfrac{V_{\text{rms}}}{Z}\).`,
      String.raw`<b>Impedance</b> — \(Z=\sqrt{R^2+(X_L-X_C)^2}\); \(X_L=\omega L\), \(X_C=\dfrac{1}{\omega C}\); \(\tan\phi=\dfrac{X_L-X_C}{R}\).`,
      String.raw`<b>Power in an AC circuit</b> — \(P_{\text{av}}=V_{\text{rms}}I_{\text{rms}}\cos\phi=I_{\text{rms}}^2R\); power factor \(\cos\phi=\dfrac{R}{Z}\); only \(R\) consumes.`,
      String.raw`<b>Series RLC resonance</b> — \(X_L=X_C\), so \(\omega_0=\dfrac{1}{\sqrt{LC}}\) and \(f_0=\dfrac{1}{2\pi\sqrt{LC}}\); \(Z=R\) minimum, current maximum.`
    ],
    details: [
      String.raw`<b>Series RLC circuit</b> — the same current flows through \(R\), \(L\) and \(C\); the voltages add as phasors, with \(V_L\) leading the current by \(90^\circ\) and \(V_C\) lagging by \(90^\circ\), so \(V=\sqrt{V_R^2+(V_L-V_C)^2}\) and \(I_{\text{rms}}=\dfrac{V_{\text{rms}}}{Z}\).`,
      String.raw`<b>Impedance</b> — \(Z=\sqrt{R^2+(X_L-X_C)^2}\), with \(X_L=\omega L\) and \(X_C=\dfrac{1}{\omega C}\); \(\tan\phi=\dfrac{X_L-X_C}{R}\), where \(\phi\) is the phase angle: current lags voltage if \(X_L>X_C\) (inductive) and leads if \(X_C>X_L\) (capacitive).`,
      String.raw`<b>Power in an AC circuit</b> — average power \(P_{\text{av}}=V_{\text{rms}}I_{\text{rms}}\cos\phi=I_{\text{rms}}^2R\); the power factor is \(\cos\phi=\dfrac{R}{Z}\), and only the resistance consumes energy while \(L\) and \(C\) exchange it.`,
      String.raw`<b>Series RLC resonance</b> — occurs when \(X_L=X_C\), so \(\omega_0=\dfrac{1}{\sqrt{LC}}\) and \(f_0=\dfrac{1}{2\pi\sqrt{LC}}\); at resonance \(Z=R\) is minimum, the current is maximum (\(I_{\text{rms}}=V_{\text{rms}}/R\)), the phase angle is zero, and \(V_L\) and \(V_C\) are equal in magnitude and opposite in phase.`
    ],
    formulas: ["Z=\\sqrt{R^2+(X_L-X_C)^2}", "\\tan\\phi=\\frac{X_L-X_C}{R}", "P_{\\text{av}}=I_{\\text{rms}}^2R", "\\omega_0=\\frac{1}{\\sqrt{LC}}"],
    hook: "At resonance L and C cancel like a tie: only R is left, so ω₀ = 1/√LC.",
    more: String.raw`In a series RLC circuit the voltages on \(L\) and \(C\) are opposite in phase and partly cancel, so the impedance is \(Z=\sqrt{R^2+(X_L-X_C)^2}\). At resonance \(X_L=X_C\), the reactances cancel, \(Z=R\) is minimum and the current is maximum.`
  },
  {
    id: "M16", section: "Magnetism", num: 16,
    title: "The Transformer and Power Transmission. Rectifiers and Filters.",
    points: [
      String.raw`<b>Transformer</b> — mutual induction on shared core: \(\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}\), \(\dfrac{I_s}{I_p}=\dfrac{N_p}{N_s}\); AC only.`,
      String.raw`<b>Power transmission</b> — line loss \(P_{\text{loss}}=I^2R_{\text{line}}\); high voltage → low current → less loss.`,
      String.raw`<b>Rectifiers and filters</b> — diodes: half-wave (1 diode) or bridge (4); capacitor in parallel filters ripple to smooth DC.`
    ],
    details: [
      String.raw`<b>Transformer</b> — two coils on a shared iron core change an AC voltage by mutual induction: \(\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}\) and \(\dfrac{I_s}{I_p}=\dfrac{N_p}{N_s}\), so ideally \(V_pI_p=V_sI_s\); a step-up transformer raises voltage and lowers current, and it works only with AC.`,
      String.raw`<b>Power transmission</b> — power lost as heat in transmission lines is \(P_{\text{loss}}=I^2R_{\text{line}}\); transmitting at high voltage means low current for the same power, so the loss is much smaller.`,
      String.raw`<b>Rectifiers and filters</b> — diodes convert AC to DC: a half-wave rectifier uses one diode and passes one half-cycle, a full-wave bridge uses four diodes and passes both; a capacitor in parallel with the load (or an inductor in series) filters the pulsating output to reduce ripple.`
    ],
    formulas: ["\\frac{V_s}{V_p}=\\frac{N_s}{N_p}", "\\frac{I_s}{I_p}=\\frac{N_p}{N_s}", "P_{\\text{loss}}=I^2R_{\\text{line}}"],
    hook: "Transformers trade volts for amps; high-voltage lines trade volts for less lost heat.",
    more: String.raw`A transformer works only with changing current: an alternating flux in the core induces the secondary emf, with \(\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}\). High-voltage transmission reduces the current for the same power, so line losses \(P=I^2R\) fall; rectifiers use diodes and a smoothing capacitor to convert AC to steadier DC.`
  },
  {
    id: "M17", section: "Magnetism", num: 17,
    title: "Maxwell’s equations. Energy of electromagnetic waves and radiation.",
    points: [
      String.raw`<b>Maxwell’s equations and EM waves</b> — in vacuum waves at \(c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=3.00\times10^8\,\mathrm{m/s}\); transverse, \(\vec E\perp\vec B\perp\vec v\), in phase, \(E_0=cB_0\).`,
      String.raw`<b>Energy of electromagnetic waves</b> — Poynting vector \(\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B\); intensity \(I=\dfrac{E_0B_0}{2\mu_0}=\dfrac12\varepsilon_0cE_0^2\).`,
      String.raw`<b>Radiation</b> — accelerating charges radiate; light carries momentum, radiation pressure \(P=\dfrac{I}{c}\) (absorbed), \(\dfrac{2I}{c}\) (reflected).`
    ],
    details: [
      String.raw`<b>Maxwell’s equations and EM waves</b> — combining the four equations in empty space gives a wave equation with speed \(c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=3.00\times10^8\,\mathrm{m/s}\); the wave is transverse with \(\vec E\perp\vec B\perp\vec v\), the fields in phase, and \(E_0=cB_0\).`,
      String.raw`<b>Energy of electromagnetic waves</b> — the Poynting vector \(\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B\) gives energy flow per unit area per second; the intensity (average power per area) is \(I=\dfrac{E_0B_0}{2\mu_0}=\dfrac12\varepsilon_0cE_0^2\).`,
      String.raw`<b>Radiation</b> — accelerating electric charges radiate electromagnetic waves; the wave carries momentum, so light exerts radiation pressure: \(P=\dfrac{I}{c}\) on a surface that absorbs and \(P=\dfrac{2I}{c}\) on a perfect reflector.`
    ],
    formulas: ["c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}", "E_0=cB_0", "\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B", "I=\\frac{E_0B_0}{2\\mu_0}", "P_{\\text{rad}}=\\frac{I}{c}\\ (\\text{absorbed}),\\quad\\frac{2I}{c}\\ (\\text{reflected})"],
    hook: "Maxwell's equations in vacuum become a wave equation — light is an EM wave.",
    more: String.raw`In empty space a changing electric field creates a magnetic field and a changing magnetic field creates an electric field, so they sustain each other as an electromagnetic wave travelling at \(c=1/\sqrt{\mu_0\varepsilon_0}\). Its intensity is \(I=\dfrac{E_0B_0}{2\mu_0}=\frac12\varepsilon_0cE_0^2\).`
  },
  {
    id: "M18", section: "Magnetism", num: 18,
    title: "Electromagnetic waves. The Electromagnetic Spectrum.",
    points: [
      String.raw`<b>Electromagnetic waves</b> — transverse, \(\vec E\perp\vec B\perp\vec v\), in phase, \(E_0=cB_0\); carry energy and momentum; no medium needed.`,
      String.raw`<b>Speed and wavelength</b> — vacuum \(c=f\lambda=3.00\times10^8\,\mathrm{m/s}\); medium \(v=\dfrac{c}{n}=\dfrac{c}{\sqrt{\varepsilon_r\mu_r}}\); \(f\) unchanged.`,
      String.raw`<b>The electromagnetic spectrum</b> — by increasing frequency: radio → microwave → IR → visible → UV → X-ray → gamma; all \(c\) in vacuum.`
    ],
    details: [
      String.raw`<b>Electromagnetic waves</b> — transverse waves of oscillating \(\vec E\) and \(\vec B\) perpendicular to each other and to the direction of travel: \(\vec E\perp\vec B\perp\vec v\), in phase, with \(E_0=cB_0\); they carry energy and momentum and need no medium.`,
      String.raw`<b>Speed and wavelength</b> — in vacuum \(c=f\lambda=3.00\times10^8\,\mathrm{m/s}\); in a medium \(v=\dfrac{c}{n}=\dfrac{c}{\sqrt{\varepsilon_r\mu_r}}\), where \(n\) is the refractive index; the frequency \(f\) stays the same when a wave enters a new medium, so the wavelength changes.`,
      String.raw`<b>The electromagnetic spectrum</b> — in order of increasing frequency (decreasing wavelength, increasing photon energy): radio waves → microwaves → infrared → visible light → ultraviolet → X-rays → gamma rays; all travel at \(c\) in vacuum and differ only in frequency and wavelength.`
    ],
    formulas: ["c=f\\lambda", "E_0=cB_0", "v=\\frac{c}{n}=\\frac{c}{\\sqrt{\\varepsilon_r\\mu_r}}"],
    hook: "Radio → gamma: frequency rises, wavelength shrinks, energy increases.",
    more: String.raw`In a vacuum all electromagnetic waves travel at \(c=f\lambda\); the spectrum orders them by frequency from radio waves to gamma rays. In a medium \(v=c/n\) is slower while \(f\) stays fixed, so the wavelength shortens, and photon energy \(E=hf\) grows with frequency.`
  }
];
