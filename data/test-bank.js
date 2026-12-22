/* MCQ test bank: Midterm Quiz (variant 0) + Actual Midterm + Gurumuda Practice + Card 0 + Topic Quiz (5 per topic). */
window.TEST_QUESTIONS = [
 {
  "id": "mid-1",
  "set": "midterm",
  "topic": "e2",
  "shuffle": false,
  "q": "Two identical point charges are placed a fixed distance apart. If the magnitude of each charge is doubled, how does the electrostatic force between them change?",
  "options": [
   "It remains the same",
   "It doubles",
   "It quadruples",
   "It decreases by a factor of 2",
   "It decreases by a factor of 4"
  ],
  "answer": 2,
  "why": "F = kq₁q₂/r². Doubling each charge multiplies the product q₁q₂ by 2×2 = 4, so F becomes 4F.",
  "tip": "F ∝ q₁q₂. Both charges double → factor 2·2 = 4. Distance is unchanged."
 },
 {
  "id": "mid-2",
  "set": "midterm",
  "topic": "e4",
  "shuffle": false,
  "q": "What is the net charge enclosed by a Gaussian surface if the total electric flux through the surface is zero?",
  "options": [
   "The charge must be positive",
   "The charge must be negative",
   "The charge must be zero",
   "The charge must be uniformly distributed",
   "The charge could be any value"
  ],
  "answer": 2,
  "why": "Gauss’s law: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. If Φ<sub>E</sub> = 0, then q<sub>enc</sub> = 0.",
  "tip": "Write Gauss’s law first: flux and enclosed charge are directly proportional."
 },
 {
  "id": "mid-3",
  "set": "midterm",
  "topic": "e7",
  "shuffle": false,
  "q": "Three capacitors, C₁ = 2 μF, C₂ = 4 μF, C₃ = 4 μF, are connected in series and parallel as shown. Determine the capacitance of a single capacitor with the same effect.",
  "options": [
   "C = 4/5 μF",
   "C = 8/5 μF",
   "C = 3/5 μF",
   "C = 8/10 μF",
   "C = 5/8 μF"
  ],
  "answer": 1,
  "why": "C₂ and C₃ are in parallel: 4 + 4 = 8 μF. That block is in series with C₁: 1/C = 1/2 + 1/8 = 5/8, so C = 8/5 μF = 1.6 μF.",
  "tip": "Collapse the parallel pair first, then use C₁C₂/(C₁+C₂) for two capacitors in series."
 },
 {
  "id": "mid-4",
  "set": "midterm",
  "topic": "e13",
  "shuffle": false,
  "q": "Three resistors 3.00 Ω, 6.00 Ω and 9.00 Ω are connected in parallel across 18.0 V. Calculate the total power delivered to the combination.",
  "options": [
   "200 W",
   "198 W",
   "0 W",
   "500 W",
   "196 W"
  ],
  "answer": 1,
  "why": "Each resistor has the full 18 V. P = V²/R: 324/3 = 108 W, 324/6 = 54 W, 324/9 = 36 W. Total = 108 + 54 + 36 = 198 W.",
  "tip": "Parallel branches share the same V. Sum V²/R for each branch — do not add resistances first."
 },
 {
  "id": "mid-5",
  "set": "midterm",
  "topic": "e2",
  "shuffle": false,
  "q": "A charge of +4.0 μC is at the origin and a charge of −2.0 μC is at (3 cm, 0). What is the magnitude of the electrostatic force between them?",
  "options": [
   "4.0 N",
   "6.0 N",
   "8.0 N",
   "2.0 N",
   "1.0 N"
  ],
  "answer": 2,
  "why": "As printed, the options are flawed. F = k|q₁q₂|/r² = (9×10⁹)(4×10⁻⁶)(2×10⁻⁶)/(0.03)² = 80 N. No option is 80 N; the intended key appears to be C (8.0 N), probably from a unit slip. In the exam, show the full calculation with r = 0.03 m.",
  "tip": "Convert 3 cm to 0.03 m first. If your answer is not among the options, re-check units — and flag the typo."
 },
 {
  "id": "mid-6",
  "set": "midterm",
  "topic": "e6",
  "shuffle": false,
  "q": "A parallel-plate capacitor is connected to a battery. What happens to its capacitance if the plate separation is doubled (keeping the charge constant)?",
  "options": [
   "It remains the same",
   "It doubles",
   "It is reduced by half",
   "It is reduced by a factor of four",
   "It increases four times"
  ],
  "answer": 2,
  "why": "C = ε₀A/d. Doubling d makes C half. The phrase “keeping the charge constant” conflicts with “connected to a battery”, but capacitance depends only on geometry either way.",
  "tip": "C depends on geometry: d is in the denominator → double d, halve C."
 },
 {
  "id": "mid-7",
  "set": "midterm",
  "topic": "e13",
  "shuffle": false,
  "q": "The power dissipated by a resistor is given by which of the following formulas?",
  "options": [
   "P = IV",
   "P = V/I",
   "P = IR²",
   "P = V²/I",
   "P = I²/V"
  ],
  "answer": 0,
  "why": "P = IV is always correct. For a resistor, P = I²R and P = V²/R too, but those exact forms are not listed; C is missing the square on I.",
  "tip": "Eliminate wrong formulas by units: power must be V·A = I²R = V²/R."
 },
 {
  "id": "mid-8",
  "set": "midterm",
  "topic": "e4",
  "shuffle": false,
  "q": "A conducting spherical shell carries a total charge of +10 μC. A charge of −3 μC is placed at the center of the shell. What is the charge on the inner surface of the shell?",
  "options": [
   "+3 μC",
   "−3 μC",
   "+10 μC",
   "−10 μC",
   "Zero"
  ],
  "answer": 0,
  "why": "Inside the metal E = 0, so a Gaussian surface inside the shell must enclose zero net charge. The inner surface must carry +3 μC to cancel the −3 μC at the center. The outer surface then carries +7 μC.",
  "tip": "For a conducting shell: inner surface = −q<sub>inside</sub>; outer surface = total − inner."
 },
 {
  "id": "mid-9",
  "set": "midterm",
  "topic": "e15",
  "shuffle": false,
  "q": "What happens to the resistance of a typical metallic conductor as its temperature increases?",
  "options": [
   "It decreases to zero",
   "It remains constant",
   "It increases",
   "It first increases, then decreases",
   "It becomes infinite"
  ],
  "answer": 2,
  "why": "In a metal, R = R₀[1 + α(T − T₀)] with α > 0. Lattice vibrations scatter electrons more, so resistance increases.",
  "tip": "Metals: R rises with T. Semiconductors: R falls with T."
 },
 {
  "id": "mid-10",
  "set": "midterm",
  "topic": "e2",
  "shuffle": false,
  "q": "A charged particle is placed in a uniform electric field. What is the nature of its motion if no other forces act on it?",
  "options": [
   "Straight line with constant velocity",
   "Circular path",
   "Constant acceleration",
   "Random motion",
   "Oscillation about a fixed point"
  ],
  "answer": 2,
  "why": "In a uniform field, F = qE is constant in magnitude and direction. Constant force gives constant acceleration (a = qE/m).",
  "tip": "Uniform field → constant force → constant acceleration. Direction depends on the charge sign."
 },
 {
  "id": "mid-11",
  "set": "midterm",
  "topic": "e6",
  "shuffle": false,
  "q": "A parallel-plate capacitor is connected to a battery. If the plate separation is doubled while keeping the charge constant, what happens to the electric field between the plates?",
  "options": [
   "It doubles",
   "It remains the same",
   "It halves",
   "It becomes zero",
   "It increases by a factor of four"
  ],
  "answer": 2,
  "why": "The wording is contradictory: connected to a battery → V is fixed, so E = V/d halves when d doubles (C). If charge were truly fixed (battery removed), E = σ/ε₀ would remain the same (B). Following “connected to a battery”, the intended answer is C.",
  "tip": "Decide what is held fixed. Battery connected → V fixed → E = V/d. Charge fixed → E = σ/ε₀ unchanged."
 },
 {
  "id": "c-q0",
  "set": "topic",
  "topic": "e1",
  "card0": false,
  "shuffle": true,
  "q": "Objects A and B repel each other. Objects B and C also repel each other. Which statement is true?",
  "options": [
   "All three objects have charges of the same sign",
   "A and C have charges of opposite sign",
   "One of the three objects is neutral",
   "B is neutral, A and C are charged",
   "A and C must attract each other"
  ],
  "answer": 0,
  "why": "Only like charges repel: A is like B, B is like C, so all three are the same.",
  "tip": "Sign logic: like charges repel; charge is quantized and conserved."
 },
 {
  "id": "c-q1",
  "set": "topic",
  "topic": "e1",
  "card0": false,
  "shuffle": true,
  "q": "An object has a deficiency of electrons. Its charge is",
  "options": [
   "positive",
   "negative",
   "zero",
   "negative only near the surface",
   "impossible to determine"
  ],
  "answer": 0,
  "why": "Missing electrons means positive charge.",
  "tip": "Sign logic: like charges repel; charge is quantized and conserved."
 },
 {
  "id": "c-q2",
  "set": "topic",
  "topic": "e1",
  "card0": false,
  "shuffle": true,
  "q": "Which pair of particles has the same magnitude of charge but very different mass?",
  "options": [
   "Electron and proton",
   "Proton and neutron",
   "Neutron and electron",
   "Two neutrons",
   "Two protons"
  ],
  "answer": 0,
  "why": "Both have 1.602×10⁻¹⁹ C, but the proton is about 1800 times heavier.",
  "tip": "Sign logic: like charges repel; charge is quantized and conserved."
 },
 {
  "id": "c-q3",
  "set": "topic",
  "topic": "e2",
  "card0": false,
  "shuffle": true,
  "q": "The distance between two point charges is halved. The electric force between them",
  "options": [
   "increases four times",
   "increases two times",
   "decreases two times",
   "decreases four times",
   "does not change"
  ],
  "answer": 0,
  "why": "F ~ 1/r², so half the distance gives 4 times the force.",
  "tip": "Use F ∝ q₁q₂/r² and E = F/q. Compare only the factor that changes."
 },
 {
  "id": "c-q4",
  "set": "topic",
  "topic": "e2",
  "card0": false,
  "shuffle": true,
  "q": "The electric field vector of a negative point charge is directed",
  "options": [
   "toward the charge",
   "away from the charge",
   "along circles around the charge",
   "parallel to the x axis",
   "in a random direction"
  ],
  "answer": 0,
  "why": "The field shows the force on a positive test charge, and minus attracts it.",
  "tip": "Use F ∝ q₁q₂/r² and E = F/q. Compare only the factor that changes."
 },
 {
  "id": "c-q5",
  "set": "topic",
  "topic": "e2",
  "card0": false,
  "shuffle": true,
  "q": "Which statement about electric field lines is NOT correct?",
  "options": [
   "Two field lines can cross at a point",
   "Lines begin on positive charges",
   "Lines are closer where the field is stronger",
   "The field vector is tangent to the line",
   "Lines end on negative charges or at infinity"
  ],
  "answer": 0,
  "why": "Field lines never cross.",
  "tip": "Use F ∝ q₁q₂/r² and E = F/q. Compare only the factor that changes."
 },
 {
  "id": "c-q6",
  "set": "topic",
  "topic": "e3",
  "card0": false,
  "shuffle": true,
  "q": "What is the electric field at the center of a uniformly charged ring?",
  "options": [
   "Zero",
   "$k_eQ/a^2$",
   "$k_eQ/a$",
   "Infinite",
   "$2k_eQ/a^2$"
  ],
  "answer": 0,
  "why": "Put x = 0 into the ring formula: E = 0.",
  "tip": "Use λ=Q/L, σ=Q/A, ρ=Q/V. For a ring, symmetry cancels sideways E."
 },
 {
  "id": "c-q7",
  "set": "topic",
  "topic": "e3",
  "card0": false,
  "shuffle": true,
  "q": "The unit of surface charge density is",
  "options": [
   "C/m²",
   "C/m³",
   "C/m",
   "C·m",
   "N/C"
  ],
  "answer": 0,
  "why": "σ = Q/A, so coulombs per square metre.",
  "tip": "Use λ=Q/L, σ=Q/A, ρ=Q/V. For a ring, symmetry cancels sideways E."
 },
 {
  "id": "c-q8",
  "set": "topic",
  "topic": "e4",
  "card0": false,
  "shuffle": true,
  "q": "A point charge is located outside a closed surface. Its net electric flux through this surface is",
  "options": [
   "zero",
   "$q/\\epsilon_0$",
   "$-q/\\epsilon_0$",
   "$q/2\\epsilon_0$",
   "dependent on the shape of the surface"
  ],
  "answer": 0,
  "why": "As many lines go in as come out.",
  "tip": "Gauss: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. Only enclosed charge matters."
 },
 {
  "id": "c-q9",
  "set": "topic",
  "topic": "e4",
  "card0": false,
  "shuffle": true,
  "q": "The flux of a uniform field through a flat surface is maximum when the surface is",
  "options": [
   "perpendicular to the field",
   "parallel to the field",
   "at 45° to the field",
   "at 60° to the field",
   "curved along the field"
  ],
  "answer": 0,
  "why": "Φ = EA cos θ, where θ is measured from the normal. Surface ⊥ field means θ = 0.",
  "tip": "Gauss: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. Only enclosed charge matters."
 },
 {
  "id": "c-q10",
  "set": "topic",
  "topic": "e4",
  "card0": false,
  "shuffle": true,
  "q": "The radius of a spherical gaussian surface around a point charge is doubled. The flux through it",
  "options": [
   "remains the same",
   "doubles",
   "becomes four times larger",
   "is reduced by half",
   "is reduced by a factor of four"
  ],
  "answer": 0,
  "why": "Φ = q/ε₀ does not depend on the size or shape.",
  "tip": "Gauss: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. Only enclosed charge matters."
 },
 {
  "id": "c-q11",
  "set": "topic",
  "topic": "e5",
  "card0": false,
  "shuffle": true,
  "q": "Electric potential is",
  "options": [
   "a scalar quantity measured in J/C",
   "a vector quantity measured in V/m",
   "a scalar quantity measured in N/C",
   "a vector quantity measured in J/C",
   "a scalar quantity measured in C/V"
  ],
  "answer": 0,
  "why": "1 V = 1 J/C, and potential is a scalar.",
  "tip": "Positive charge falls to lower V. W_field = q(V_A − V_B)."
 },
 {
  "id": "c-q12",
  "set": "topic",
  "topic": "e5",
  "card0": false,
  "shuffle": true,
  "q": "Electric field lines always point in the direction of",
  "options": [
   "decreasing electric potential",
   "increasing electric potential",
   "constant electric potential",
   "increasing kinetic energy of electrons",
   "the nearest positive charge"
  ],
  "answer": 0,
  "why": "The field points to where the potential is lower.",
  "tip": "Positive charge falls to lower V. W_field = q(V_A − V_B)."
 },
 {
  "id": "c-q13",
  "set": "topic",
  "topic": "e5",
  "card0": false,
  "shuffle": true,
  "q": "1 electron volt is equal to",
  "options": [
   "$1.6\\times10^{-19}$ J",
   "$9.11\\times10^{-31}$ J",
   "$8.85\\times10^{-12}$ J",
   "$1.6\\times10^{19}$ J",
   "$3.0\\times10^{8}$ J"
  ],
  "answer": 0,
  "why": "It is the charge of one electron times 1 V.",
  "tip": "Positive charge falls to lower V. W_field = q(V_A − V_B)."
 },
 {
  "id": "c-q14",
  "set": "topic",
  "topic": "e5",
  "card0": false,
  "shuffle": true,
  "q": "A charge moves along an equipotential surface. The work done by the electric field is",
  "options": [
   "zero",
   "positive",
   "negative",
   "equal to qEd",
   "dependent on the path length"
  ],
  "answer": 0,
  "why": "ΔV = 0, so W = −qΔV = 0.",
  "tip": "Positive charge falls to lower V. W_field = q(V_A − V_B)."
 },
 {
  "id": "c-q15",
  "set": "topic",
  "topic": "e6",
  "card0": false,
  "shuffle": true,
  "q": "The voltage applied to a capacitor is doubled. What happens?",
  "options": [
   "Capacitance stays the same, charge doubles",
   "Capacitance and charge both double",
   "Capacitance falls to half, charge stays the same",
   "Capacitance doubles, charge stays the same",
   "Capacitance and charge both fall to half"
  ],
  "answer": 0,
  "why": "C depends only on geometry. Q = CV doubles.",
  "tip": "C = ε₀A/d. Capacitance depends on geometry, not on Q or V."
 },
 {
  "id": "c-q16",
  "set": "topic",
  "topic": "e6",
  "card0": false,
  "shuffle": true,
  "q": "The plate separation of a parallel-plate capacitor is doubled. The capacitance",
  "options": [
   "is reduced by half",
   "doubles",
   "remains the same",
   "is reduced by a factor of four",
   "increases four times"
  ],
  "answer": 0,
  "why": "C = ε₀A/d, so twice the d gives half the C.",
  "tip": "C = ε₀A/d. Capacitance depends on geometry, not on Q or V."
 },
 {
  "id": "c-q17",
  "set": "topic",
  "topic": "e7",
  "card0": false,
  "shuffle": true,
  "q": "You want the smallest equivalent capacitance from two identical capacitors. Connect them",
  "options": [
   "in series",
   "in parallel",
   "in either way, the result is the same",
   "one after a resistor",
   "to a larger battery"
  ],
  "answer": 0,
  "why": "In series the result is smaller than either capacitor.",
  "tip": "Parallel C adds; series uses reciprocals. Series shares Q; parallel shares V."
 },
 {
  "id": "c-q18",
  "set": "topic",
  "topic": "e7",
  "card0": false,
  "shuffle": true,
  "q": "Two 6 μF capacitors in series are connected in parallel with a 6 μF capacitor. The equivalent capacitance is",
  "options": [
   "9 μF",
   "18 μF",
   "4 μF",
   "2 μF",
   "12 μF"
  ],
  "answer": 0,
  "why": "6 and 6 in series give 3. Add 6 in parallel: 9.",
  "tip": "Parallel C adds; series uses reciprocals. Series shares Q; parallel shares V."
 },
 {
  "id": "c-q19",
  "set": "topic",
  "topic": "e7",
  "card0": false,
  "shuffle": true,
  "q": "Capacitors connected in series always have the same",
  "options": [
   "charge",
   "voltage",
   "energy",
   "capacitance",
   "plate area"
  ],
  "answer": 0,
  "why": "In series Q₁ = Q₂ = Q₃.",
  "tip": "Parallel C adds; series uses reciprocals. Series shares Q; parallel shares V."
 },
 {
  "id": "c-q20",
  "set": "topic",
  "topic": "e8",
  "card0": false,
  "shuffle": true,
  "q": "The voltage on a capacitor is doubled. The stored energy",
  "options": [
   "increases four times",
   "doubles",
   "remains the same",
   "is reduced by half",
   "increases eight times"
  ],
  "answer": 0,
  "why": "U = CV²/2: twice the V gives 4 times the energy.",
  "tip": "U = ½CV² = Q²/(2C) = ½QV. At fixed V, U ∝ V²."
 },
 {
  "id": "c-q21",
  "set": "topic",
  "topic": "e8",
  "card0": false,
  "shuffle": true,
  "q": "Which formula does NOT give the energy of a capacitor?",
  "options": [
   "$U=\\frac12Q^2V$",
   "$U=\\frac{Q^2}{2C}$",
   "$U=\\frac12QV$",
   "$U=\\frac12CV^2$",
   "$U=\\frac12\\epsilon_0AdE^2$"
  ],
  "answer": 0,
  "why": "The three main formulas are Q²/2C, QV/2 and CV²/2. The last option is the same energy written with the field.",
  "tip": "U = ½CV² = Q²/(2C) = ½QV. At fixed V, U ∝ V²."
 },
 {
  "id": "c-q22",
  "set": "topic",
  "topic": "e9",
  "card0": false,
  "shuffle": true,
  "q": "The maximum electric field a dielectric can withstand without breakdown is called",
  "options": [
   "dielectric strength",
   "dielectric constant",
   "permittivity of free space",
   "polarization",
   "capacitance"
  ],
  "answer": 0,
  "why": "This is the definition of dielectric strength.",
  "tip": "Dielectric: E = E₀/κ and C = κC₀, with κ > 1."
 },
 {
  "id": "c-q23",
  "set": "topic",
  "topic": "e9",
  "card0": false,
  "shuffle": true,
  "q": "The polarization of a dielectric with polar molecules increases when",
  "options": [
   "temperature decreases and the field increases",
   "temperature increases and the field increases",
   "temperature increases and the field decreases",
   "temperature decreases and the field decreases",
   "only the thickness increases"
  ],
  "answer": 0,
  "why": "Heat breaks the order, the field creates it.",
  "tip": "Dielectric: E = E₀/κ and C = κC₀, with κ > 1."
 },
 {
  "id": "c-q24",
  "set": "topic",
  "topic": "e10",
  "card0": false,
  "shuffle": true,
  "q": "A dielectric is inserted into a charged, disconnected capacitor. The voltage across it",
  "options": [
   "decreases by a factor of $\\kappa$",
   "increases by a factor of $\\kappa$",
   "remains the same",
   "decreases by a factor of $\\kappa^2$",
   "becomes zero"
  ],
  "answer": 0,
  "why": "Q stays the same and C grows κ times, so V = Q/C falls κ times.",
  "tip": "Q fixed → V drops κ times; V fixed → Q rises κ times."
 },
 {
  "id": "c-q25",
  "set": "topic",
  "topic": "e10",
  "card0": false,
  "shuffle": true,
  "q": "Which is NOT an advantage of a dielectric in a capacitor?",
  "options": [
   "It increases the current through the capacitor",
   "It increases the capacitance",
   "It increases the maximum operating voltage",
   "It gives mechanical support to the plates",
   "It allows a smaller distance between plates"
  ],
  "answer": 0,
  "why": "The other four are true. Three come straight from the slide, the smaller gap follows from the support.",
  "tip": "Q fixed → V drops κ times; V fixed → Q rises κ times."
 },
 {
  "id": "c-q26",
  "set": "topic",
  "topic": "e11",
  "card0": false,
  "shuffle": true,
  "q": "The conventional direction of electric current is the direction in which",
  "options": [
   "positive charges would move",
   "electrons move in a metal",
   "negative ions move",
   "the potential increases",
   "the atoms of the conductor vibrate"
  ],
  "answer": 0,
  "why": "Conventional current is opposite to the electron flow.",
  "tip": "I = Δq/Δt; V = IR; emf is energy per charge (maximum battery voltage)."
 },
 {
  "id": "c-q27",
  "set": "topic",
  "topic": "e11",
  "card0": false,
  "shuffle": true,
  "q": "The emf of a battery is measured in",
  "options": [
   "volts",
   "newtons",
   "amperes",
   "ohms",
   "watts"
  ],
  "answer": 0,
  "why": "Emf is not a force. It is work per unit charge, J/C.",
  "tip": "I = Δq/Δt; V = IR; emf is energy per charge (maximum battery voltage)."
 },
 {
  "id": "c-q28",
  "set": "topic",
  "topic": "e12",
  "card0": false,
  "shuffle": true,
  "q": "A battery has an emf of 12 V and an internal resistance of 1 Ω. It supplies a current of 2 A. The terminal voltage is",
  "options": [
   "10 V",
   "12 V",
   "14 V",
   "6 V",
   "24 V"
  ],
  "answer": 0,
  "why": "ΔV = ℰ − Ir = 12 − 2 = 10 V.",
  "tip": "Real battery: I = ℰ/(R+r), V<sub>terminal</sub> = ℰ − Ir."
 },
 {
  "id": "c-q29",
  "set": "topic",
  "topic": "e12",
  "card0": false,
  "shuffle": true,
  "q": "To deliver the largest share of battery power to the external device, the internal resistance should be",
  "options": [
   "as low as possible",
   "as high as possible",
   "equal to the load resistance",
   "twice the load resistance",
   "any, it has no effect"
  ],
  "answer": 0,
  "why": "The useful share is R/(R + r). It grows when r gets smaller.",
  "tip": "Real battery: I = ℰ/(R+r), V<sub>terminal</sub> = ℰ − Ir."
 },
 {
  "id": "c-q30",
  "set": "topic",
  "topic": "e13",
  "card0": false,
  "shuffle": true,
  "q": "More resistors are added in parallel to a circuit. The equivalent resistance",
  "options": [
   "decreases",
   "increases",
   "remains the same",
   "becomes infinite",
   "becomes equal to the largest one"
  ],
  "answer": 0,
  "why": "Each new branch gives the current one more way, so R goes down.",
  "tip": "Series R adds; parallel R uses reciprocals. P = IV = I²R = V²/R."
 },
 {
  "id": "c-q31",
  "set": "topic",
  "topic": "e13",
  "card0": false,
  "shuffle": true,
  "q": "Resistors 3 Ω, 6 Ω and 9 Ω are in parallel at 18 V. Which one receives the most power?",
  "options": [
   "3 Ω",
   "6 Ω",
   "9 Ω",
   "All receive the same power",
   "It depends on the order of connection"
  ],
  "answer": 0,
  "why": "P = V²/R: at the same V the smallest R wins (108 W).",
  "tip": "Series R adds; parallel R uses reciprocals. P = IV = I²R = V²/R."
 },
 {
  "id": "c-q32",
  "set": "topic",
  "topic": "e14",
  "card0": false,
  "shuffle": true,
  "q": "Kirchhoff’s junction rule is a consequence of the conservation of",
  "options": [
   "charge",
   "energy",
   "momentum",
   "mass",
   "magnetic flux"
  ],
  "answer": 0,
  "why": "Junction rule means charge is conserved. Loop rule means energy is conserved.",
  "tip": "Junction: ΣI_in = ΣI_out. Loop: ΣΔV = 0."
 },
 {
  "id": "c-q33",
  "set": "topic",
  "topic": "e14",
  "card0": false,
  "shuffle": true,
  "q": "A resistor is traversed in the direction of the current. The potential difference across it is",
  "options": [
   "$-IR$",
   "$+IR$",
   "$+\\mathcal E$",
   "$-I^2R$",
   "zero"
  ],
  "answer": 0,
  "why": "Along the current the potential drops.",
  "tip": "Junction: ΣI_in = ΣI_out. Loop: ΣΔV = 0."
 },
 {
  "id": "c-q34",
  "set": "topic",
  "topic": "e14",
  "card0": false,
  "shuffle": true,
  "q": "The drift velocity of electrons in a metal is directed",
  "options": [
   "opposite to the electric field",
   "along the electric field",
   "perpendicular to the electric field",
   "along the conventional current",
   "randomly, with zero average"
  ],
  "answer": 0,
  "why": "The electron charge is negative, so the force is against E.",
  "tip": "Junction: ΣI_in = ΣI_out. Loop: ΣΔV = 0."
 },
 {
  "id": "c-q35",
  "set": "topic",
  "topic": "e15",
  "card0": false,
  "shuffle": true,
  "q": "Both the radius and the length of a cylindrical wire are doubled. Its resistance",
  "options": [
   "decreases by half",
   "doubles",
   "remains the same",
   "decreases four times",
   "increases four times"
  ],
  "answer": 0,
  "why": "R = ρl/πr²: 2/4 = 1/2.",
  "tip": "R = ρL/A; J = σE. Metals: R rises with T; semiconductors: R falls."
 },
 {
  "id": "c-q36",
  "set": "topic",
  "topic": "e15",
  "card0": false,
  "shuffle": true,
  "q": "When the temperature increases, the resistivity of a semiconductor",
  "options": [
   "decreases",
   "increases linearly",
   "remains constant",
   "becomes zero",
   "increases exponentially"
  ],
  "answer": 0,
  "why": "In metals it goes up, in semiconductors it goes down.",
  "tip": "R = ρL/A; J = σE. Metals: R rises with T; semiconductors: R falls."
 },
 {
  "id": "c-q37",
  "set": "topic",
  "topic": "e15",
  "card0": false,
  "shuffle": true,
  "q": "Ohm’s law in the differential form is",
  "options": [
   "$\\mathbf J=\\sigma\\mathbf E$",
   "$\\mathbf J=\\rho\\mathbf E$",
   "$V=IR$",
   "$\\mathbf E=\\sigma\\mathbf J$",
   "$R=\\rho\\ell/A$"
  ],
  "answer": 0,
  "why": "σ is the conductivity, ρ = 1/σ.",
  "tip": "R = ρL/A; J = σE. Metals: R rises with T; semiconductors: R falls."
 },
 {
  "id": "c-q38",
  "set": "topic",
  "topic": "m1",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic force on a curved wire in a uniform field equals the force on",
  "options": [
   "a straight wire connecting its end points",
   "a straight wire of the same total length",
   "a circle of the same length",
   "a wire with half of the current",
   "a wire parallel to the field"
  ],
  "answer": 0,
  "why": "In a uniform field only the start and the end of the wire matter.",
  "tip": "F = BIL sinθ, direction I L × B. In a uniform field use L from start to end."
 },
 {
  "id": "c-q39",
  "set": "topic",
  "topic": "m2",
  "card0": false,
  "shuffle": true,
  "q": "The net magnetic force on a closed current loop in a uniform magnetic field is",
  "options": [
   "zero",
   "$IAB$",
   "$ILB$",
   "$IAB\\sin\\theta$",
   "dependent on the shape of the loop"
  ],
  "answer": 0,
  "why": "∮ds = 0. The torque can still be different from zero.",
  "tip": "Straight wire: F = BIL sinθ. Loop: net force 0, torque τ = NIAB sinθ."
 },
 {
  "id": "c-q40",
  "set": "topic",
  "topic": "m2",
  "card0": false,
  "shuffle": true,
  "q": "The torque on a current loop is maximum when the magnetic field is",
  "options": [
   "parallel to the plane of the loop",
   "perpendicular to the plane of the loop",
   "at 45° to the plane of the loop",
   "parallel to the magnetic moment",
   "opposite to the magnetic moment"
  ],
  "answer": 0,
  "why": "τ = IAB sin θ, with θ from the normal. Field in the plane means θ = 90°.",
  "tip": "Straight wire: F = BIL sinθ. Loop: net force 0, torque τ = NIAB sinθ."
 },
 {
  "id": "c-q41",
  "set": "topic",
  "topic": "m3",
  "card0": false,
  "shuffle": true,
  "q": "The potential energy of a magnetic dipole in a field is lowest when the magnetic moment is",
  "options": [
   "parallel to the field",
   "opposite to the field",
   "perpendicular to the field",
   "at 45° to the field",
   "at 120° to the field"
  ],
  "answer": 0,
  "why": "U = −μB cos θ is lowest, −μB, at θ = 0.",
  "tip": "μ = NIA, normal by right-hand rule. U = −μB cosθ is lowest when aligned."
 },
 {
  "id": "c-q42",
  "set": "topic",
  "topic": "m3",
  "card0": false,
  "shuffle": true,
  "q": "The unit of magnetic moment is",
  "options": [
   "A·m²",
   "A/m²",
   "T·m²",
   "N·m",
   "T·m/A"
  ],
  "answer": 0,
  "why": "μ = IA.",
  "tip": "μ = NIA, normal by right-hand rule. U = −μB cosθ is lowest when aligned."
 },
 {
  "id": "c-q43",
  "set": "topic",
  "topic": "m4",
  "card0": false,
  "shuffle": true,
  "q": "A charged particle moves parallel to a uniform magnetic field. The magnetic force on it is",
  "options": [
   "zero",
   "$qvB$",
   "$qvB/2$",
   "$qE$",
   "maximum"
  ],
  "answer": 0,
  "why": "sin 0° = 0.",
  "tip": "Magnetic force is perpendicular to v, so speed stays constant. r = mv/(qB), T = 2πm/(qB)."
 },
 {
  "id": "c-q44",
  "set": "topic",
  "topic": "m4",
  "card0": false,
  "shuffle": true,
  "q": "A charged particle moves in a circle in a uniform magnetic field. Its speed is doubled. The period of rotation",
  "options": [
   "remains the same",
   "doubles",
   "is reduced by half",
   "increases four times",
   "is reduced by a factor of four"
  ],
  "answer": 0,
  "why": "T = 2πm/qB has no speed in it. The radius doubles.",
  "tip": "Magnetic force is perpendicular to v, so speed stays constant. r = mv/(qB), T = 2πm/(qB)."
 },
 {
  "id": "c-q45",
  "set": "topic",
  "topic": "m4",
  "card0": false,
  "shuffle": true,
  "q": "An electron moves toward the top of the page. The magnetic field points to the right. The force on the electron is directed",
  "options": [
   "out of the page",
   "into the page",
   "to the left",
   "to the right",
   "toward the bottom of the page"
  ],
  "answer": 0,
  "why": "v × B points into the page, but the electron is negative, so flip it.",
  "tip": "Magnetic force is perpendicular to v, so speed stays constant. r = mv/(qB), T = 2πm/(qB)."
 },
 {
  "id": "c-q46",
  "set": "topic",
  "topic": "m5",
  "card0": false,
  "shuffle": true,
  "q": "The Hall voltage appears in the direction",
  "options": [
   "perpendicular to both the current and the magnetic field",
   "parallel to the current",
   "parallel to the magnetic field",
   "opposite to the current",
   "at 45° to the current"
  ],
  "answer": 0,
  "why": "This is the definition of the Hall effect.",
  "tip": "Hall: qE<sub>H</sub> = qv<sub>dB</sub>; V<sub>H</sub> = IB/(nqt). The sign shows the carrier sign."
 },
 {
  "id": "c-q47",
  "set": "topic",
  "topic": "m5",
  "card0": false,
  "shuffle": true,
  "q": "The sign of the Hall voltage allows us to determine",
  "options": [
   "the sign of the charge carriers",
   "the mass of the electron",
   "the resistance of the conductor",
   "the speed of light",
   "the thickness of the conductor"
  ],
  "answer": 0,
  "why": "Look at whether point c is higher or lower in potential than point a.",
  "tip": "Hall: qE<sub>H</sub> = qv<sub>dB</sub>; V<sub>H</sub> = IB/(nqt). The sign shows the carrier sign."
 },
 {
  "id": "c-q48",
  "set": "topic",
  "topic": "m6",
  "card0": false,
  "shuffle": true,
  "q": "According to the Biot–Savart law, the magnitude of dB is proportional to",
  "options": [
   "$\\frac{I\\,ds\\,\\sin\\theta}{r^2}$",
   "$\\frac{I\\,ds\\,\\cos\\theta}{r^2}$",
   "$\\frac{I\\,ds\\,\\sin\\theta}{r}$",
   "$\\frac{I^2\\,ds}{r^2}$",
   "$I\\,ds\\,r^2\\sin\\theta$"
  ],
  "answer": 0,
  "why": "The cross product gives the sine, and r² is below.",
  "tip": "dB = (μ₀/4π) I dl × r̂/r². Infinite wire: B = μ₀I/(2πa)."
 },
 {
  "id": "c-q49",
  "set": "topic",
  "topic": "m7",
  "card0": false,
  "shuffle": true,
  "q": "Two long parallel wires carry currents in the same direction. They",
  "options": [
   "attract each other",
   "repel each other",
   "do not interact",
   "rotate around each other",
   "create zero field everywhere"
  ],
  "answer": 0,
  "why": "Parallel currents attract.",
  "tip": "B = μ₀I/(2πr). Parallel currents in the same direction attract."
 },
 {
  "id": "c-q50",
  "set": "topic",
  "topic": "m7",
  "card0": false,
  "shuffle": true,
  "q": "The distance from a long straight wire is doubled. The magnetic field",
  "options": [
   "is reduced by half",
   "is reduced by a factor of four",
   "doubles",
   "remains the same",
   "is reduced by a factor of eight"
  ],
  "answer": 0,
  "why": "B = μ₀I/2πa: a is not squared.",
  "tip": "B = μ₀I/(2πr). Parallel currents in the same direction attract."
 },
 {
  "id": "c-q51",
  "set": "topic",
  "topic": "m8",
  "card0": false,
  "shuffle": true,
  "q": "What is the most effective way to increase the magnetic field inside a long solenoid?",
  "options": [
   "Add one more layer of current-carrying wire",
   "Double its length with the same turns per unit length",
   "Reduce its radius by half with the same turns per unit length",
   "Double its radius with the same turns per unit length",
   "Replace the wire with a thicker one at the same n and I"
  ],
  "answer": 0,
  "why": "B = μ₀nI: a second layer doubles n. Length and radius are not in the formula.",
  "tip": "Ampère: ∮B·dl = μ₀I<sub>enc</sub>. Solenoid: B = μ₀nI. Flux: Φ<sub>B</sub> = BA cosθ."
 },
 {
  "id": "c-q52",
  "set": "topic",
  "topic": "m8",
  "card0": false,
  "shuffle": true,
  "q": "The unit of magnetic flux is",
  "options": [
   "weber",
   "tesla",
   "henry",
   "farad",
   "ampere per meter"
  ],
  "answer": 0,
  "why": "1 Wb = 1 T·m².",
  "tip": "Ampère: ∮B·dl = μ₀I<sub>enc</sub>. Solenoid: B = μ₀nI. Flux: Φ<sub>B</sub> = BA cosθ."
 },
 {
  "id": "c-q53",
  "set": "topic",
  "topic": "m9",
  "card0": false,
  "shuffle": true,
  "q": "The net magnetic flux through any closed surface is zero because",
  "options": [
   "there are no magnetic monopoles",
   "there are no electric charges",
   "the field is always uniform",
   "the current is always zero",
   "the surface has no area"
  ],
  "answer": 0,
  "why": "Lines of B are closed. They have no start and no end.",
  "tip": "No monopoles → ∮B·dA = 0. A changing E flux acts as displacement current."
 },
 {
  "id": "c-q54",
  "set": "topic",
  "topic": "m9",
  "card0": false,
  "shuffle": true,
  "q": "A capacitor is discharging. In the region between its plates there is",
  "options": [
   "displacement current but no conduction current",
   "conduction current but no displacement current",
   "both conduction and displacement current",
   "no current of any type",
   "only eddy current"
  ],
  "answer": 0,
  "why": "No charge crosses the gap, but the electric field changes.",
  "tip": "No monopoles → ∮B·dA = 0. A changing E flux acts as displacement current."
 },
 {
  "id": "c-q55",
  "set": "topic",
  "topic": "m10",
  "card0": false,
  "shuffle": true,
  "q": "A circular loop is held perpendicular to a uniform field. Which action will NOT induce a current?",
  "options": [
   "Moving it along the field lines without rotation",
   "Crushing the loop",
   "Rotating it about an axis perpendicular to the field",
   "Pulling the loop out of the field",
   "Increasing the magnitude of the field"
  ],
  "answer": 0,
  "why": "The flux BA cos θ does not change, so there is no emf.",
  "tip": "Faraday: |ℰ| = N|ΔΦ/Δt|. Lenz: the induced B opposes the change."
 },
 {
  "id": "c-q56",
  "set": "topic",
  "topic": "m10",
  "card0": false,
  "shuffle": true,
  "q": "The minus sign in Faraday’s law expresses",
  "options": [
   "Lenz’s law",
   "Ohm’s law",
   "Coulomb’s law",
   "Gauss’s law",
   "Ampere’s law"
  ],
  "answer": 0,
  "why": "The induced current works against the change of flux.",
  "tip": "Faraday: |ℰ| = N|ΔΦ/Δt|. Lenz: the induced B opposes the change."
 },
 {
  "id": "c-q57",
  "set": "topic",
  "topic": "m10",
  "card0": false,
  "shuffle": true,
  "q": "A bar is pulled along rails in a magnetic field. Its constant speed is doubled. The applied force and power become",
  "options": [
   "2F and 4P",
   "2F and 2P",
   "4F and 2P",
   "4F and 4P",
   "F and 2P"
  ],
  "answer": 0,
  "why": "F = B²l²v/R ~ v and P = Fv ~ v².",
  "tip": "Faraday: |ℰ| = N|ΔΦ/Δt|. Lenz: the induced B opposes the change."
 },
 {
  "id": "c-q58",
  "set": "topic",
  "topic": "m10",
  "card0": false,
  "shuffle": true,
  "q": "In an AC generator, which change does NOT increase the emf?",
  "options": [
   "Using a coil wire of lower resistance",
   "Spinning the coil faster",
   "Increasing the magnetic field",
   "Increasing the number of turns",
   "Increasing the area of the coil"
  ],
  "answer": 0,
  "why": "ℰ = NBAω sin ωt: resistance is not in it.",
  "tip": "Faraday: |ℰ| = N|ΔΦ/Δt|. Lenz: the induced B opposes the change."
 },
 {
  "id": "c-q59",
  "set": "topic",
  "topic": "m11",
  "card0": false,
  "shuffle": true,
  "q": "Transformer cores are laminated in order to",
  "options": [
   "reduce eddy currents",
   "increase eddy currents",
   "increase the mass of the core",
   "reduce the magnetic flux",
   "change the frequency"
  ],
  "answer": 0,
  "why": "Thin insulated layers raise the resistance on the path of the eddy currents.",
  "tip": "Eddy currents oppose motion and heat metal. Maxwell = four equations."
 },
 {
  "id": "c-q60",
  "set": "topic",
  "topic": "m11",
  "card0": false,
  "shuffle": true,
  "q": "Which of Maxwell’s equations describes an electric field created by a changing magnetic flux?",
  "options": [
   "$\\oint\\mathbf E\\cdot d\\mathbf s=-\\frac{d\\Phi_B}{dt}$",
   "$\\oint\\mathbf E\\cdot d\\mathbf A=\\frac q{\\epsilon_0}$",
   "$\\oint\\mathbf B\\cdot d\\mathbf A=0$",
   "$\\oint\\mathbf B\\cdot d\\mathbf s=\\mu_0I$",
   "$\\oint\\mathbf B\\cdot d\\mathbf s=\\epsilon_0\\mu_0\\frac{d\\Phi_E}{dt}$"
  ],
  "answer": 0,
  "why": "This is the general form of Faraday’s law.",
  "tip": "Eddy currents oppose motion and heat metal. Maxwell = four equations."
 },
 {
  "id": "c-q61",
  "set": "topic",
  "topic": "m12",
  "card0": false,
  "shuffle": true,
  "q": "In a series RL circuit the time constant is",
  "options": [
   "$L/R$",
   "$R/L$",
   "$RL$",
   "$1/\\sqrt{LR}$",
   "$L/R^2$"
  ],
  "answer": 0,
  "why": "After one τ the current reaches 63.2 % of its maximum.",
  "tip": "ℰ_L = −L dI/dt; solenoid L = μ₀n²Al; RL time constant τ = L/R."
 },
 {
  "id": "c-q62",
  "set": "topic",
  "topic": "m12",
  "card0": false,
  "shuffle": true,
  "q": "The number of turns of a solenoid is doubled at the same length and area. Its inductance",
  "options": [
   "increases four times",
   "doubles",
   "remains the same",
   "is reduced by half",
   "increases eight times"
  ],
  "answer": 0,
  "why": "L = μ₀N²A/l: N is squared.",
  "tip": "ℰ_L = −L dI/dt; solenoid L = μ₀n²Al; RL time constant τ = L/R."
 },
 {
  "id": "c-q63",
  "set": "topic",
  "topic": "m13",
  "card0": false,
  "shuffle": true,
  "q": "Which change increases the magnetic energy density inside a long solenoid?",
  "options": [
   "Increasing the current",
   "Increasing the cross-sectional area",
   "Increasing the length with the same n",
   "Decreasing the number of turns per unit length",
   "Decreasing the current"
  ],
  "answer": 0,
  "why": "u = B²/2μ₀ and B = μ₀nI, so only n and I matter.",
  "tip": "U = ½LI²; u_B = B²/(2μ₀); mutual emf ℰ₂ = −M dI₁/dt."
 },
 {
  "id": "c-q64",
  "set": "topic",
  "topic": "m13",
  "card0": false,
  "shuffle": true,
  "q": "Coil 1 is moved closer to coil 2. Their mutual inductance",
  "options": [
   "increases",
   "decreases",
   "is unaffected",
   "becomes zero",
   "changes sign"
  ],
  "answer": 0,
  "why": "More field lines of one coil pass through the other.",
  "tip": "U = ½LI²; u_B = B²/(2μ₀); mutual emf ℰ₂ = −M dI₁/dt."
 },
 {
  "id": "c-q65",
  "set": "topic",
  "topic": "m13",
  "card0": false,
  "shuffle": true,
  "q": "The current in an inductor is doubled. The stored energy",
  "options": [
   "increases four times",
   "doubles",
   "remains the same",
   "is reduced by half",
   "increases eight times"
  ],
  "answer": 0,
  "why": "U = LI²/2: I is squared.",
  "tip": "U = ½LI²; u_B = B²/(2μ₀); mutual emf ℰ₂ = −M dI₁/dt."
 },
 {
  "id": "c-q66",
  "set": "topic",
  "topic": "m14",
  "card0": false,
  "shuffle": true,
  "q": "In a purely inductive AC circuit the current",
  "options": [
   "lags behind the voltage by 90°",
   "leads the voltage by 90°",
   "is in phase with the voltage",
   "lags behind the voltage by 45°",
   "leads the voltage by 180°"
  ],
  "answer": 0,
  "why": "The coil slows down every change of the current.",
  "tip": "Inductor: voltage leads current 90° (X<sub>L</sub>=ωL). Capacitor: current leads voltage 90° (X<sub>C</sub>=1/ωC)."
 },
 {
  "id": "c-q67",
  "set": "topic",
  "topic": "m14",
  "card0": false,
  "shuffle": true,
  "q": "A lightbulb is connected in series with a capacitor to an AC source. It glows brightest at",
  "options": [
   "high frequencies",
   "low frequencies",
   "zero frequency",
   "the same at all frequencies",
   "frequencies below 1 Hz"
  ],
  "answer": 0,
  "why": "X<sub>C</sub> = 1/ωC falls when the frequency grows. With a coil the answer would be the opposite.",
  "tip": "Inductor: voltage leads current 90° (X<sub>L</sub>=ωL). Capacitor: current leads voltage 90° (X<sub>C</sub>=1/ωC)."
 },
 {
  "id": "c-q68",
  "set": "topic",
  "topic": "m14",
  "card0": false,
  "shuffle": true,
  "q": "The rms value of an alternating current with amplitude 10 A is about",
  "options": [
   "7.07 A",
   "14.1 A",
   "5.0 A",
   "10 A",
   "3.2 A"
  ],
  "answer": 0,
  "why": "0.707 · I_max.",
  "tip": "Inductor: voltage leads current 90° (X<sub>L</sub>=ωL). Capacitor: current leads voltage 90° (X<sub>C</sub>=1/ωC)."
 },
 {
  "id": "c-q69",
  "set": "topic",
  "topic": "m15",
  "card0": false,
  "shuffle": true,
  "q": "What is the impedance of a series RLC circuit at resonance?",
  "options": [
   "Equal to R",
   "Larger than R",
   "Less than R",
   "Zero",
   "Infinite"
  ],
  "answer": 0,
  "why": "X<sub>L</sub> = X<sub>C</sub> cancel, only R stays under the root.",
  "tip": "Series RLC: Z = √(R²+(X<sub>L</sub>−X<sub>C</sub>)²). Resonance: X<sub>L</sub>=X<sub>C</sub> → ω₀=1/√(LC)."
 },
 {
  "id": "c-q70",
  "set": "topic",
  "topic": "m15",
  "card0": false,
  "shuffle": true,
  "q": "In a series RLC circuit the inductive reactance is larger than the capacitive reactance. The current",
  "options": [
   "lags behind the applied voltage",
   "leads the applied voltage",
   "is in phase with the applied voltage",
   "is zero",
   "has its maximum value"
  ],
  "answer": 0,
  "why": "φ > 0, the circuit is more inductive.",
  "tip": "Series RLC: Z = √(R²+(X<sub>L</sub>−X<sub>C</sub>)²). Resonance: X<sub>L</sub>=X<sub>C</sub> → ω₀=1/√(LC)."
 },
 {
  "id": "c-q71",
  "set": "topic",
  "topic": "m15",
  "card0": false,
  "shuffle": true,
  "q": "The quantity cos φ in an AC circuit is called",
  "options": [
   "the power factor",
   "the quality factor",
   "the impedance",
   "the reactance",
   "the resonance frequency"
  ],
  "answer": 0,
  "why": "P = I V cos φ.",
  "tip": "Series RLC: Z = √(R²+(X<sub>L</sub>−X<sub>C</sub>)²). Resonance: X<sub>L</sub>=X<sub>C</sub> → ω₀=1/√(LC)."
 },
 {
  "id": "c-q72",
  "set": "topic",
  "topic": "m16",
  "card0": false,
  "shuffle": true,
  "q": "Electric power is transmitted at high voltage in order to",
  "options": [
   "reduce I²R losses in the wires",
   "increase the current in the wires",
   "increase the frequency",
   "convert AC to DC",
   "reduce the capacitance of the lines"
  ],
  "answer": 0,
  "why": "Same power with a smaller current means less loss.",
  "tip": "Vs/Vp = Ns/Np; Is/Ip = Np/Ns. High voltage → low current → low I²R loss."
 },
 {
  "id": "c-q73",
  "set": "topic",
  "topic": "m16",
  "card0": false,
  "shuffle": true,
  "q": "In a step-down transformer",
  "options": [
   "$N_2<N_1$",
   "$N_2>N_1$",
   "$N_2=N_1$",
   "there is only one winding",
   "the frequency decreases"
  ],
  "answer": 0,
  "why": "Fewer turns at the output give a lower voltage.",
  "tip": "Vs/Vp = Ns/Np; Is/Ip = Np/Ns. High voltage → low current → low I²R loss."
 },
 {
  "id": "c-q74",
  "set": "topic",
  "topic": "m16",
  "card0": false,
  "shuffle": true,
  "q": "The main element of a rectifier circuit is",
  "options": [
   "a diode",
   "an inductor",
   "a resistor",
   "a transformer",
   "a battery"
  ],
  "answer": 0,
  "why": "A diode conducts in one direction only.",
  "tip": "Vs/Vp = Ns/Np; Is/Ip = Np/Ns. High voltage → low current → low I²R loss."
 },
 {
  "id": "c-q75",
  "set": "topic",
  "topic": "m17",
  "card0": false,
  "shuffle": true,
  "q": "Electromagnetic waves are radiated by",
  "options": [
   "accelerating charges",
   "stationary charges",
   "steady currents",
   "charges moving with constant velocity",
   "neutral atoms at rest"
  ],
  "answer": 0,
  "why": "Charges at rest and steady currents do not radiate.",
  "tip": "EM waves: c = 1/√(μ₀ε₀), E⊥B, E₀=cB₀, I = E₀B₀/(2μ₀)."
 },
 {
  "id": "c-q76",
  "set": "topic",
  "topic": "m17",
  "card0": false,
  "shuffle": true,
  "q": "The intensity of radiation of an antenna is zero",
  "options": [
   "along the antenna’s axis",
   "in the plane perpendicular to the antenna",
   "at 45° to the antenna",
   "at a distance of one wavelength",
   "everywhere except the axis"
  ],
  "answer": 0,
  "why": "I ~ sin²θ/r², and on the axis θ = 0.",
  "tip": "EM waves: c = 1/√(μ₀ε₀), E⊥B, E₀=cB₀, I = E₀B₀/(2μ₀)."
 },
 {
  "id": "c-q77",
  "set": "topic",
  "topic": "m18",
  "card0": false,
  "shuffle": true,
  "q": "The phase difference between E and B in a plane electromagnetic wave is",
  "options": [
   "0°",
   "45°",
   "90°",
   "180°",
   "270°"
  ],
  "answer": 0,
  "why": "E and B oscillate in phase.",
  "tip": "E⊥B⊥v in phase; c=fλ. Spectrum low→high: radio, IR, visible, UV, X-rays, gamma."
 },
 {
  "id": "c-q78",
  "set": "topic",
  "topic": "m18",
  "card0": false,
  "shuffle": true,
  "q": "Electromagnetic waves with a frequency of the order of 10¹⁰ Hz have a wavelength of the order of",
  "options": [
   "centimeters",
   "kilometers",
   "meters",
   "micrometers",
   "nanometers"
  ],
  "answer": 0,
  "why": "λ = 3×10⁸/10¹⁰ = 0.03 m.",
  "tip": "E⊥B⊥v in phase; c=fλ. Spectrum low→high: radio, IR, visible, UV, X-rays, gamma."
 },
 {
  "id": "c-q79",
  "set": "topic",
  "topic": "m18",
  "card0": false,
  "shuffle": true,
  "q": "Which type of electromagnetic wave has the longest wavelength?",
  "options": [
   "Radio waves",
   "Infrared waves",
   "X-rays",
   "Visible light",
   "Gamma rays"
  ],
  "answer": 0,
  "why": "Radio waves go up to 10⁴ m.",
  "tip": "E⊥B⊥v in phase; c=fλ. Spectrum low→high: radio, IR, visible, UV, X-rays, gamma."
 },
 {
  "id": "c-q80",
  "set": "topic",
  "topic": "m18",
  "card0": false,
  "shuffle": true,
  "q": "The ratio of the magnitudes E/B in an electromagnetic wave equals",
  "options": [
   "the speed of light",
   "the wavelength",
   "the frequency",
   "the permittivity of free space",
   "Planck’s constant"
  ],
  "answer": 0,
  "why": "E/B = c at every moment.",
  "tip": "E⊥B⊥v in phase; c=fλ. Spectrum low→high: radio, IR, visible, UV, X-rays, gamma."
 },
 {
  "id": "c-q81",
  "set": "card0",
  "topic": "e6",
  "card0": true,
  "shuffle": true,
  "q": "A parallel plate capacitor is connected to a battery. What happens to the capacitance if the plate separation is doubled while keeping the charge constant?",
  "options": [
   "It is reduced by half",
   "It remains the same",
   "It doubles",
   "It is reduced by a factor of four",
   "It increases four times"
  ],
  "answer": 0,
  "why": "C = ε₀A/d, so the answer is C. The charge and the battery do not change the capacitance.",
  "tip": "C = ε₀A/d. Capacitance depends on geometry, not on Q or V."
 },
 {
  "id": "c-q82",
  "set": "card0",
  "topic": "e15",
  "card0": true,
  "shuffle": true,
  "q": "The power dissipated by a resistor is given by which of the following formulas?",
  "options": [
   "$P=IV$",
   "$P=V/I$",
   "$P=IR^2$",
   "$P=V^2/I$",
   "$P=I^2/V$"
  ],
  "answer": 0,
  "why": "The answer is A. Careful: option C has R squared, but the right formula is I²R.",
  "tip": "R = ρL/A; J = σE. Metals: R rises with T; semiconductors: R falls."
 },
 {
  "id": "c-q83",
  "set": "card0",
  "topic": "m15",
  "card0": true,
  "shuffle": true,
  "q": "A series RLC circuit has R = 50 Ω, L = 0.2 H, and C = 100 μF. What is the resonant angular frequency ω₀?",
  "options": [
   "707 rad/s",
   "50 rad/s",
   "100 rad/s",
   "500 rad/s",
   "1000 rad/s"
  ],
  "answer": 0,
  "why": "The card has a typo. ω₀ = 1/√(LC) = 1/√(0.2·10⁻⁴) = 224 rad/s, and there is no such option. You get 707 rad/s with L = 0.02 H, so the key is probably D. On the exam, write your calculation next to it and tell the teacher.",
  "tip": "Series RLC: Z = √(R²+(X<sub>L</sub>−X<sub>C</sub>)²). Resonance: X<sub>L</sub>=X<sub>C</sub> → ω₀=1/√(LC)."
 },
 {
  "id": "c-q84",
  "set": "card0",
  "topic": "m4",
  "card0": true,
  "shuffle": true,
  "q": "A charged particle moves through a uniform magnetic field. Which of the following statements is always true?",
  "options": [
   "The magnetic force is zero if the particle is stationary.",
   "The magnetic force does work on the particle.",
   "The magnetic field changes the speed of the particle.",
   "The direction of the magnetic force is parallel to the field.",
   "The magnetic field causes the particle to lose energy."
  ],
  "answer": 0,
  "why": "The answer is C. F = qvB sin θ, so with v = 0 there is no force. The force is ⊥ to the velocity, so it does no work.",
  "tip": "Magnetic force is perpendicular to v, so speed stays constant. r = mv/(qB), T = 2πm/(qB)."
 },
 {
  "id": "c-q85",
  "set": "card0",
  "topic": "m15",
  "card0": true,
  "shuffle": true,
  "q": "In a series RLC circuit at resonance, which of the following statements is correct?",
  "options": [
   "The voltage across the inductor equals the voltage across the capacitor (in magnitude).",
   "The impedance is maximum.",
   "The current lags behind the voltage.",
   "The power factor is zero.",
   "The current is zero."
  ],
  "answer": 0,
  "why": "The answer is D. X<sub>L</sub> = X<sub>C</sub> and the current is the same, so I·X<sub>L</sub> = I·X<sub>C</sub>.",
  "tip": "Series RLC: Z = √(R²+(X<sub>L</sub>−X<sub>C</sub>)²). Resonance: X<sub>L</sub>=X<sub>C</sub> → ω₀=1/√(LC)."
 },
 {
  "id": "c-x0",
  "set": "topic",
  "topic": "e1",
  "card0": false,
  "shuffle": true,
  "q": "During charging by induction, a negative rod is near a neutral sphere, the sphere is grounded, and the ground is then removed. The sphere is left",
  "options": [
   "positively charged",
   "negatively charged",
   "neutral",
   "charged only on its far side",
   "with the same charge as the rod"
  ],
  "answer": 0,
  "why": "The rod pushes electrons into the Earth, so the sphere has too few electrons.",
  "tip": "Sign logic: like charges repel; charge is quantized and conserved."
 },
 {
  "id": "c-x1",
  "set": "topic",
  "topic": "e1",
  "card0": false,
  "shuffle": true,
  "q": "The law of conservation of charge says that the net charge of an isolated system",
  "options": [
   "stays the same",
   "always equals zero",
   "grows with time",
   "depends on the speed of the charges",
   "decreases after each contact"
  ],
  "answer": 0,
  "why": "It is the same before and after any interaction. It does not have to be zero.",
  "tip": "Sign logic: like charges repel; charge is quantized and conserved."
 },
 {
  "id": "c-x2",
  "set": "topic",
  "topic": "e2",
  "card0": false,
  "shuffle": true,
  "q": "The charge of each of two particles is doubled and the distance stays the same. The force between them",
  "options": [
   "increases four times",
   "doubles",
   "stays the same",
   "increases eight times",
   "is reduced by half"
  ],
  "answer": 0,
  "why": "F ~ q₁q₂, and 2 · 2 = 4.",
  "tip": "Use F ∝ q₁q₂/r² and E = F/q. Compare only the factor that changes."
 },
 {
  "id": "c-x3",
  "set": "topic",
  "topic": "e2",
  "card0": false,
  "shuffle": true,
  "q": "The force on a test charge of 2 μC is 0.01 N. The electric field at this point is",
  "options": [
   "5000 N/C",
   "0.02 N/C",
   "200 N/C",
   "0.005 N/C",
   "20 000 N/C"
  ],
  "answer": 0,
  "why": "E = F/q = 0.01/(2×10⁻⁶) = 5000 N/C.",
  "tip": "Use F ∝ q₁q₂/r² and E = F/q. Compare only the factor that changes."
 },
 {
  "id": "c-x4",
  "set": "topic",
  "topic": "e3",
  "card0": false,
  "shuffle": true,
  "q": "A rod of length 0.5 m carries a uniform charge of 10 μC. Its linear charge density is",
  "options": [
   "20 μC/m",
   "5 μC/m",
   "10.5 μC/m",
   "2 μC/m",
   "50 μC/m"
  ],
  "answer": 0,
  "why": "λ = Q/ℓ = 10/0.5 = 20 μC/m.",
  "tip": "Use λ=Q/L, σ=Q/A, ρ=Q/V. For a ring, symmetry cancels sideways E."
 },
 {
  "id": "c-x5",
  "set": "topic",
  "topic": "e3",
  "card0": false,
  "shuffle": true,
  "q": "Far from a charged ring (x ≫ a) its field is the same as the field of",
  "options": [
   "a point charge",
   "an infinite line",
   "an infinite plane",
   "a dipole",
   "a parallel-plate capacitor"
  ],
  "answer": 0,
  "why": "For x ≫ a the formula turns into kQ/x².",
  "tip": "Use λ=Q/L, σ=Q/A, ρ=Q/V. For a ring, symmetry cancels sideways E."
 },
 {
  "id": "c-x6",
  "set": "topic",
  "topic": "e3",
  "card0": false,
  "shuffle": true,
  "q": "Why is the field of a uniformly charged ring directed along its axis?",
  "options": [
   "The perpendicular parts cancel by symmetry",
   "The charges move along the axis",
   "The ring has no charge at its center",
   "The field is zero outside the ring",
   "The ring is a conductor"
  ],
  "answer": 0,
  "why": "Each segment has an opposite one that cancels its perpendicular part.",
  "tip": "Use λ=Q/L, σ=Q/A, ρ=Q/V. For a ring, symmetry cancels sideways E."
 },
 {
  "id": "c-x7",
  "set": "topic",
  "topic": "e4",
  "card0": false,
  "shuffle": true,
  "q": "Charges of +5 nC and −5 nC are inside a closed surface. The net electric flux through it is",
  "options": [
   "zero",
   "$10\\ \\text{nC}/\\epsilon_0$",
   "$5\\ \\text{nC}/\\epsilon_0$",
   "$-5\\ \\text{nC}/\\epsilon_0$",
   "impossible to find without the shape"
  ],
  "answer": 0,
  "why": "The net charge inside is zero. The field on the surface can still be nonzero.",
  "tip": "Gauss: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. Only enclosed charge matters."
 },
 {
  "id": "c-x8",
  "set": "topic",
  "topic": "e4",
  "card0": false,
  "shuffle": true,
  "q": "The unit of electric flux is",
  "options": [
   "N·m²/C",
   "N/C",
   "V/m²",
   "C/m²",
   "J/C"
  ],
  "answer": 0,
  "why": "Flux is field times area: (N/C)·m².",
  "tip": "Gauss: Φ<sub>E</sub> = q<sub>enc</sub>/ε₀. Only enclosed charge matters."
 },
 {
  "id": "c-x9",
  "set": "topic",
  "topic": "e5",
  "card0": false,
  "shuffle": true,
  "q": "What is the electric potential at a distance r from a point charge q (V = 0 at infinity)?",
  "options": [
   "$k_e\\frac{q}{r}$",
   "$k_e\\frac{q}{r^2}$",
   "$k_e\\frac{q^2}{r}$",
   "$k_eqr$",
   "$k_e\\frac{q}{2r}$"
  ],
  "answer": 0,
  "why": "Potential falls as 1/r, the field falls as 1/r².",
  "tip": "Positive charge falls to lower V. W_field = q(V_A − V_B)."
 },
 {
  "id": "c-x10",
  "set": "topic",
  "topic": "e6",
  "card0": false,
  "shuffle": true,
  "q": "A capacitor holds 24 μC at 12 V. Its capacitance is",
  "options": [
   "2 μF",
   "288 μF",
   "0.5 μF",
   "12 μF",
   "36 μF"
  ],
  "answer": 0,
  "why": "C = Q/V = 24/12 = 2 μF.",
  "tip": "C = ε₀A/d. Capacitance depends on geometry, not on Q or V."
 },
 {
  "id": "c-x11",
  "set": "topic",
  "topic": "e6",
  "card0": false,
  "shuffle": true,
  "q": "The electric field between the plates of a parallel-plate capacitor is",
  "options": [
   "uniform near the center and nonuniform near the edges",
   "uniform everywhere, also outside",
   "zero near the center",
   "strongest at the center only",
   "directed along the plates"
  ],
  "answer": 0,
  "why": "Near the edges the lines bend outward.",
  "tip": "C = ε₀A/d. Capacitance depends on geometry, not on Q or V."
 },
 {
  "id": "c-x12",
  "set": "topic",
  "topic": "e7",
  "card0": false,
  "shuffle": true,
  "q": "Capacitors of 3 μF and 6 μF are connected in series. The equivalent capacitance is",
  "options": [
   "2 μF",
   "9 μF",
   "4.5 μF",
   "18 μF",
   "0.5 μF"
  ],
  "answer": 0,
  "why": "1/C = 1/3 + 1/6 = 1/2, so C = 2 μF.",
  "tip": "Parallel C adds; series uses reciprocals. Series shares Q; parallel shares V."
 },
 {
  "id": "c-x13",
  "set": "topic",
  "topic": "e7",
  "card0": false,
  "shuffle": true,
  "q": "Capacitors connected in parallel always have the same",
  "options": [
   "voltage",
   "charge",
   "energy",
   "capacitance",
   "plate separation"
  ],
  "answer": 0,
  "why": "Parallel: V = V₁ = V₂.",
  "tip": "Parallel C adds; series uses reciprocals. Series shares Q; parallel shares V."
 },
 {
  "id": "c-x14",
  "set": "topic",
  "topic": "e8",
  "card0": false,
  "shuffle": true,
  "q": "A 2 μF capacitor is charged to 100 V. The stored energy is",
  "options": [
   "0.01 J",
   "0.02 J",
   "100 J",
   "0.0002 J",
   "1 J"
  ],
  "answer": 0,
  "why": "U = CV²/2 = 2×10⁻⁶ · 10⁴ / 2 = 0.01 J.",
  "tip": "U = ½CV² = Q²/(2C) = ½QV. At fixed V, U ∝ V²."
 },
 {
  "id": "c-x15",
  "set": "topic",
  "topic": "e8",
  "card0": false,
  "shuffle": true,
  "q": "The energy density of an electric field is proportional to",
  "options": [
   "$E^2$",
   "$E$",
   "$1/E$",
   "$\\sqrt E$",
   "$E^3$"
  ],
  "answer": 0,
  "why": "u = ½ε₀E².",
  "tip": "U = ½CV² = Q²/(2C) = ½QV. At fixed V, U ∝ V²."
 },
 {
  "id": "c-x16",
  "set": "topic",
  "topic": "e8",
  "card0": false,
  "shuffle": true,
  "q": "Where does the energy of a charged capacitor come from?",
  "options": [
   "From the work done to charge it",
   "From the mass of the plates",
   "From the heat of the dielectric",
   "From the Earth’s field",
   "From the resistance of the wires"
  ],
  "answer": 0,
  "why": "The work done in charging appears as potential energy U.",
  "tip": "U = ½CV² = Q²/(2C) = ½QV. At fixed V, U ∝ V²."
 },
 {
  "id": "c-x17",
  "set": "topic",
  "topic": "e9",
  "card0": false,
  "shuffle": true,
  "q": "Inside a polarized dielectric the induced electric field is directed",
  "options": [
   "opposite to the external field",
   "along the external field",
   "perpendicular to the external field",
   "in a random direction",
   "along the surface only"
  ],
  "answer": 0,
  "why": "That is why the total field inside is smaller.",
  "tip": "Dielectric: E = E₀/κ and C = κC₀, with κ > 1."
 },
 {
  "id": "c-x18",
  "set": "topic",
  "topic": "e9",
  "card0": false,
  "shuffle": true,
  "q": "What happens to a nonpolar molecule in an external electric field?",
  "options": [
   "Its charges separate and it gets an induced dipole moment",
   "It becomes an ion",
   "It loses all its electrons",
   "Nothing, only polar molecules react",
   "It moves to the positive plate"
  ],
  "answer": 0,
  "why": "The induced dipoles then align with the field.",
  "tip": "Dielectric: E = E₀/κ and C = κC₀, with κ > 1."
 },
 {
  "id": "c-x19",
  "set": "topic",
  "topic": "e9",
  "card0": false,
  "shuffle": true,
  "q": "The electric field in a vacuum is 600 V/m. In a dielectric with κ = 3 it becomes",
  "options": [
   "200 V/m",
   "1800 V/m",
   "600 V/m",
   "67 V/m",
   "603 V/m"
  ],
  "answer": 0,
  "why": "E = E₀/κ = 600/3.",
  "tip": "Dielectric: E = E₀/κ and C = κC₀, with κ > 1."
 },
 {
  "id": "c-x20",
  "set": "topic",
  "topic": "e10",
  "card0": false,
  "shuffle": true,
  "q": "A 4 μF air capacitor is filled with a dielectric with κ = 2.5. Its capacitance becomes",
  "options": [
   "10 μF",
   "1.6 μF",
   "6.5 μF",
   "4 μF",
   "25 μF"
  ],
  "answer": 0,
  "why": "C = κC₀ = 2.5 · 4.",
  "tip": "Q fixed → V drops κ times; V fixed → Q rises κ times."
 },
 {
  "id": "c-x21",
  "set": "topic",
  "topic": "e10",
  "card0": false,
  "shuffle": true,
  "q": "What limits how small the distance between capacitor plates can be?",
  "options": [
   "Electrical breakdown of the dielectric",
   "The resistance of the plates",
   "The mass of the dielectric",
   "The frequency of the current",
   "The color of the plates"
  ],
  "answer": 0,
  "why": "A smaller d gives a stronger field, and it must stay below the dielectric strength.",
  "tip": "Q fixed → V drops κ times; V fixed → Q rises κ times."
 },
 {
  "id": "c-x22",
  "set": "topic",
  "topic": "e10",
  "card0": false,
  "shuffle": true,
  "q": "The dielectric constant κ of a material is",
  "options": [
   "a dimensionless number greater than 1",
   "measured in farads",
   "measured in V/m",
   "a dimensionless number less than 1",
   "equal to the permittivity of free space"
  ],
  "answer": 0,
  "why": "ΔV < ΔV₀, so κ > 1. It has no unit.",
  "tip": "Q fixed → V drops κ times; V fixed → Q rises κ times."
 },
 {
  "id": "c-x23",
  "set": "topic",
  "topic": "e11",
  "card0": false,
  "shuffle": true,
  "q": "A charge of 30 C passes through a wire in 1 minute. The average current is",
  "options": [
   "0.5 A",
   "30 A",
   "1800 A",
   "2 A",
   "0.03 A"
  ],
  "answer": 0,
  "why": "I = ΔQ/Δt = 30/60 = 0.5 A.",
  "tip": "I = Δq/Δt; V = IR; emf is energy per charge (maximum battery voltage)."
 },
 {
  "id": "c-x24",
  "set": "topic",
  "topic": "e11",
  "card0": false,
  "shuffle": true,
  "q": "A resistor of 40 Ω is connected to 12 V. The current is",
  "options": [
   "0.3 A",
   "480 A",
   "3.3 A",
   "52 A",
   "0.03 A"
  ],
  "answer": 0,
  "why": "I = V/R = 12/40.",
  "tip": "I = Δq/Δt; V = IR; emf is energy per charge (maximum battery voltage)."
 },
 {
  "id": "c-x25",
  "set": "topic",
  "topic": "e11",
  "card0": false,
  "shuffle": true,
  "q": "Which device does NOT obey Ohm’s law?",
  "options": [
   "A semiconductor diode",
   "A copper wire",
   "A carbon resistor",
   "A nichrome heating wire",
   "A silver wire"
  ],
  "answer": 0,
  "why": "The V–I graph of a diode is not a straight line.",
  "tip": "I = Δq/Δt; V = IR; emf is energy per charge (maximum battery voltage)."
 },
 {
  "id": "c-x26",
  "set": "topic",
  "topic": "e12",
  "card0": false,
  "shuffle": true,
  "q": "A battery converts",
  "options": [
   "chemical energy into electric energy",
   "mechanical energy into electric energy",
   "electric energy into light",
   "heat into mechanical energy",
   "electric energy into mass"
  ],
  "answer": 0,
  "why": "Generators are the ones that use mechanical energy.",
  "tip": "Real battery: I = ℰ/(R+r), V<sub>terminal</sub> = ℰ − Ir."
 },
 {
  "id": "c-x27",
  "set": "topic",
  "topic": "e12",
  "card0": false,
  "shuffle": true,
  "q": "A battery with an emf of 9 V and internal resistance 0.5 Ω feeds a 4 Ω load. The current is",
  "options": [
   "2 A",
   "2.25 A",
   "18 A",
   "1.8 A",
   "4.5 A"
  ],
  "answer": 0,
  "why": "I = ℰ/(R + r) = 9/4.5 = 2 A.",
  "tip": "Real battery: I = ℰ/(R+r), V<sub>terminal</sub> = ℰ − Ir."
 },
 {
  "id": "c-x28",
  "set": "topic",
  "topic": "e12",
  "card0": false,
  "shuffle": true,
  "q": "The power lost inside a battery with internal resistance r is",
  "options": [
   "$I^2r$",
   "$I\\mathcal E$",
   "$I^2R$",
   "$Ir$",
   "$\\mathcal E/r$"
  ],
  "answer": 0,
  "why": "Iℰ = I²R + I²r: the last term is lost inside.",
  "tip": "Real battery: I = ℰ/(R+r), V<sub>terminal</sub> = ℰ − Ir."
 },
 {
  "id": "c-x29",
  "set": "topic",
  "topic": "e13",
  "card0": false,
  "shuffle": true,
  "q": "Resistors of 10 Ω, 20 Ω and 30 Ω are connected in series. The total resistance is",
  "options": [
   "60 Ω",
   "5.5 Ω",
   "20 Ω",
   "30 Ω",
   "6000 Ω"
  ],
  "answer": 0,
  "why": "In series resistances add.",
  "tip": "Series R adds; parallel R uses reciprocals. P = IV = I²R = V²/R."
 },
 {
  "id": "c-x30",
  "set": "topic",
  "topic": "e13",
  "card0": false,
  "shuffle": true,
  "q": "Two identical resistors R are connected in parallel. The equivalent resistance is",
  "options": [
   "$R/2$",
   "$2R$",
   "$R$",
   "$R/4$",
   "$R^2$"
  ],
  "answer": 0,
  "why": "1/R + 1/R = 2/R, so the result is R/2.",
  "tip": "Series R adds; parallel R uses reciprocals. P = IV = I²R = V²/R."
 },
 {
  "id": "c-x31",
  "set": "topic",
  "topic": "e13",
  "card0": false,
  "shuffle": true,
  "q": "In a series circuit all resistors always have the same",
  "options": [
   "current",
   "voltage",
   "power",
   "resistance",
   "temperature"
  ],
  "answer": 0,
  "why": "The same charge passes through each of them in the same time.",
  "tip": "Series R adds; parallel R uses reciprocals. P = IV = I²R = V²/R."
 },
 {
  "id": "c-x32",
  "set": "topic",
  "topic": "e14",
  "card0": false,
  "shuffle": true,
  "q": "Kirchhoff’s loop rule states that around any closed loop",
  "options": [
   "the sum of potential differences is zero",
   "the sum of currents is zero",
   "all voltages are equal",
   "the current is zero",
   "the resistance is zero"
  ],
  "answer": 0,
  "why": "ΣΔV = 0. The sum of currents belongs to the junction rule.",
  "tip": "Junction: ΣI_in = ΣI_out. Loop: ΣΔV = 0."
 },
 {
  "id": "c-x33",
  "set": "topic",
  "topic": "e14",
  "card0": false,
  "shuffle": true,
  "q": "Silicon and germanium are",
  "options": [
   "semiconductors",
   "conductors",
   "insulators",
   "superconductors at room temperature",
   "electrolytes"
  ],
  "answer": 0,
  "why": "Their conductivity lies between conductors and insulators.",
  "tip": "Junction: ΣI_in = ΣI_out. Loop: ΣΔV = 0."
 },
 {
  "id": "c-x34",
  "set": "topic",
  "topic": "e15",
  "card0": false,
  "shuffle": true,
  "q": "Which statement describes a superconductor?",
  "options": [
   "Its resistivity is zero below the critical temperature",
   "Its resistivity is zero at any temperature",
   "Its resistivity grows below the critical temperature",
   "It is an insulator at low temperature",
   "It obeys Ohm’s law with a large R"
  ],
  "answer": 0,
  "why": "Below T_c the resistivity drops to zero.",
  "tip": "R = ρL/A; J = σE. Metals: R rises with T; semiconductors: R falls."
 },
 {
  "id": "c-x35",
  "set": "topic",
  "topic": "m1",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic force on a current-carrying wire is given by",
  "options": [
   "$\\mathbf F=I\\mathbf L\\times\\mathbf B$",
   "$\\mathbf F=I\\mathbf B\\times\\mathbf L$",
   "$\\mathbf F=q\\mathbf E$",
   "$F=IL/B$",
   "$F=ILB^2$"
  ],
  "answer": 0,
  "why": "The order matters: L first, then B.",
  "tip": "F = BIL sinθ, direction I L × B. In a uniform field use L from start to end."
 },
 {
  "id": "c-x36",
  "set": "topic",
  "topic": "m1",
  "card0": false,
  "shuffle": true,
  "q": "A wire of length 0.5 m with a current of 4 A is perpendicular to a field of 0.2 T. The force is",
  "options": [
   "0.4 N",
   "4 N",
   "0.04 N",
   "1.6 N",
   "10 N"
  ],
  "answer": 0,
  "why": "F = ILB = 4 · 0.5 · 0.2.",
  "tip": "F = BIL sinθ, direction I L × B. In a uniform field use L from start to end."
 },
 {
  "id": "c-x37",
  "set": "topic",
  "topic": "m1",
  "card0": false,
  "shuffle": true,
  "q": "A straight wire is parallel to a uniform magnetic field. The magnetic force on it is",
  "options": [
   "zero",
   "$ILB$",
   "$ILB/2$",
   "directed along the wire",
   "maximum"
  ],
  "answer": 0,
  "why": "sin 0° = 0.",
  "tip": "F = BIL sinθ, direction I L × B. In a uniform field use L from start to end."
 },
 {
  "id": "c-x38",
  "set": "topic",
  "topic": "m1",
  "card0": false,
  "shuffle": true,
  "q": "Why does a wire with current feel a force in a magnetic field?",
  "options": [
   "The field acts on the moving charges in the wire",
   "The wire becomes electrically charged",
   "The atoms of the wire are magnets",
   "The wire gets hot",
   "The Earth attracts the wire"
  ],
  "answer": 0,
  "why": "The current is many moving charges, and each one feels a force.",
  "tip": "F = BIL sinθ, direction I L × B. In a uniform field use L from start to end."
 },
 {
  "id": "c-x39",
  "set": "topic",
  "topic": "m2",
  "card0": false,
  "shuffle": true,
  "q": "The torque on a loop with current I and area A in a field B is",
  "options": [
   "$IAB\\sin\\theta$",
   "$IAB\\cos\\theta$",
   "$IA/B$",
   "$ILB\\sin\\theta$",
   "$I^2AB$"
  ],
  "answer": 0,
  "why": "θ is the angle between the area vector and B.",
  "tip": "Straight wire: F = BIL sinθ. Loop: net force 0, torque τ = NIAB sinθ."
 },
 {
  "id": "c-x40",
  "set": "topic",
  "topic": "m2",
  "card0": false,
  "shuffle": true,
  "q": "A loop of area 0.02 m² carries 5 A in a field of 0.1 T parallel to its plane. The torque is",
  "options": [
   "0.01 N·m",
   "0.1 N·m",
   "0",
   "0.001 N·m",
   "1 N·m"
  ],
  "answer": 0,
  "why": "The field is in the plane, so τ = IAB = 5 · 0.02 · 0.1.",
  "tip": "Straight wire: F = BIL sinθ. Loop: net force 0, torque τ = NIAB sinθ."
 },
 {
  "id": "c-x41",
  "set": "topic",
  "topic": "m2",
  "card0": false,
  "shuffle": true,
  "q": "The direction of the area vector of a loop is",
  "options": [
   "perpendicular to the plane of the loop",
   "along the current",
   "along the magnetic field",
   "toward the center of the loop",
   "parallel to the longest side"
  ],
  "answer": 0,
  "why": "Use the right-hand rule with the current.",
  "tip": "Straight wire: F = BIL sinθ. Loop: net force 0, torque τ = NIAB sinθ."
 },
 {
  "id": "c-x42",
  "set": "topic",
  "topic": "m3",
  "card0": false,
  "shuffle": true,
  "q": "You curl the fingers of your right hand along the current in a loop. Your thumb shows the direction of",
  "options": [
   "the magnetic moment",
   "the electric field",
   "the torque",
   "the force on the loop",
   "the drift velocity"
  ],
  "answer": 0,
  "why": "μ and A have the same direction.",
  "tip": "μ = NIA, normal by right-hand rule. U = −μB cosθ is lowest when aligned."
 },
 {
  "id": "c-x43",
  "set": "topic",
  "topic": "m3",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic moment of a loop with current 2 A and area 0.03 m² is",
  "options": [
   "0.06 A·m²",
   "0.015 A·m²",
   "66.7 A·m²",
   "0.6 A·m²",
   "0.03 A·m²"
  ],
  "answer": 0,
  "why": "μ = IA = 2 · 0.03.",
  "tip": "μ = NIA, normal by right-hand rule. U = −μB cosθ is lowest when aligned."
 },
 {
  "id": "c-x44",
  "set": "topic",
  "topic": "m3",
  "card0": false,
  "shuffle": true,
  "q": "The highest potential energy of a magnetic moment in a field is",
  "options": [
   "$+\\mu B$",
   "$-\\mu B$",
   "0",
   "$2\\mu B$",
   "$\\mu/B$"
  ],
  "answer": 0,
  "why": "It is reached when μ points opposite to B.",
  "tip": "μ = NIA, normal by right-hand rule. U = −μB cosθ is lowest when aligned."
 },
 {
  "id": "c-x45",
  "set": "topic",
  "topic": "m4",
  "card0": false,
  "shuffle": true,
  "q": "The radius of the circle of a charged particle in a magnetic field is",
  "options": [
   "$\\frac{mv}{qB}$",
   "$\\frac{qB}{mv}$",
   "$\\frac{mv^2}{qB}$",
   "$\\frac{qvB}{m}$",
   "$\\frac{mB}{qv}$"
  ],
  "answer": 0,
  "why": "From qvB = mv²/r.",
  "tip": "Magnetic force is perpendicular to v, so speed stays constant. r = mv/(qB), T = 2πm/(qB)."
 },
 {
  "id": "c-x46",
  "set": "topic",
  "topic": "m5",
  "card0": false,
  "shuffle": true,
  "q": "The Hall coefficient is equal to",
  "options": [
   "$\\frac1{nq}$",
   "$nq$",
   "$\\frac{n}{q}$",
   "$\\frac{IB}{t}$",
   "$nqv_d$"
  ],
  "answer": 0,
  "why": "It depends only on the carriers in the material.",
  "tip": "Hall: qE<sub>H</sub> = qv<sub>dB</sub>; V<sub>H</sub> = IB/(nqt). The sign shows the carrier sign."
 },
 {
  "id": "c-x47",
  "set": "topic",
  "topic": "m5",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic field in a Hall probe is doubled at the same current. The Hall voltage",
  "options": [
   "doubles",
   "stays the same",
   "is reduced by half",
   "increases four times",
   "becomes zero"
  ],
  "answer": 0,
  "why": "ΔV<sub>H</sub> = R_H·I·B/t is proportional to B. This is how the probe measures B.",
  "tip": "Hall: qE<sub>H</sub> = qv<sub>dB</sub>; V<sub>H</sub> = IB/(nqt). The sign shows the carrier sign."
 },
 {
  "id": "c-x48",
  "set": "topic",
  "topic": "m5",
  "card0": false,
  "shuffle": true,
  "q": "In the steady state of the Hall effect, the magnetic force on a carrier is balanced by",
  "options": [
   "the electric force of the Hall field",
   "gravity",
   "friction with atoms",
   "the force of the battery",
   "the centripetal force"
  ],
  "answer": 0,
  "why": "qv<sub>dB</sub> = qE<sub>H</sub>.",
  "tip": "Hall: qE<sub>H</sub> = qv<sub>dB</sub>; V<sub>H</sub> = IB/(nqt). The sign shows the carrier sign."
 },
 {
  "id": "c-x49",
  "set": "topic",
  "topic": "m6",
  "card0": false,
  "shuffle": true,
  "q": "In the Biot–Savart law the direction of dB is",
  "options": [
   "perpendicular to both ds and r̂",
   "along ds",
   "along r̂",
   "opposite to ds",
   "parallel to the plane of ds and r̂"
  ],
  "answer": 0,
  "why": "It is a cross product.",
  "tip": "dB = (μ₀/4π) I dl × r̂/r². Infinite wire: B = μ₀I/(2πa)."
 },
 {
  "id": "c-x50",
  "set": "topic",
  "topic": "m6",
  "card0": false,
  "shuffle": true,
  "q": "The value of μ₀, the permeability of free space, is",
  "options": [
   "$4\\pi\\times10^{-7}$ T·m/A",
   "$8.85\\times10^{-12}$ T·m/A",
   "$9\\times10^{9}$ T·m/A",
   "$1.6\\times10^{-19}$ T·m/A",
   "$3\\times10^{8}$ T·m/A"
  ],
  "answer": 0,
  "why": "You must know this one by heart.",
  "tip": "dB = (μ₀/4π) I dl × r̂/r². Infinite wire: B = μ₀I/(2πa)."
 },
 {
  "id": "c-x51",
  "set": "topic",
  "topic": "m6",
  "card0": false,
  "shuffle": true,
  "q": "A point lies exactly on the line of a straight current element, ahead of it. The field dB there is",
  "options": [
   "zero",
   "maximum",
   "directed along the wire",
   "infinite",
   "equal to the field at the side"
  ],
  "answer": 0,
  "why": "θ = 0, so sin θ = 0.",
  "tip": "dB = (μ₀/4π) I dl × r̂/r². Infinite wire: B = μ₀I/(2πa)."
 },
 {
  "id": "c-x52",
  "set": "topic",
  "topic": "m6",
  "card0": false,
  "shuffle": true,
  "q": "For an infinitely long wire, the angles in the thin wire formula are",
  "options": [
   "$\\theta_1=0,\\ \\theta_2=\\pi$",
   "$\\theta_1=0,\\ \\theta_2=0$",
   "$\\theta_1=\\pi/2,\\ \\theta_2=\\pi/2$",
   "$\\theta_1=0,\\ \\theta_2=\\pi/2$",
   "$\\theta_1=\\pi,\\ \\theta_2=2\\pi$"
  ],
  "answer": 0,
  "why": "Then cos θ₁ − cos θ₂ = 2 and B = μ₀I/2πa.",
  "tip": "dB = (μ₀/4π) I dl × r̂/r². Infinite wire: B = μ₀I/(2πa)."
 },
 {
  "id": "c-x53",
  "set": "topic",
  "topic": "m7",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic field lines around a long straight wire are",
  "options": [
   "circles around the wire",
   "straight lines along the wire",
   "radial lines from the wire",
   "parabolas",
   "spirals along the wire"
  ],
  "answer": 0,
  "why": "They are concentric with the wire and lie in planes perpendicular to it.",
  "tip": "B = μ₀I/(2πr). Parallel currents in the same direction attract."
 },
 {
  "id": "c-x54",
  "set": "topic",
  "topic": "m7",
  "card0": false,
  "shuffle": true,
  "q": "The currents in two parallel wires are both doubled. The force per unit length",
  "options": [
   "increases four times",
   "doubles",
   "stays the same",
   "is reduced by half",
   "increases eight times"
  ],
  "answer": 0,
  "why": "F/ℓ ~ I₁I₂.",
  "tip": "B = μ₀I/(2πr). Parallel currents in the same direction attract."
 },
 {
  "id": "c-x55",
  "set": "topic",
  "topic": "m7",
  "card0": false,
  "shuffle": true,
  "q": "What is the magnetic field 2 cm from a long wire with a current of 10 A?",
  "options": [
   "$1\\times10^{-4}$ T",
   "$1\\times10^{-6}$ T",
   "$5\\times10^{-4}$ T",
   "$2\\times10^{-7}$ T",
   "$1\\times10^{-2}$ T"
  ],
  "answer": 0,
  "why": "B = μ₀I/2πa = 2×10⁻⁷ · 10 / 0.02.",
  "tip": "B = μ₀I/(2πr). Parallel currents in the same direction attract."
 },
 {
  "id": "c-x56",
  "set": "topic",
  "topic": "m8",
  "card0": false,
  "shuffle": true,
  "q": "Ampere’s law is written as",
  "options": [
   "$\\oint\\mathbf B\\cdot d\\mathbf s=\\mu_0I$",
   "$\\oint\\mathbf B\\cdot d\\mathbf A=\\mu_0I$",
   "$\\oint\\mathbf E\\cdot d\\mathbf s=\\mu_0I$",
   "$\\oint\\mathbf B\\cdot d\\mathbf s=I/\\epsilon_0$",
   "$\\oint\\mathbf B\\cdot d\\mathbf s=0$"
  ],
  "answer": 0,
  "why": "A line integral along a closed path, not a surface integral.",
  "tip": "Ampère: ∮B·dl = μ₀I<sub>enc</sub>. Solenoid: B = μ₀nI. Flux: Φ<sub>B</sub> = BA cosθ."
 },
 {
  "id": "c-x57",
  "set": "topic",
  "topic": "m8",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic field outside an ideal solenoid is",
  "options": [
   "close to zero",
   "the same as inside",
   "twice the field inside",
   "directed in circles and very strong",
   "infinite"
  ],
  "answer": 0,
  "why": "Inside it is uniform, outside close to zero.",
  "tip": "Ampère: ∮B·dl = μ₀I<sub>enc</sub>. Solenoid: B = μ₀nI. Flux: Φ<sub>B</sub> = BA cosθ."
 },
 {
  "id": "c-x58",
  "set": "topic",
  "topic": "m8",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic flux through a flat surface is zero when the field is",
  "options": [
   "parallel to the surface",
   "perpendicular to the surface",
   "at 45° to the surface",
   "uniform",
   "stronger than 1 T"
  ],
  "answer": 0,
  "why": "Then the angle with the normal is 90°.",
  "tip": "Ampère: ∮B·dl = μ₀I<sub>enc</sub>. Solenoid: B = μ₀nI. Flux: Φ<sub>B</sub> = BA cosθ."
 },
 {
  "id": "c-x59",
  "set": "topic",
  "topic": "m9",
  "card0": false,
  "shuffle": true,
  "q": "The displacement current is defined as",
  "options": [
   "$\\epsilon_0\\frac{d\\Phi_E}{dt}$",
   "$\\mu_0\\frac{d\\Phi_B}{dt}$",
   "$\\mu_0\\frac{d\\Phi_E}{dt}$",
   "$\\epsilon_0\\Phi_E$",
   "$-\\frac{d\\Phi_B}{dt}$"
  ],
  "answer": 0,
  "why": "It comes from a changing electric flux.",
  "tip": "No monopoles → ∮B·dA = 0. A changing E flux acts as displacement current."
 },
 {
  "id": "c-x60",
  "set": "topic",
  "topic": "m9",
  "card0": false,
  "shuffle": true,
  "q": "Maxwell added the displacement current because Ampere’s law",
  "options": [
   "gave a contradiction for a charging capacitor",
   "did not work for a long wire",
   "did not include magnets",
   "was wrong for steady currents",
   "had the wrong unit"
  ],
  "answer": 0,
  "why": "Two surfaces with the same boundary gave two different answers.",
  "tip": "No monopoles → ∮B·dA = 0. A changing E flux acts as displacement current."
 },
 {
  "id": "c-x61",
  "set": "topic",
  "topic": "m9",
  "card0": false,
  "shuffle": true,
  "q": "The displacement current between the plates of a charging capacitor is",
  "options": [
   "equal to the conduction current in the wire",
   "always zero",
   "twice the current in the wire",
   "much smaller than the current in the wire",
   "opposite to the electric field"
  ],
  "answer": 0,
  "why": "I_d = dq/dt = I.",
  "tip": "No monopoles → ∮B·dA = 0. A changing E flux acts as displacement current."
 },
 {
  "id": "c-x62",
  "set": "topic",
  "topic": "m10",
  "card0": false,
  "shuffle": true,
  "q": "The magnetic flux through a loop changes from 0.6 Wb to 0.2 Wb in 0.1 s. The size of the average emf is",
  "options": [
   "4 V",
   "0.4 V",
   "8 V",
   "0.04 V",
   "2 V"
  ],
  "answer": 0,
  "why": "|ℰ| = ΔΦ/Δt = 0.4/0.1.",
  "tip": "Faraday: |ℰ| = N|ΔΦ/Δt|. Lenz: the induced B opposes the change."
 },
 {
  "id": "c-x63",
  "set": "topic",
  "topic": "m11",
  "card0": false,
  "shuffle": true,
  "q": "Eddy currents are used in",
  "options": [
   "magnetic brakes of trains",
   "electric batteries",
   "capacitors",
   "light diodes",
   "thermometers"
  ],
  "answer": 0,
  "why": "The currents create a field that opposes the motion.",
  "tip": "Eddy currents oppose motion and heat metal. Maxwell = four equations."
 },
 {
  "id": "c-x64",
  "set": "topic",
  "topic": "m11",
  "card0": false,
  "shuffle": true,
  "q": "Which equation says that magnetic monopoles do not exist?",
  "options": [
   "$\\oint\\mathbf B\\cdot d\\mathbf A=0$",
   "$\\oint\\mathbf E\\cdot d\\mathbf A=\\frac q{\\epsilon_0}$",
   "$\\oint\\mathbf E\\cdot d\\mathbf s=-\\frac{d\\Phi_B}{dt}$",
   "$\\oint\\mathbf B\\cdot d\\mathbf s=\\mu_0I$",
   "$\\mathbf F=q\\mathbf E$"
  ],
  "answer": 0,
  "why": "Gauss’s law in magnetism.",
  "tip": "Eddy currents oppose motion and heat metal. Maxwell = four equations."
 },
 {
  "id": "c-x65",
  "set": "topic",
  "topic": "m11",
  "card0": false,
  "shuffle": true,
  "q": "How many Maxwell’s equations are there?",
  "options": [
   "4",
   "2",
   "3",
   "5",
   "6"
  ],
  "answer": 0,
  "why": "Two Gauss’s laws, Faraday’s law and the Ampere–Maxwell law.",
  "tip": "Eddy currents oppose motion and heat metal. Maxwell = four equations."
 },
 {
  "id": "c-x66",
  "set": "topic",
  "topic": "m12",
  "card0": false,
  "shuffle": true,
  "q": "The current in a 0.5 H coil changes at 4 A/s. The size of the self-induced emf is",
  "options": [
   "2 V",
   "8 V",
   "0.125 V",
   "4.5 V",
   "0.5 V"
  ],
  "answer": 0,
  "why": "|ℰ| = L·dI/dt = 0.5 · 4.",
  "tip": "ℰ_L = −L dI/dt; solenoid L = μ₀n²Al; RL time constant τ = L/R."
 },
 {
  "id": "c-x67",
  "set": "topic",
  "topic": "m12",
  "card0": false,
  "shuffle": true,
  "q": "Right after the switch is closed in a series RL circuit, the current is",
  "options": [
   "zero",
   "$\\mathcal E/R$",
   "infinite",
   "$0.632\\,\\mathcal E/R$",
   "$\\mathcal E/L$"
  ],
  "answer": 0,
  "why": "The back emf does not let the current jump.",
  "tip": "ℰ_L = −L dI/dt; solenoid L = μ₀n²Al; RL time constant τ = L/R."
 },
 {
  "id": "c-x68",
  "set": "topic",
  "topic": "m12",
  "card0": false,
  "shuffle": true,
  "q": "The unit of inductance, the henry, is equal to",
  "options": [
   "V·s/A",
   "V·A/s",
   "A·s/V",
   "T·m",
   "J/C"
  ],
  "answer": 0,
  "why": "From ℰ = L·dI/dt.",
  "tip": "ℰ_L = −L dI/dt; solenoid L = μ₀n²Al; RL time constant τ = L/R."
 },
 {
  "id": "c-x69",
  "set": "topic",
  "topic": "m13",
  "card0": false,
  "shuffle": true,
  "q": "A 0.2 H inductor carries 3 A. The stored energy is",
  "options": [
   "0.9 J",
   "0.3 J",
   "1.8 J",
   "0.6 J",
   "9 J"
  ],
  "answer": 0,
  "why": "U = ½LI² = 0.5 · 0.2 · 9.",
  "tip": "U = ½LI²; u_B = B²/(2μ₀); mutual emf ℰ₂ = −M dI₁/dt."
 },
 {
  "id": "c-x70",
  "set": "topic",
  "topic": "m13",
  "card0": false,
  "shuffle": true,
  "q": "The energy density of a magnetic field is",
  "options": [
   "$\\frac{B^2}{2\\mu_0}$",
   "$\\frac{\\mu_0B^2}{2}$",
   "$\\frac{B}{2\\mu_0}$",
   "$\\frac12\\epsilon_0B^2$",
   "$\\frac{2\\mu_0}{B^2}$"
  ],
  "answer": 0,
  "why": "Compare it with ½ε₀E² for the electric field.",
  "tip": "U = ½LI²; u_B = B²/(2μ₀); mutual emf ℰ₂ = −M dI₁/dt."
 },
 {
  "id": "c-x71",
  "set": "topic",
  "topic": "m14",
  "card0": false,
  "shuffle": true,
  "q": "The angular frequency of the 50 Hz power network in Kazakhstan is about",
  "options": [
   "314 rad/s",
   "50 rad/s",
   "377 rad/s",
   "8 rad/s",
   "100 rad/s"
  ],
  "answer": 0,
  "why": "ω = 2πf = 6.28 · 50.",
  "tip": "Inductor: voltage leads current 90° (X<sub>L</sub>=ωL). Capacitor: current leads voltage 90° (X<sub>C</sub>=1/ωC)."
 },
 {
  "id": "c-x72",
  "set": "topic",
  "topic": "m14",
  "card0": false,
  "shuffle": true,
  "q": "The frequency of an AC source is doubled. The inductive reactance",
  "options": [
   "doubles",
   "is reduced by half",
   "stays the same",
   "increases four times",
   "becomes zero"
  ],
  "answer": 0,
  "why": "X<sub>L</sub> = 2πfL.",
  "tip": "Inductor: voltage leads current 90° (X<sub>L</sub>=ωL). Capacitor: current leads voltage 90° (X<sub>C</sub>=1/ωC)."
 },
 {
  "id": "c-x73",
  "set": "topic",
  "topic": "m16",
  "card0": false,
  "shuffle": true,
  "q": "An ideal transformer has 100 primary and 500 secondary turns. The input is 20 V. The output is",
  "options": [
   "100 V",
   "4 V",
   "20 V",
   "500 V",
   "2500 V"
  ],
  "answer": 0,
  "why": "V₂ = V₁·N₂/N₁ = 20 · 5.",
  "tip": "Vs/Vp = Ns/Np; Is/Ip = Np/Ns. High voltage → low current → low I²R loss."
 },
 {
  "id": "c-x74",
  "set": "topic",
  "topic": "m16",
  "card0": false,
  "shuffle": true,
  "q": "What does the filter capacitor do in a DC power supply?",
  "options": [
   "It smooths the pulses of current",
   "It increases the frequency",
   "It changes DC into AC",
   "It steps the voltage up",
   "It blocks all current"
  ],
  "answer": 0,
  "why": "It charges when the current rises and discharges when it falls.",
  "tip": "Vs/Vp = Ns/Np; Is/Ip = Np/Ns. High voltage → low current → low I²R loss."
 },
 {
  "id": "c-x75",
  "set": "topic",
  "topic": "m17",
  "card0": false,
  "shuffle": true,
  "q": "Who first generated and detected electromagnetic waves?",
  "options": [
   "Hertz",
   "Maxwell",
   "Faraday",
   "Ampere",
   "Coulomb"
  ],
  "answer": 0,
  "why": "Maxwell predicted them, Hertz proved it.",
  "tip": "EM waves: c = 1/√(μ₀ε₀), E⊥B, E₀=cB₀, I = E₀B₀/(2μ₀)."
 },
 {
  "id": "c-x76",
  "set": "topic",
  "topic": "m17",
  "card0": false,
  "shuffle": true,
  "q": "The Poynting vector shows",
  "options": [
   "the direction of energy flow of the wave",
   "the direction of the electric field",
   "the position of the antenna",
   "the phase of the wave",
   "the direction of the current"
  ],
  "answer": 0,
  "why": "It points outward from the antenna.",
  "tip": "EM waves: c = 1/√(μ₀ε₀), E⊥B, E₀=cB₀, I = E₀B₀/(2μ₀)."
 },
 {
  "id": "c-x77",
  "set": "topic",
  "topic": "m17",
  "card0": false,
  "shuffle": true,
  "q": "The length of each rod of the antenna in the lecture is equal to",
  "options": [
   "$\\lambda/4$",
   "$\\lambda$",
   "$2\\lambda$",
   "$\\lambda/2\\pi$",
   "$4\\lambda$"
  ],
  "answer": 0,
  "why": "Each rod is one quarter of the wavelength.",
  "tip": "EM waves: c = 1/√(μ₀ε₀), E⊥B, E₀=cB₀, I = E₀B₀/(2μ₀)."
 },
 {
  "id": "c-x78",
  "set": "topic",
  "topic": "m18",
  "card0": false,
  "shuffle": true,
  "q": "Which part of the spectrum is the main cause of sunburn?",
  "options": [
   "Ultraviolet",
   "Infrared",
   "Microwaves",
   "Radio waves",
   "Red light"
  ],
  "answer": 0,
  "why": "The Sun is an important source of UV.",
  "tip": "E⊥B⊥v in phase; c=fλ. Spectrum low→high: radio, IR, visible, UV, X-rays, gamma."
 },
 {
  "id": "act-3",
  "set": "actual",
  "topic": "e13",
  "shuffle": false,
  "q": "Two resistors connected in series (R1, R2) are connected to two resistors that are connected in parallel (R3, R4). The series-parallel combination is connected to a battery. Each resistor has a resistance of 10 Ω. The wires connecting the resistors and battery have negligible resistance. A current of 2 A runs through resistor R1. What is the voltage supplied by the voltage source?",
  "options": [
   "10 V",
   "20 V",
   "90 V",
   "0 V",
   "50 V"
  ],
  "answer": 4,
  "why": "R1 and R2 in series: R12 = 10 + 10 = 20 Ω. R3 and R4 in parallel: R34 = (10×10)/(10+10) = 5 Ω. The series pair and the parallel pair are in series: R_eq = 20 + 5 = 25 Ω. The 2 A through R1 is the total current, so V = I R_eq = 2 A × 25 Ω = 50 V.",
  "tip": "Series pair 20 Ω + parallel pair 5 Ω = 25 Ω; V = 2 A × 25 Ω = 50 V."
 },
 {
  "id": "act-4",
  "set": "actual",
  "topic": "e2",
  "shuffle": false,
  "q": "What is the net force and its direction that the charges at the vertices A and C of the right triangle ABC exert on the charge at vertex B? Figure: the right angle is at B, qA = +7 µC at A (left of B), qB = +2 µC at B, qC = −2 µC at C (below B), AB = 4 cm, BC = 2 cm.",
  "options": [
   "78 N",
   "90 N",
   "80×10² N",
   "1.20×10² N",
   "10×10² N"
  ],
  "answer": 3,
  "why": "From A (repulsive, to the right): F_A = k qA qB / AB² = 8.99×10⁹ × (7×10⁻⁶)(2×10⁻⁶) / (0.04)² = 78.7 N. From C (attractive, downward): F_C = k |qC| qB / BC² = 8.99×10⁹ × (2×10⁻⁶)(2×10⁻⁶) / (0.02)² = 89.9 N. The two forces are perpendicular, so F_net = √(78.7² + 89.9²) = 119.5 N ≈ 1.20×10² N, pointing to the right and downward (≈ 48.8° below the horizontal).",
  "tip": "78.7 N and 89.9 N are the two separate forces (distractors A and B). Add perpendicular vectors: √(78.7² + 89.9²) ≈ 120 N = 1.20×10² N."
 },
 {
  "id": "act-5",
  "set": "actual",
  "topic": "e4",
  "shuffle": false,
  "q": "A hollow conducting sphere of inner radius R1 = 0.2 m and outer radius R2 = 0.4 m carries a total charge of Q = +8 µC, which is distributed on its outer surface. A point charge q = −2 µC is placed at the center of the sphere. What is the electric field at a distance r = 0.3 m from the center of the sphere?",
  "options": [
   "1.2×10⁵ N/C outward",
   "1.2×10⁵ N/C inward",
   "2.4×10⁵ N/C inward",
   "0 N/C",
   "2.4×10⁵ N/C outward"
  ],
  "answer": 3,
  "why": "r = 0.3 m lies inside the conducting material of the shell (0.2 m < r < 0.4 m). In electrostatic equilibrium the electric field inside a conductor is zero: the free charges on the inner surface rearrange (+2 µC) to cancel the field of the −2 µC centre charge inside the metal, and the outer-surface charge only produces a field outside R2. So E = 0 N/C.",
  "tip": "Between R1 and R2 you are inside metal → E = 0. Do not plug r = 0.3 m into kq/r²: that works only in the cavity (r < 0.2 m) or outside (r > 0.4 m)."
 },
 {
  "id": "act-6",
  "set": "actual",
  "topic": "e7",
  "shuffle": false,
  "q": "Five capacitors are connected in series and parallel as shown: C1 = 9 µF is in series with a parallel block made of the series pair C2 = 6 µF, C3 = 6 µF in parallel with C4 = 6 µF; the combination is then in series with C5 = 9 µF, across a 12 V battery. Determine the electric charge in capacitor C5.",
  "options": [
   "60 µC",
   "32 µC",
   "3 µC",
   "36 µC",
   "24 µC"
  ],
  "answer": 3,
  "why": "C2 and C3 in series: C23 = (6×6)/(6+6) = 3 µF. In parallel with C4 = 6 µF: Cblock = 3 + 6 = 9 µF. Total: 1/C = 1/9 + 1/9 + 1/9 = 3/9, so C = 3 µF. Total charge Q = C V = 3 µF × 12 V = 36 µC. C1, the block and C5 are in series, so C5 carries the total charge: Q5 = 36 µC.",
  "tip": "C5 is in the main series line, so it gets the total charge: C_eq = 3 µF, Q = 3 µF × 12 V = 36 µC. (24 µC is the answer for the other 6/6/3/12/6 µF figure.)"
 },
 {
  "id": "act-7",
  "set": "actual",
  "topic": "e14",
  "shuffle": false,
  "q": "Find the first Kirchhoff’s rule:",
  "options": [
   "The sum of the currents entering any junction must equal the sum of the currents leaving that junction",
   "All of the above",
   "The sum of the potential differences across all the elements around any closed circuit loop must be zero",
   "There are ways in which resistors can be connected so that the circuits formed cannot be reduced to a single equivalent resistor",
   "None of the above"
  ],
  "answer": 0,
  "why": "The first Kirchhoff rule is the junction (node) rule: ΣI_in = ΣI_out at any junction, which is conservation of charge. The loop rule ΣΔV = 0 is the second rule (conservation of energy). Option D is a true statement about non-reducible circuits but is not a rule.",
  "tip": "First rule = junction (currents in = currents out); second rule = loop (voltages around a closed loop add to zero)."
 },
 {
  "id": "act-8",
  "set": "actual",
  "topic": "e13",
  "shuffle": false,
  "q": "Which of the following statements is false for resistors in parallel?",
  "options": [
   "The equivalent resistance of a parallel combination is found through reciprocal addition",
   "None of the above",
   "The potential differences across them are not the same",
   "The currents through them are not the same",
   "All of the above"
  ],
  "answer": 2,
  "why": "In parallel every resistor is connected across the same two nodes, so the potential differences across them ARE the same — statement C is false. Reciprocal addition (A) is true, and the currents can differ when the resistances differ (D is true). Because one statement is false, B and E are wrong.",
  "tip": "Parallel: same V, currents split. Series: same I, voltages split. The false claim is that parallel voltages are not the same."
 },
 {
  "id": "act-9",
  "set": "actual",
  "topic": "e8",
  "shuffle": false,
  "q": "Five identical capacitors with a capacitance of 20 µF are connected in series and parallel as shown: C1 and C2 in series form the top branch, C3 and C4 in series form the bottom branch; those two branches are in parallel, and the block is in series with C5, across a 6 V source. Determine the total energy stored in capacitor C5.",
  "options": [
   "0.18 J",
   "0.36 J",
   "0.09 J",
   "0.12 J",
   "0.48 J"
  ],
  "answer": 2,
  "why": "C1 and C2 in series: 20/2 = 10 µF; C3 and C4 in series: 20/2 = 10 µF; branches in parallel: 10 + 10 = 20 µF. This block and C5 (20 µF) are in series across 6 V, so they split the voltage equally: V5 = 3 V. Energy in C5 = ½ C5 V5² = ½ × 20×10⁻⁶ × 3² = 90×10⁻⁶ J = 90 µJ = 0.09 mJ. The midterm's choices are scaled ×1000 (µF read as mF), so the intended option is C, 0.09 J.",
  "tip": "C_eq = 10 µF → Q = 60 µC → V5 = 60/20 = 3 V. E5 = ½ × 20 µF × 3² = 90 µJ. Midterm key: C 0.09 J (unit slip)."
 },
 {
  "id": "guru-1",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Gurumuda figure: C1 = 6 µF is in series with a parallel block made of the series pair C2 = 6 µF, C3 = 3 µF and the series pair C4 = 12 µF, C5 = 6 µF. The network is across 12 V. Determine the charge on capacitor C5.",
  "options": [
   "24 µC",
   "36 µC",
   "60 µC",
   "12 µC",
   "4 µC"
  ],
  "answer": 0,
  "why": "C2–C3 in series: (6×3)/(6+3) = 2 µF. C4–C5 in series: (12×6)/(12+6) = 4 µF. Parallel block: 2 + 4 = 6 µF. Total: 1/C = 1/6 + 1/6 → C = 3 µF, Qtot = 3 × 12 = 36 µC. Block voltage = 36/6 = 6 V; the C4–C5 branch takes Q = 4 µF × 6 V = 24 µC, so Q5 = 24 µC.",
  "tip": "Reduce each series pair (2 µF, 4 µF), add in parallel (6 µF), then work back: V_block = 6 V → Q5 = 4 µF × 6 V = 24 µC."
 },
 {
  "id": "guru-2",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Same gurumuda network: C1 = 6 µF in series with a parallel block of (C2 = 6 µF, C3 = 3 µF in series) and (C4 = 12 µF, C5 = 6 µF in series), across 12 V. Determine the charge on capacitor C1.",
  "options": [
   "36 µC",
   "24 µC",
   "12 µC",
   "60 µC",
   "18 µC"
  ],
  "answer": 0,
  "why": "Block: C23 = 2 µF and C45 = 4 µF in parallel → 6 µF. Total: 1/C = 1/6 + 1/6 → C = 3 µF. Q_total = 3 µF × 12 V = 36 µC. C1 is in series with the whole block, so it carries the total charge: Q1 = 36 µC.",
  "tip": "C1 sits in the main line → Q1 = Q_total = C_eq × V = 3 µF × 12 V = 36 µC."
 },
 {
  "id": "guru-3",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Five identical 20 µF capacitors: C1 and C2 in series form the top branch, C3 and C4 in series form the bottom branch; both branches are in parallel, and that block is in series with C5, across a 6 V source. Determine the charge on capacitor C5.",
  "options": [
   "60 µC",
   "30 µC",
   "24 µC",
   "36 µC",
   "120 µC"
  ],
  "answer": 0,
  "why": "Each series branch: 20/2 = 10 µF. Branches in parallel: 10 + 10 = 20 µF. In series with C5 = 20 µF: C_eq = 10 µF. Q_total = C_eq V = 10 µF × 6 V = 60 µC. C5 is in series with the block, so Q5 = 60 µC and V5 = Q5/C5 = 60/20 = 3 V.",
  "tip": "C_eq = 10 µF → Q = 10 µF × 6 V = 60 µC; the whole series line (including C5) carries 60 µC."
 },
 {
  "id": "guru-4",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Same network: (C1–C2 series) in parallel with (C3–C4 series), then in series with C5; all five are 20 µF and the source is 6 V. What is the voltage across C5?",
  "options": [
   "6 V",
   "3 V",
   "1.5 V",
   "4.5 V",
   "2 V"
  ],
  "answer": 1,
  "why": "Equivalent: branch 10 µF, parallel block 20 µF, in series with C5 = 20 µF → C_eq = 10 µF. Q_total = 10 µF × 6 V = 60 µC, so Q5 = 60 µC and V5 = Q5/C5 = 60 µC / 20 µF = 3 V. (The block also takes 3 V, since it has the same 20 µF equivalent.)",
  "tip": "The 20 µF block and C5 = 20 µF are equal capacitors in series, so they split the 6 V equally: 3 V each."
 },
 {
  "id": "guru-5",
  "set": "guru",
  "topic": "e8",
  "shuffle": true,
  "q": "Same five 20 µF capacitors in the same network (two series branches in parallel, then in series with C5), across a 6 V source. Determine the energy stored in capacitor C5.",
  "options": [
   "0.09 mJ",
   "0.18 mJ",
   "0.36 mJ",
   "0.045 mJ",
   "0.18 J"
  ],
  "answer": 0,
  "why": "C_eq = 10 µF, Q_total = 60 µC, so Q5 = 60 µC and V5 = Q5/C5 = 3 V. E5 = ½ C5 V5² = ½ × 20×10⁻⁶ × 9 = 90×10⁻⁶ J = 90 µJ = 0.09 mJ. (The whole network stores 180 µJ = 0.18 mJ.)",
  "tip": "Use C5's own voltage (3 V), not 6 V: E5 = ½ × 20 µF × (3 V)² = 90 µJ = 0.09 mJ."
 },
 {
  "id": "guru-6",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Gurumuda figure: C1 = 9 µF is in series with a parallel block of (C2 = 6 µF in series with C3 = 6 µF) and C4 = 6 µF; the combination is in series with C5 = 9 µF, across 12 V. Determine the charge on capacitor C1.",
  "options": [
   "36 µC",
   "24 µC",
   "12 µC",
   "60 µC",
   "18 µC"
  ],
  "answer": 0,
  "why": "C2–C3 in series: 3 µF. With C4 in parallel: 3 + 6 = 9 µF. Total: 1/C = 1/9 + 1/9 + 1/9 → C = 3 µF. Q_total = 3 µF × 12 V = 36 µC. C1 is in the main series line, so Q1 = 36 µC.",
  "tip": "C_eq = 3 µF → Q_total = 3 µF × 12 V = 36 µC; C1 and C5 both sit in the main series line and get 36 µC."
 },
 {
  "id": "guru-7",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Same 9/6/6/6/9 µF network (C1 = C5 = 9 µF, C2 = C3 = C4 = 6 µF, 12 V). Determine the charge on capacitor C3.",
  "options": [
   "12 µC",
   "36 µC",
   "6 µC",
   "24 µC",
   "4 µC"
  ],
  "answer": 0,
  "why": "C23 = (6×6)/(6+6) = 3 µF; Cblock = 3 + 6 = 9 µF; C_eq = 3 µF; Q_total = 36 µC. V_block = Q_total/Cblock = 36/9 = 4 V. The C2–C3 series pair gets Q23 = C23 × V_block = 3 µF × 4 V = 12 µC, and C3 is in that series pair: Q3 = 12 µC.",
  "tip": "Work back: Q_total = 36 µC → V_block = 36/9 = 4 V → Q(C2–C3 pair) = 3 µF × 4 V = 12 µC."
 },
 {
  "id": "guru-8",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Same 9/6/6/6/9 µF network (C1 = C5 = 9 µF, C2 = C3 = C4 = 6 µF, 12 V). Determine the charge on capacitor C4.",
  "options": [
   "24 µC",
   "12 µC",
   "36 µC",
   "18 µC",
   "6 µC"
  ],
  "answer": 0,
  "why": "Cblock = 9 µF and Q_total = 36 µC, so V_block = 36/9 = 4 V. C4 is in parallel with the C2–C3 pair and has the full block voltage: Q4 = C4 × V_block = 6 µF × 4 V = 24 µC.",
  "tip": "C4 is across the whole parallel block at 4 V: Q4 = 6 µF × 4 V = 24 µC."
 },
 {
  "id": "guru-9",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Gurumuda figure: C1 = C2 = C3 = 3 µF are in series; that trio is in parallel with C4 = 2 µF; the combination is in series with C5 = 3 µF, across a 3 V source. Determine the total charge drawn from the source.",
  "options": [
   "4.5 µC",
   "9 µC",
   "3 µC",
   "1.5 µC",
   "13.5 µC"
  ],
  "answer": 0,
  "why": "C1–C2–C3 in series: 1/C123 = 1/3 + 1/3 + 1/3 = 1 → C123 = 1 µF. In parallel with C4 = 2 µF: 1 + 2 = 3 µF. In series with C5 = 3 µF: C_eq = 1.5 µF. Q_total = C_eq V = 1.5 µF × 3 V = 4.5 µC.",
  "tip": "Series trio 1 µF + 2 µF parallel = 3 µF; with C5 = 3 µF in series → 1.5 µF; Q = 1.5 µF × 3 V = 4.5 µC."
 },
 {
  "id": "guru-10",
  "set": "guru",
  "topic": "e8",
  "shuffle": true,
  "q": "Gurumuda figure: C2 = 1 µF and C3 = 2 µF are in parallel; that pair is in series with C1 = 3 µF and C4 = 6 µF; the resulting block is in parallel with C5 = 4 µF, across a 5 V source. Determine the total electrical energy stored in the network.",
  "options": [
   "65 µJ",
   "130 µJ",
   "32.5 µJ",
   "260 µJ",
   "650 µJ"
  ],
  "answer": 0,
  "why": "C2 || C3 = 1 + 2 = 3 µF. In series with C1 = 3 µF and C4 = 6 µF: 1/CB = 1/3 + 1/3 + 1/6 = 5/6 → CB = 1.2 µF. In parallel with C5 = 4 µF: C = 5.2 µF. Energy = ½ C V² = ½ × 5.2×10⁻⁶ × 5² = 65×10⁻⁶ J = 65 µJ.",
  "tip": "C2 || C3 = 3 µF → series with 3 µF and 6 µF gives 1.2 µF → +4 µF parallel = 5.2 µF → E = ½ × 5.2 µF × 25 = 65 µJ."
 },
 {
  "id": "guru-11",
  "set": "guru",
  "topic": "e8",
  "shuffle": true,
  "q": "Gurumuda figure: C1 = 4 µF, C2 = 6 µF and C3 = 12 µF are in series; that trio is in parallel with the series pair C4 = C5 = 2 µF, across a 40 V source. Determine the total electrical energy stored in the network.",
  "options": [
   "2.4 mJ",
   "1.2 mJ",
   "4.8 mJ",
   "0.24 mJ",
   "24 mJ"
  ],
  "answer": 0,
  "why": "Series trio: 1/CA = 1/4 + 1/6 + 1/12 = 6/12 → CA = 2 µF. Series pair C4–C5: (2×2)/(2+2) = 1 µF. Parallel: C = 2 + 1 = 3 µF. Energy = ½ C V² = ½ × 3×10⁻⁶ × 40² = 2.4×10⁻³ J = 2.4 mJ.",
  "tip": "Trio → 2 µF, pair → 1 µF, parallel → 3 µF; E = ½ × 3 µF × 1600 = 2.4 mJ."
 },
 {
  "id": "guru-12",
  "set": "guru",
  "topic": "e7",
  "shuffle": true,
  "q": "Gurumuda figure: C1 = C2 = 3 µF are in parallel; that pair is in parallel with the series pair C3 = C4 = 4 µF and with C5 = 8 µF, across a 10 V source. Determine the total charge drawn from the source.",
  "options": [
   "160 µC",
   "80 µC",
   "16 µC",
   "40 µC",
   "10 µC"
  ],
  "answer": 0,
  "why": "C1 || C2 = 3 + 3 = 6 µF. C3–C4 in series: (4×4)/(4+4) = 2 µF. All three parts are in parallel with C5 = 8 µF: C = 6 + 2 + 8 = 16 µF. Q_total = C V = 16 µF × 10 V = 160 µC.",
  "tip": "Everything is in parallel: 6 + 2 + 8 = 16 µF; Q = 16 µF × 10 V = 160 µC."
 }
];
