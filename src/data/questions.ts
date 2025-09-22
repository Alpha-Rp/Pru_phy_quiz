// Physics chapters for Class 11 (Karnataka State Board PUC, NCERT syllabus)
export const PHYSICS_CHAPTERS = [
  "Physical world",
  "Units and Measurement", 
  "Motion in a Straight Line",
  "Motion in a Plane",
  "Laws of Motion",
  "Work, Energy and Power",
  "System of Particles and Rotational Motion",
  "Gravitation",
  "Mechanical Properties of Solids",
  "Mechanical Properties of Fluids",
  "Thermal Properties of Matter",
  "Thermodynamics",
  "Behaviour of Perfect Gas and Kinetic Theory",
  "Oscillations",
  "Waves"
];

export type Question = {
  question: string;
  options: string[];
  answer: number;
};

// Dummy MCQ questions for each chapter
export const CHAPTER_QUESTIONS: Record<string, Question[]> = {
  "Physical world": [
    { question: "What is the fundamental nature of physics?", options: ["Study of matter", "Study of energy", "Study of natural phenomena", "Study of mathematics"], answer: 2 },
    { question: "Which is NOT a fundamental force?", options: ["Gravitational", "Electromagnetic", "Strong nuclear", "Frictional"], answer: 3 },
    { question: "What does the word 'Physics' mean?", options: ["Nature", "Matter", "Energy", "Force"], answer: 0 },
    { question: "Which branch of physics deals with motion?", options: ["Thermodynamics", "Mechanics", "Optics", "Electromagnetism"], answer: 1 },
    { question: "What is the scientific method?", options: ["A way to prove theories", "A systematic approach to understanding nature", "A mathematical formula", "A laboratory technique"], answer: 1 }
  ],
  "Units and Measurement": [
    { question: "What is the SI unit of length?", options: ["Meter", "Centimeter", "Kilometer", "Foot"], answer: 0 },
    { question: "What is the SI unit of mass?", options: ["Gram", "Kilogram", "Pound", "Ounce"], answer: 1 },
    { question: "What is the SI unit of time?", options: ["Hour", "Minute", "Second", "Day"], answer: 2 },
    { question: "What is the SI unit of temperature?", options: ["Celsius", "Fahrenheit", "Kelvin", "Rankine"], answer: 2 },
    { question: "What is the SI unit of electric current?", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: 1 }
  ],
  "Motion in a Straight Line": [
    { question: "What is displacement?", options: ["Total distance covered", "Shortest distance between initial and final position", "Speed × time", "Velocity × time"], answer: 1 },
    { question: "What is the formula for average velocity?", options: ["Total distance / Total time", "Total displacement / Total time", "Initial velocity + Final velocity", "Speed × time"], answer: 1 },
    { question: "What does the slope of velocity-time graph represent?", options: ["Displacement", "Velocity", "Acceleration", "Distance"], answer: 2 },
    { question: "What is the area under velocity-time graph?", options: ["Acceleration", "Displacement", "Velocity", "Distance"], answer: 1 },
    { question: "What is the equation of motion: v = ?", options: ["u + at", "ut + 1/2 at²", "u² + 2as", "s/t"], answer: 0 }
  ],
  "Motion in a Plane": [
    { question: "What is projectile motion?", options: ["Motion under gravity only", "Motion in a straight line", "Motion in a circle", "Motion with constant velocity"], answer: 0 },
    { question: "What is the horizontal component of velocity in projectile motion?", options: ["Zero", "Constant", "Variable", "Maximum at highest point"], answer: 1 },
    { question: "What is the vertical component of velocity at maximum height?", options: ["Maximum", "Minimum", "Zero", "Equal to horizontal component"], answer: 2 },
    { question: "What is the range of projectile?", options: ["Maximum height", "Horizontal distance covered", "Time of flight", "Initial velocity"], answer: 1 },
    { question: "What is uniform circular motion?", options: ["Motion with constant speed", "Motion with constant velocity", "Motion with constant acceleration", "Motion in straight line"], answer: 0 }
  ],
  "Laws of Motion": [
    { question: "What is Newton's first law of motion?", options: ["F = ma", "Every action has equal and opposite reaction", "A body at rest stays at rest", "Work done = Force × displacement"], answer: 2 },
    { question: "What is Newton's second law of motion?", options: ["F = ma", "Every action has equal and opposite reaction", "A body at rest stays at rest", "Energy is conserved"], answer: 0 },
    { question: "What is Newton's third law of motion?", options: ["F = ma", "Every action has equal and opposite reaction", "A body at rest stays at rest", "Momentum is conserved"], answer: 1 },
    { question: "What is inertia?", options: ["Force", "Resistance to change in motion", "Acceleration", "Velocity"], answer: 1 },
    { question: "What is momentum?", options: ["mv", "ma", "Fd", "mgh"], answer: 0 }
  ],
  "Work, Energy and Power": [
    { question: "What is the SI unit of work?", options: ["Newton", "Joule", "Watt", "Pascal"], answer: 1 },
    { question: "What is the formula for kinetic energy?", options: ["mv", "1/2 mv²", "mgh", "Fd"], answer: 1 },
    { question: "What is the formula for potential energy?", options: ["mv", "1/2 mv²", "mgh", "Fd"], answer: 2 },
    { question: "What is power?", options: ["Work done", "Work done per unit time", "Force × displacement", "Mass × acceleration"], answer: 1 },
    { question: "What is the SI unit of power?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 2 }
  ],
  "System of Particles and Rotational Motion": [
    { question: "What is the center of mass?", options: ["Point where all mass is concentrated", "Point of rotation", "Point of maximum velocity", "Point of zero acceleration"], answer: 0 },
    { question: "What is moment of inertia?", options: ["Mass × velocity", "Mass × acceleration", "Mass × radius²", "Force × distance"], answer: 2 },
    { question: "What is angular momentum?", options: ["mv", "Iω", "mgh", "Fd"], answer: 1 },
    { question: "What is torque?", options: ["Force", "Force × distance", "Mass × acceleration", "Work done"], answer: 1 },
    { question: "What is angular velocity?", options: ["Linear velocity", "Change in angle per unit time", "Acceleration", "Force"], answer: 1 }
  ],
  "Gravitation": [
    { question: "What is Newton's law of gravitation?", options: ["F = G m₁m₂/r²", "F = ma", "F = kx", "F = μN"], answer: 0 },
    { question: "What is the value of gravitational constant G?", options: ["6.67 × 10⁻¹¹ Nm²/kg²", "9.8 m/s²", "3 × 10⁸ m/s", "1.6 × 10⁻¹⁹ C"], answer: 0 },
    { question: "What is escape velocity?", options: ["Minimum velocity to escape gravitational field", "Maximum velocity in orbit", "Velocity at which object falls", "Velocity of light"], answer: 0 },
    { question: "What is gravitational potential energy?", options: ["mgh", "-GMm/r", "1/2 mv²", "Fd"], answer: 1 },
    { question: "What is Kepler's first law?", options: ["Planets move in elliptical orbits", "Equal areas in equal times", "T² ∝ r³", "F = ma"], answer: 0 }
  ],
  "Mechanical Properties of Solids": [
    { question: "What is stress?", options: ["Force per unit area", "Change in length per unit length", "Force × displacement", "Mass × acceleration"], answer: 0 },
    { question: "What is strain?", options: ["Force per unit area", "Change in length per unit length", "Force × displacement", "Mass × acceleration"], answer: 1 },
    { question: "What is Young's modulus?", options: ["Stress/Strain", "Force/Area", "Mass/Volume", "Energy/Time"], answer: 0 },
    { question: "What is elastic limit?", options: ["Maximum stress", "Maximum strain", "Point beyond which material doesn't return to original shape", "Breaking point"], answer: 2 },
    { question: "What is Hooke's law?", options: ["F = ma", "F = kx", "F = G m₁m₂/r²", "F = μN"], answer: 1 }
  ],
  "Mechanical Properties of Fluids": [
    { question: "What is pressure?", options: ["Force per unit area", "Mass per unit volume", "Force × displacement", "Energy per unit time"], answer: 0 },
    { question: "What is Pascal's law?", options: ["Pressure is transmitted equally in all directions", "Buoyant force equals weight of displaced fluid", "Flow rate is constant", "Pressure decreases with height"], answer: 0 },
    { question: "What is Archimedes' principle?", options: ["Pressure is transmitted equally", "Buoyant force equals weight of displaced fluid", "Flow rate is constant", "Pressure decreases with height"], answer: 1 },
    { question: "What is Bernoulli's principle?", options: ["Pressure increases with velocity", "Pressure decreases with velocity", "Pressure is constant", "Pressure equals density"], answer: 1 },
    { question: "What is viscosity?", options: ["Density", "Internal friction in fluids", "Pressure", "Temperature"], answer: 1 }
  ],
  "Thermal Properties of Matter": [
    { question: "What is temperature?", options: ["Measure of heat", "Measure of thermal energy", "Measure of hotness or coldness", "Measure of pressure"], answer: 2 },
    { question: "What is specific heat capacity?", options: ["Heat required to raise temperature by 1°C", "Heat required to change state", "Heat required to expand", "Heat required to compress"], answer: 0 },
    { question: "What is thermal expansion?", options: ["Increase in temperature", "Increase in volume with temperature", "Increase in pressure", "Increase in mass"], answer: 1 },
    { question: "What is latent heat?", options: ["Heat required to change temperature", "Heat required to change state", "Heat required to expand", "Heat required to compress"], answer: 1 },
    { question: "What is thermal conductivity?", options: ["Ability to conduct heat", "Ability to conduct electricity", "Ability to expand", "Ability to contract"], answer: 0 }
  ],
  "Thermodynamics": [
    { question: "What is the first law of thermodynamics?", options: ["Energy cannot be created or destroyed", "Entropy always increases", "Heat flows from hot to cold", "Pressure × Volume = constant"], answer: 0 },
    { question: "What is the second law of thermodynamics?", options: ["Energy cannot be created or destroyed", "Entropy always increases", "Heat flows from hot to cold", "Pressure × Volume = constant"], answer: 1 },
    { question: "What is entropy?", options: ["Measure of disorder", "Measure of temperature", "Measure of pressure", "Measure of volume"], answer: 0 },
    { question: "What is heat engine?", options: ["Device that converts heat to work", "Device that converts work to heat", "Device that measures temperature", "Device that measures pressure"], answer: 0 },
    { question: "What is efficiency of heat engine?", options: ["Work output / Heat input", "Heat input / Work output", "Work input / Heat output", "Heat output / Work input"], answer: 0 }
  ],
  "Behaviour of Perfect Gas and Kinetic Theory": [
    { question: "What is an ideal gas?", options: ["Gas with no volume", "Gas with no intermolecular forces", "Gas at high temperature", "Gas at low pressure"], answer: 1 },
    { question: "What is the ideal gas equation?", options: ["PV = nRT", "F = ma", "E = mc²", "v = u + at"], answer: 0 },
    { question: "What is kinetic energy of gas molecules proportional to?", options: ["Volume", "Pressure", "Temperature", "Density"], answer: 2 },
    { question: "What is Avogadro's number?", options: ["6.022 × 10²³", "6.67 × 10⁻¹¹", "9.8", "3 × 10⁸"], answer: 0 },
    { question: "What is root mean square velocity?", options: ["Average velocity", "Most probable velocity", "Square root of average of squares of velocities", "Maximum velocity"], answer: 2 }
  ],
  "Oscillations": [
    { question: "What is simple harmonic motion?", options: ["Motion with constant velocity", "Motion with constant acceleration", "Periodic motion with restoring force", "Random motion"], answer: 2 },
    { question: "What is the time period of a simple pendulum?", options: ["2π√(l/g)", "2π√(g/l)", "√(l/g)", "√(g/l)"], answer: 0 },
    { question: "What is frequency?", options: ["Number of oscillations per second", "Time for one oscillation", "Maximum displacement", "Restoring force"], answer: 0 },
    { question: "What is amplitude?", options: ["Time period", "Frequency", "Maximum displacement from mean position", "Restoring force"], answer: 2 },
    { question: "What is phase?", options: ["Amplitude", "Frequency", "Position of particle in oscillation", "Time period"], answer: 2 }
  ],
  "Waves": [
    { question: "What is a wave?", options: ["Disturbance that travels through space", "Particle motion", "Energy transfer without matter transfer", "Both A and C"], answer: 3 },
    { question: "What is wavelength?", options: ["Time for one oscillation", "Distance between two consecutive crests", "Maximum displacement", "Speed of wave"], answer: 1 },
    { question: "What is the wave equation?", options: ["v = fλ", "F = ma", "E = mc²", "v = u + at"], answer: 0 },
    { question: "What is frequency of wave?", options: ["Number of waves per second", "Time for one wave", "Distance between waves", "Speed of wave"], answer: 0 },
    { question: "What is interference?", options: ["Superposition of waves", "Reflection of waves", "Refraction of waves", "Diffraction of waves"], answer: 0 }
  ]
};

// Mixed questions from all chapters
export const MIXED_QUESTIONS = Object.values(CHAPTER_QUESTIONS).flat();
