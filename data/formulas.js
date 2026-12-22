/* Formula flashcards — ordered by the exam tickets (E1–E15, then M1–M18).
   Each card: ticket id, short English/Russian name, LaTeX formula. */
window.FORMULA_CARDS = [
  /* ───────── 1.1 ELECTRICITY ───────── */
  { id: "E1-1", ticket: "E1", name: "Elementary charge", nameRu: "Элементарный заряд", latex: String.raw`q=Ne` },
  { id: "E1-2", ticket: "E1", name: "Elementary charge value", nameRu: "Значение элементарного заряда", latex: String.raw`e=1.602\times10^{-19}\ \mathrm{C}` },

  { id: "E2-1", ticket: "E2", name: "Coulomb’s law", nameRu: "Закон Кулона", latex: String.raw`F=k\frac{|q_1q_2|}{r^2}` },
  { id: "E2-2", ticket: "E2", name: "Electric field (force per charge)", nameRu: "Напряжённость поля (сила на заряд)", latex: String.raw`\vec{E}=\frac{\vec{F}}{q_0}` },
  { id: "E2-3", ticket: "E2", name: "Point charge field", nameRu: "Поле точечного заряда", latex: String.raw`E=k\frac{|q|}{r^2}` },

  { id: "E3-1", ticket: "E3", name: "Volume charge density", nameRu: "Объёмная плотность заряда", latex: String.raw`\rho=\frac{Q}{V}` },
  { id: "E3-2", ticket: "E3", name: "Surface charge density", nameRu: "Поверхностная плотность заряда", latex: String.raw`\sigma=\frac{Q}{A}` },
  { id: "E3-3", ticket: "E3", name: "Linear charge density", nameRu: "Линейная плотность заряда", latex: String.raw`\lambda=\frac{Q}{L}` },
  { id: "E3-4", ticket: "E3", name: "Field on a ring axis", nameRu: "Поле кольца на оси", latex: String.raw`E_{\text{axis}}=\frac{kQz}{(z^2+R^2)^{3/2}}` },
  { id: "E3-5", ticket: "E3", name: "Ring far from centre", nameRu: "Поле кольца вдали", latex: String.raw`E(z\gg R)\approx\frac{kQ}{z^2}` },

  { id: "E4-1", ticket: "E4", name: "Gauss’s law", nameRu: "Теорема Гаусса", latex: String.raw`\Phi_E=\oint \vec{E}\cdot d\vec{A}=\frac{q_{\text{enc}}}{\varepsilon_0}` },
  { id: "E4-2", ticket: "E4", name: "Electric flux (uniform field)", nameRu: "Поток поля (однородное поле)", latex: String.raw`\Phi_E=EA\cos\theta` },
  { id: "E4-3", ticket: "E4", name: "Permittivity of free space", nameRu: "Электрическая постоянная", latex: String.raw`\varepsilon_0\approx8.854\times10^{-12}\ \frac{\mathrm{C^2}}{\mathrm{N\,m^2}}` },

  { id: "E5-1", ticket: "E5", name: "Potential energy of two charges", nameRu: "Энергия двух зарядов", latex: String.raw`U=\frac{kq_1q_2}{r}` },
  { id: "E5-2", ticket: "E5", name: "Potential of a point charge", nameRu: "Потенциал точечного заряда", latex: String.raw`V=\frac{kQ}{r}` },
  { id: "E5-3", ticket: "E5", name: "Work of the electric field", nameRu: "Работа электрического поля", latex: String.raw`W_{\text{field}}=q(V_A-V_B)=-q\Delta V` },
  { id: "E5-4", ticket: "E5", name: "Unit of potential", nameRu: "Связь единиц: вольт", latex: String.raw`1\ \mathrm{V}=1\ \mathrm{J/C}` },

  { id: "E6-1", ticket: "E6", name: "Capacitance", nameRu: "Электроёмкость", latex: String.raw`C=\frac{Q}{V}` },
  { id: "E6-2", ticket: "E6", name: "Field between plates", nameRu: "Поле между обкладками", latex: String.raw`E=\frac{V}{d}` },
  { id: "E6-3", ticket: "E6", name: "Parallel-plate capacitor", nameRu: "Ёмкость плоского конденсатора", latex: String.raw`C=\frac{\varepsilon_0A}{d}` },
  { id: "E6-4", ticket: "E6", name: "Parallel-plate capacitor with dielectric", nameRu: "Ёмкость с диэлектриком", latex: String.raw`C=\kappa\frac{\varepsilon_0A}{d}` },

  { id: "E7-1", ticket: "E7", name: "Capacitors in parallel", nameRu: "Параллельное соединение конденсаторов", latex: String.raw`C_{\text{parallel}}=C_1+C_2+\cdots` },
  { id: "E7-2", ticket: "E7", name: "Capacitors in series", nameRu: "Последовательное соединение конденсаторов", latex: String.raw`\frac{1}{C_{\text{series}}}=\frac{1}{C_1}+\frac{1}{C_2}+\cdots` },
  { id: "E7-3", ticket: "E7", name: "Charge on a capacitor", nameRu: "Заряд конденсатора", latex: String.raw`Q=CV` },

  { id: "E8-1", ticket: "E8", name: "Energy of a charged capacitor (three forms)", nameRu: "Энергия конденсатора (три формулы)", latex: String.raw`U=\frac{Q^2}{2C}=\frac12CV^2=\frac12QV` },
  { id: "E8-2", ticket: "E8", name: "Electric field energy density", nameRu: "Плотность энергии поля", latex: String.raw`u_E=\frac12\varepsilon_0E^2` },

  { id: "E9-1", ticket: "E9", name: "Field in a dielectric", nameRu: "Поле в диэлектрике", latex: String.raw`E=\frac{E_0}{\kappa}` },
  { id: "E9-2", ticket: "E9", name: "Capacitance with dielectric", nameRu: "Ёмкость с диэлектриком", latex: String.raw`C=\kappa C_0` },
  { id: "E9-3", ticket: "E9", name: "Dielectric constant", nameRu: "Диэлектрическая проницаемость", latex: String.raw`\kappa=\varepsilon_r=\frac{\varepsilon}{\varepsilon_0}` },

  { id: "E10-1", ticket: "E10", name: "Charge fixed (battery disconnected)", nameRu: "Заряд фиксирован", latex: String.raw`V=\frac{V_0}{\kappa}` },
  { id: "E10-2", ticket: "E10", name: "Voltage fixed (battery connected)", nameRu: "Напряжение фиксировано", latex: String.raw`Q=\kappa Q_0` },
  { id: "E10-3", ticket: "E10", name: "Parallel-plate capacitor with dielectric", nameRu: "Ёмкость плоского конденсатора с диэлектриком", latex: String.raw`C=\kappa\varepsilon_0\frac{A}{d}` },

  { id: "E11-1", ticket: "E11", name: "Electric current", nameRu: "Электрический ток", latex: String.raw`I=\frac{\Delta q}{\Delta t}` },
  { id: "E11-2", ticket: "E11", name: "Ohm’s law", nameRu: "Закон Ома", latex: String.raw`V=IR` },
  { id: "E11-3", ticket: "E11", name: "Electromotive force", nameRu: "Электродвижущая сила", latex: String.raw`\mathcal{E}=\frac{W}{q}` },
  { id: "E11-4", ticket: "E11", name: "Terminal voltage", nameRu: "Напряжение на клеммах", latex: String.raw`V=\mathcal{E}-Ir` },

  { id: "E12-1", ticket: "E12", name: "Terminal voltage", nameRu: "Напряжение на клеммах", latex: String.raw`V=\mathcal{E}-Ir` },
  { id: "E12-2", ticket: "E12", name: "Current with internal resistance", nameRu: "Ток в цепи с внутренним сопротивлением", latex: String.raw`I=\frac{\mathcal{E}}{R+r}` },
  { id: "E12-3", ticket: "E12", name: "rms voltage", nameRu: "Действующее напряжение", latex: String.raw`V_{\text{rms}}=\frac{V_0}{\sqrt2}` },
  { id: "E12-4", ticket: "E12", name: "rms current", nameRu: "Действующий ток", latex: String.raw`I_{\text{rms}}=\frac{I_0}{\sqrt2}` },

  { id: "E13-1", ticket: "E13", name: "Resistors in series", nameRu: "Последовательное соединение резисторов", latex: String.raw`R_{\text{series}}=R_1+R_2+\cdots` },
  { id: "E13-2", ticket: "E13", name: "Resistors in parallel", nameRu: "Параллельное соединение резисторов", latex: String.raw`\frac{1}{R_{\text{parallel}}}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots` },
  { id: "E13-3", ticket: "E13", name: "Electric power", nameRu: "Мощность", latex: String.raw`P=IV=I^2R=\frac{V^2}{R}` },

  { id: "E14-1", ticket: "E14", name: "Junction rule", nameRu: "Правило узлов", latex: String.raw`\sum I_{\text{in}}=\sum I_{\text{out}}` },
  { id: "E14-2", ticket: "E14", name: "Loop rule", nameRu: "Правило контуров", latex: String.raw`\sum\Delta V=0` },
  { id: "E14-3", ticket: "E14", name: "Drift speed of electrons", nameRu: "Скорость дрейфа", latex: String.raw`v_d=\frac{I}{nAe}` },

  { id: "E15-1", ticket: "E15", name: "Resistance of a wire", nameRu: "Сопротивление проводника", latex: String.raw`R=\rho\frac{L}{A}` },
  { id: "E15-2", ticket: "E15", name: "Ohm’s law in differential form", nameRu: "Закон Ома в дифференциальной форме", latex: String.raw`\vec J=\sigma\vec E` },
  { id: "E15-3", ticket: "E15", name: "Conductivity", nameRu: "Проводимость", latex: String.raw`\sigma=\frac{1}{\rho}` },
  { id: "E15-4", ticket: "E15", name: "Resistance vs temperature", nameRu: "Зависимость от температуры", latex: String.raw`R=R_0[1+\alpha(T-T_0)]` },

  /* ───────── 1.2 MAGNETISM ───────── */
  { id: "M1-1", ticket: "M1", name: "Force on a current element", nameRu: "Сила на элемент тока", latex: String.raw`d\vec F=I\,d\vec l\times\vec B` },
  { id: "M1-2", ticket: "M1", name: "Force on a straight wire", nameRu: "Сила на прямой провод", latex: String.raw`F=BIL\sin\theta` },
  { id: "M1-3", ticket: "M1", name: "Curved wire in a uniform field", nameRu: "Изогнутый провод в однородном поле", latex: String.raw`\vec F=I\vec L\times\vec B` },

  { id: "M2-1", ticket: "M2", name: "Force on a straight wire", nameRu: "Сила на прямой провод", latex: String.raw`F=BIL\sin\theta` },
  { id: "M2-2", ticket: "M2", name: "Magnetic moment of a loop", nameRu: "Магнитный момент контура", latex: String.raw`\mu=NIA` },
  { id: "M2-3", ticket: "M2", name: "Torque on a current loop", nameRu: "Момент силы на контур", latex: String.raw`\tau=NIAB\sin\theta=\mu B\sin\theta` },
  { id: "M2-4", ticket: "M2", name: "Torque (vector form)", nameRu: "Момент силы (векторно)", latex: String.raw`\vec{\tau}=\vec{\mu}\times\vec{B}` },

  { id: "M3-1", ticket: "M3", name: "Magnetic moment", nameRu: "Магнитный момент", latex: String.raw`\mu=NIA` },
  { id: "M3-2", ticket: "M3", name: "Torque on a magnetic moment", nameRu: "Момент силы", latex: String.raw`\vec\tau=\vec\mu\times\vec B` },
  { id: "M3-3", ticket: "M3", name: "Potential energy of a magnetic moment", nameRu: "Энергия магнитного момента", latex: String.raw`U=-\vec\mu\cdot\vec B=-\mu B\cos\theta` },

  { id: "M4-1", ticket: "M4", name: "Lorentz force", nameRu: "Сила Лоренца", latex: String.raw`\vec F=q(\vec E+\vec v\times\vec B)` },
  { id: "M4-2", ticket: "M4", name: "Radius in a uniform magnetic field", nameRu: "Радиус орбиты", latex: String.raw`r=\frac{mv}{|q|B}` },
  { id: "M4-3", ticket: "M4", name: "Period in a uniform magnetic field", nameRu: "Период обращения", latex: String.raw`T=\frac{2\pi m}{|q|B}` },
  { id: "M4-4", ticket: "M4", name: "Velocity selector", nameRu: "Селектор скоростей", latex: String.raw`E=vB` },

  { id: "M5-1", ticket: "M5", name: "Hall balance condition", nameRu: "Баланс сил в эффекте Холла", latex: String.raw`qE_H=qv_dB` },
  { id: "M5-2", ticket: "M5", name: "Hall voltage", nameRu: "Холловское напряжение", latex: String.raw`V_H=\frac{IB}{nqt}` },
  { id: "M5-3", ticket: "M5", name: "Hall constant", nameRu: "Постоянная Холла", latex: String.raw`R_H=\frac{1}{nq}` },
  { id: "M5-4", ticket: "M5", name: "Carrier density", nameRu: "Концентрация носителей", latex: String.raw`n=\frac{IB}{q\,t\,V_H}` },

  { id: "M6-1", ticket: "M6", name: "Biot–Savart law", nameRu: "Закон Био – Савара", latex: String.raw`d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}` },
  { id: "M6-2", ticket: "M6", name: "Infinite straight wire", nameRu: "Бесконечный провод", latex: String.raw`B=\frac{\mu_0I}{2\pi a}` },
  { id: "M6-3", ticket: "M6", name: "End of a semi-infinite wire", nameRu: "Конец полубесконечного провода", latex: String.raw`B=\frac{\mu_0I}{4\pi a}` },

  { id: "M7-1", ticket: "M7", name: "Field of a long straight wire", nameRu: "Поле длинного провода", latex: String.raw`B=\frac{\mu_0I}{2\pi r}` },
  { id: "M7-2", ticket: "M7", name: "Force between parallel wires", nameRu: "Сила между параллельными проводами", latex: String.raw`\frac{F}{L}=\frac{\mu_0I_1I_2}{2\pi d}` },

  { id: "M8-1", ticket: "M8", name: "Ampère’s law", nameRu: "Закон Ампера", latex: String.raw`\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}` },
  { id: "M8-2", ticket: "M8", name: "Field inside a uniform wire", nameRu: "Поле внутри провода", latex: String.raw`B=\frac{\mu_0Ir}{2\pi R^2}` },
  { id: "M8-3", ticket: "M8", name: "Solenoid field", nameRu: "Поле соленоида", latex: String.raw`B=\mu_0nI=\frac{\mu_0NI}{L}` },
  { id: "M8-4", ticket: "M8", name: "Magnetic flux", nameRu: "Магнитный поток", latex: String.raw`\Phi_B=BA\cos\theta` },

  { id: "M9-1", ticket: "M9", name: "Gauss’s law in magnetism", nameRu: "Теорема Гаусса для магнетизма", latex: String.raw`\oint\vec B\cdot d\vec A=0` },
  { id: "M9-2", ticket: "M9", name: "Displacement current", nameRu: "Ток смещения", latex: String.raw`I_d=\varepsilon_0\frac{d\Phi_E}{dt}` },
  { id: "M9-3", ticket: "M9", name: "Ampère–Maxwell law", nameRu: "Закон Ампера – Максвелла", latex: String.raw`\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\frac{d\Phi_E}{dt}` },

  { id: "M10-1", ticket: "M10", name: "Faraday’s law of induction", nameRu: "Закон Фарадея", latex: String.raw`\mathcal E=-N\frac{d\Phi_B}{dt}` },
  { id: "M10-2", ticket: "M10", name: "Magnetic flux", nameRu: "Магнитный поток", latex: String.raw`\Phi_B=BA\cos\theta` },
  { id: "M10-3", ticket: "M10", name: "Motional emf", nameRu: "ЭДС движения", latex: String.raw`\mathcal E=BLv` },
  { id: "M10-4", ticket: "M10", name: "General form of Faraday’s law", nameRu: "Общая форма закона Фарадея", latex: String.raw`\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}` },

  { id: "M11-1", ticket: "M11", name: "Maxwell 1: Gauss’s law for E", nameRu: "Теорема Гаусса для поля E", latex: String.raw`\oint\vec E\cdot d\vec A=\frac{q_{\text{enc}}}{\varepsilon_0}` },
  { id: "M11-2", ticket: "M11", name: "Maxwell 2: Gauss’s law for B", nameRu: "Теорема Гаусса для поля B", latex: String.raw`\oint\vec B\cdot d\vec A=0` },
  { id: "M11-3", ticket: "M11", name: "Maxwell 3: Faraday’s law", nameRu: "Закон Фарадея", latex: String.raw`\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}` },
  { id: "M11-4", ticket: "M11", name: "Maxwell 4: Ampère–Maxwell law", nameRu: "Закон Ампера – Максвелла", latex: String.raw`\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0\frac{d\Phi_E}{dt}` },

  { id: "M12-1", ticket: "M12", name: "Self-inductance", nameRu: "Индуктивность", latex: String.raw`L=\frac{N\Phi_B}{I}` },
  { id: "M12-2", ticket: "M12", name: "Self-induced emf", nameRu: "ЭДС самоиндукции", latex: String.raw`\mathcal E_L=-L\frac{dI}{dt}` },
  { id: "M12-3", ticket: "M12", name: "Inductance of a solenoid", nameRu: "Индуктивность соленоида", latex: String.raw`L=\mu_0\frac{N^2A}{l}=\mu_0n^2Al` },
  { id: "M12-4", ticket: "M12", name: "RL time constant", nameRu: "Постоянная времени RL-цепи", latex: String.raw`\tau=\frac{L}{R}` },
  { id: "M12-5", ticket: "M12", name: "Current in an RL circuit", nameRu: "Ток в RL-цепи", latex: String.raw`I=\frac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)` },

  { id: "M13-1", ticket: "M13", name: "Energy of an inductor", nameRu: "Энергия катушки", latex: String.raw`U=\frac12LI^2` },
  { id: "M13-2", ticket: "M13", name: "Magnetic field energy density", nameRu: "Плотность магнитной энергии", latex: String.raw`u_B=\frac{B^2}{2\mu_0}` },
  { id: "M13-3", ticket: "M13", name: "Mutual inductance", nameRu: "Взаимная индуктивность", latex: String.raw`M=\frac{N_2\Phi_{21}}{I_1}=\frac{N_1\Phi_{12}}{I_2}` },
  { id: "M13-4", ticket: "M13", name: "Mutually induced emf", nameRu: "ЭДС взаимной индукции", latex: String.raw`\mathcal E_2=-M\frac{dI_1}{dt}` },

  { id: "M14-1", ticket: "M14", name: "rms voltage", nameRu: "Действующее напряжение", latex: String.raw`V_{\text{rms}}=\frac{V_0}{\sqrt2}` },
  { id: "M14-2", ticket: "M14", name: "rms current", nameRu: "Действующий ток", latex: String.raw`I_{\text{rms}}=\frac{I_0}{\sqrt2}` },
  { id: "M14-3", ticket: "M14", name: "Angular frequency", nameRu: "Угловая частота", latex: String.raw`\omega=2\pi f` },
  { id: "M14-4", ticket: "M14", name: "Inductive reactance", nameRu: "Индуктивное сопротивление", latex: String.raw`X_L=\omega L` },
  { id: "M14-5", ticket: "M14", name: "Capacitive reactance", nameRu: "Ёмкостное сопротивление", latex: String.raw`X_C=\frac{1}{\omega C}` },
  { id: "M14-6", ticket: "M14", name: "Average power in AC", nameRu: "Средняя мощность", latex: String.raw`P_{\text{av}}=I_{\text{rms}}^2R=V_{\text{rms}}I_{\text{rms}}\cos\phi` },

  { id: "M15-1", ticket: "M15", name: "Impedance", nameRu: "Импеданс", latex: String.raw`Z=\sqrt{R^2+(X_L-X_C)^2}` },
  { id: "M15-2", ticket: "M15", name: "Phase angle", nameRu: "Сдвиг фаз", latex: String.raw`\tan\phi=\frac{X_L-X_C}{R}` },
  { id: "M15-3", ticket: "M15", name: "Average power in AC", nameRu: "Средняя мощность", latex: String.raw`P_{\text{av}}=I_{\text{rms}}^2R=V_{\text{rms}}I_{\text{rms}}\cos\phi` },
  { id: "M15-4", ticket: "M15", name: "Power factor", nameRu: "Коэффициент мощности", latex: String.raw`\cos\phi=\frac{R}{Z}` },
  { id: "M15-5", ticket: "M15", name: "Resonant angular frequency", nameRu: "Резонансная частота (рад/с)", latex: String.raw`\omega_0=\frac{1}{\sqrt{LC}}` },
  { id: "M15-6", ticket: "M15", name: "Resonant frequency (Hz)", nameRu: "Резонансная частота (Гц)", latex: String.raw`f_0=\frac{1}{2\pi\sqrt{LC}}` },

  { id: "M16-1", ticket: "M16", name: "Transformer voltage ratio", nameRu: "Трансформатор: напряжение", latex: String.raw`\frac{V_s}{V_p}=\frac{N_s}{N_p}` },
  { id: "M16-2", ticket: "M16", name: "Transformer current ratio", nameRu: "Трансформатор: ток", latex: String.raw`\frac{I_s}{I_p}=\frac{N_p}{N_s}` },
  { id: "M16-3", ticket: "M16", name: "Transmission line loss", nameRu: "Потери в линии", latex: String.raw`P_{\text{loss}}=I^2R_{\text{line}}` },

  { id: "M17-1", ticket: "M17", name: "Speed of an electromagnetic wave", nameRu: "Скорость электромагнитной волны", latex: String.raw`c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}` },
  { id: "M17-2", ticket: "M17", name: "Field amplitude relation", nameRu: "Связь амплитуд E и B", latex: String.raw`E_0=cB_0` },
  { id: "M17-3", ticket: "M17", name: "Poynting vector", nameRu: "Вектор Пойнтинга", latex: String.raw`\vec S=\frac{1}{\mu_0}\vec E\times\vec B` },
  { id: "M17-4", ticket: "M17", name: "Wave intensity", nameRu: "Интенсивность волны", latex: String.raw`I=\frac{E_0B_0}{2\mu_0}=\frac12\varepsilon_0cE_0^2` },
  { id: "M17-5", ticket: "M17", name: "Radiation pressure (absorbed)", nameRu: "Давление излучения (поглощение)", latex: String.raw`P=\frac{I}{c}` },
  { id: "M17-6", ticket: "M17", name: "Radiation pressure (reflected)", nameRu: "Давление излучения (отражение)", latex: String.raw`P=\frac{2I}{c}` },

  { id: "M18-1", ticket: "M18", name: "Wave speed, frequency and wavelength", nameRu: "Связь скорости, частоты и длины волны", latex: String.raw`c=f\lambda` },
  { id: "M18-2", ticket: "M18", name: "Field amplitude relation", nameRu: "Связь амплитуд E и B", latex: String.raw`E_0=cB_0` },
  { id: "M18-3", ticket: "M18", name: "Speed in a medium", nameRu: "Скорость в среде", latex: String.raw`v=\frac{c}{n}=\frac{c}{\sqrt{\varepsilon_r\mu_r}}` },
  { id: "M18-4", ticket: "M18", name: "Photon energy", nameRu: "Энергия фотона", latex: String.raw`E=hf` }
];
