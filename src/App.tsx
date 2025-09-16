import { useState } from "react";
import "./App.css";


// Expanded question banks covering all subtopics from the uploaded notes/transcript
// Work, Energy & Power (WEP) — comprehensive coverage
const wepQuestions = [
  { question: "Work is defined as:", options: ["Force × displacement", "F·d cosθ", "Energy per unit time", "Change in momentum"], answer: 1 },
  { question: "SI unit of work is:", options: ["Newton (N)", "Joule (J)", "Watt (W)", "Pascal (Pa)"], answer: 1 },
  { question: "Dimension of work/energy is:", options: ["[MLT⁻²]", "[ML²T⁻²]", "[M L T⁻¹]", "[M⁰L¹T⁰]"], answer: 1 },
  { question: "Work done by a constant force F on displacement s is:", options: ["F × s (vector product)", "F · s (dot product)", "F / s", "F + s"], answer: 1 },
  { question: "If displacement is zero (object held steady), the work done by gravity is:", options: ["Positive", "Negative", "Zero", "Depends on mass"], answer: 2 },
  { question: "Which of the following is a non-conservative force?", options: ["Gravitational force", "Electrostatic force", "Frictional force", "Spring force"], answer: 2 },
  { question: "Potential energy stored in a spring (spring constant k, extension x) is:", options: ["kx", "1/2 kx²", "kx²", "k/x"], answer: 1 },
  { question: "Kinetic energy of a body of mass m and speed v is:", options: ["mv", "1/2 mv²", "mgh", "p²/2m"], answer: 1 },
  { question: "Kinetic energy in terms of momentum p is:", options: ["p²/2m", "p/m", "2p²/m", "p²m/2"], answer: 0 },
  { question: "Work–energy theorem states:", options: ["Net work done = Change in kinetic energy", "Net work done = Change in potential energy", "Work = power × time", "Work = Force × velocity"], answer: 0 },
  { question: "Total mechanical energy is conserved when:", options: ["Only non-conservative forces act", "Only conservative forces act and no non-conservative work is done", "Friction acts", "Net work ≠ 0"], answer: 1 },
  { question: "Power is defined as:", options: ["Work × time", "Work/time", "Force × displacement", "Energy × time"], answer: 1 },
  { question: "SI unit of Power is:", options: ["Joule (J)", "Newton (N)", "Watt (W)", "Joule/second²"], answer: 2 },
  { question: "Work done by gravity in moving a mass around a closed path in a conservative field is:", options: ["Positive", "Negative", "Zero", "Depends on path"], answer: 2 },
  { question: "Which expression gives work done by a variable force F(x) along x from x1 to x2?", options: ["F(x2) - F(x1)", "∫ from x1 to x2 F(x) dx", "F · d", "F(x) × (x2-x1)"], answer: 1 },
  { question: "In presence of friction, mechanical energy of a system:", options: ["Remains constant", "Increases", "Decreases (converted to heat)", "Becomes infinite"], answer: 2 },
  { question: "A body of mass 4 kg moving at 6 m/s is accelerated to 10 m/s. The work done by net force is:", options: ["64 J", "128 J", "76 J", "136 J"], answer: 1 },
  { question: "A spring stretched from 2 cm to 8 cm stores how many times the energy? (U at 2 cm)", options: ["U/4", "4U", "8U", "16U"], answer: 3 },
  { question: "Which of these forces does zero work in uniform circular motion?", options: ["Gravity (if horizontal plane)", "Normal/tension (radial)", "Friction along motion", "Applied tangential force"], answer: 1 },
  { question: "If net work done on a particle is zero, its kinetic energy:", options: ["Increases", "Decreases", "Remains constant", "Becomes negative"], answer: 2 },
  { question: "For a mass m lifted slowly to height h, increase in gravitational potential energy is:", options: ["mgh", "1/2 mv²", "mgh/2", "mg"], answer: 0 },
  { question: "Work done against friction when block of mass 100 kg moves 10 m on surface with μ=0.4 (g=10 m/s²) approx:", options: ["3900 J", "4000 J", "4100 J", "4500 J"], answer: 1 }
];

// Motion in a Straight Line (MSL) — comprehensive coverage
const mslQuestions = [
  { question: "Displacement is:", options: ["Total path length", "Shortest straight-line distance between initial & final positions", "Always positive", "Scalar quantity"], answer: 1 },
  { question: "Distance travelled can be:", options: ["Positive, negative or zero", "Always positive or zero", "Always zero", "Vector"], answer: 1 },
  { question: "Average speed formula is:", options: ["Total displacement / Total time", "Total distance / Total time", "(u+v)/2", "u + at"], answer: 1 },
  { question: "Average velocity formula is:", options: ["Total distance / Total time", "Total displacement / Total time", "(u+v)/2", "v - u"], answer: 1 },
  { question: "Instantaneous velocity is:", options: ["Total displacement / Total time", "Limit of average velocity as Δt→0", "Total distance / Total time", "Always positive"], answer: 1 },
  { question: "Equations of motion for constant acceleration — v = ?", options: ["u + at", "ut + 1/2 at²", "u² + 2as", "s/t"], answer: 0 },
  { question: "Equation s = ? (constant acceleration)", options: ["ut + 1/2 at²", "u + at", "v² - u² = 2as", "v/t"], answer: 0 },
  { question: "Which derivative gives acceleration?", options: ["dv/dt", "dx/dt", "∫v dt", "d²x/dt²"], answer: 3 },
  { question: "If a car covers 30 km in first half hour at 60 km/h and 45 km in next half hour at 90 km/h, average speed is:", options: ["75 km/h", "60 km/h", "90 km/h", "65 km/h"], answer: 0 },
  { question: "A particle moves along a circle radius 7 m through 90°. Displacement (chord) is:", options: ["7 m", "7√2 m", "7 m × sin45 × 2", "2 × 7 × sin(45°)"], answer: 3 },
  { question: "Velocity-time graph slope gives:", options: ["Displacement", "Velocity", "Acceleration", "Jerk"], answer: 2 },
  { question: "Area under v–t graph between t1 and t2 gives:", options: ["Acceleration", "Displacement", "Velocity", "Jerk"], answer: 1 },
  { question: "Distance travelled in nth second (uniform acceleration) is given by:", options: ["s_n = u + a(n-1)", "s_n = u + a/2", "s_n = S(n) - S(n-1)", "s_n = ut + 1/2 at²"], answer: 2 },
  { question: "If velocity varies but time intervals are equal, average velocity for three intervals is:", options: ["(v1+v2+v3)/3", "(v1v2v3)^(1/3)", "2/(1/v1+1/v2+1/v3)", "(v1+v2+v3)/2"], answer: 0 },
  { question: "Relative to a moving car, a passenger sitting looks:", options: ["At rest relative to car frame", "Always in motion relative to car", "At rest relative to ground", "Accelerating"], answer: 0 },
  { question: "If position x(t)=5t + 2t² + 1, velocity at t=2 s is:", options: ["5 + 4t → 13 m/s", "5 + 4(2) = 13 m/s", "10 m/s", "9 m/s"], answer: 1 },
  { question: "If v = 3x, acceleration a as a function of x (use a = v dv/dx) is:", options: ["9x", "3x", "6x", "x^2"], answer: 0 },
  { question: "For a particle with x = 0.08 t³, acceleration at t=2s is:", options: ["0.96 m/s²", "0.48 m/s²", "1.92 m/s²", "0.32 m/s²"], answer: 0 },
  { question: "If a car moves from X to Y at v1 and returns at v2, average speed for round trip is:", options: ["(v1 + v2)/2", "(2 v1 v2)/(v1+v2)", "√(v1 v2)", "(v1² + v2²)/(v1+v2)"], answer: 1 },
  { question: "Turning a vector frame of reference changes which quantity?", options: ["Mass", "Whether an object is at rest or in motion", "Force magnitude", "Energy"], answer: 1 },
  { question: "Average velocity equals zero when:", options: ["Total distance = 0", "Total displacement = 0", "Speed = 0 always", "Time = 0"], answer: 1 },
  { question: "Which of these is NOT a case to consider for average speed/velocity problems?", options: ["Time given", "Distance given", "Acceleration given and variable", "Velocities same for equal times"], answer: 2 }
];

// Combined (mixed) bank
const mixedQuestions = [...wepQuestions, ...mslQuestions];

type Question = {
  question: string;
  options: string[];
  answer: number;
};

interface QuizProps {
  questions: Question[];
  onBack: () => void;
}

function Quiz({ questions, onBack }: QuizProps) {
  const [idxOrder] = useState(() => questions.map((_: unknown, i: number) => i).sort(() => Math.random() - 0.5));
  const [pos, setPos] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selected, setSelected] = useState<number | null>(null); // which option user picked
  const [showFeedback, setShowFeedback] = useState(false); // show feedback colors

  const currentQ = questions[idxOrder[pos]];

  const handleAnswer = (i: number) => {
    if (selected !== null) return; // prevent double click
    setSelected(i);
    setShowFeedback(true);
    if (i === currentQ.answer) setScore(s => s + 1);
    setTimeout(() => {
      setShowFeedback(false);
      setSelected(null);
      const next = pos + 1;
      if (next < questions.length) setPos(next);
      else setShowScore(true);
    }, 1200);
  };

  return (
    <div className="quiz-component">
      {showScore ? (
        <div className="score-screen">
          <h1 className="score-title">Quiz Completed! 🎉</h1>
          <p className="score-text">You scored {score} out of {questions.length}</p>
          <p className="score-percentage">Percentage: {((score/questions.length)*100).toFixed(2)}%</p>
          <button onClick={onBack} className="back-btn">Back to Menu</button>
        </div>
      ) : (
        <div className="question-screen">
          <h2 className="question-title">Q{pos + 1}. {currentQ.question}</h2>
          <div className="options-container">
            {currentQ.options.map((opt: string, i: number) => {
              let btnClass = "option-btn";
              if (showFeedback) {
                if (i === selected && i === currentQ.answer) btnClass += " correct";
                else if (i === selected && i !== currentQ.answer) btnClass += " wrong";
                else if (i === currentQ.answer && selected !== currentQ.answer) btnClass += " reveal";
                else btnClass += " disabled";
              }
              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={btnClass}
                  disabled={showFeedback}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuizApp() {
  const [mode, setMode] = useState("menu");

  return (
    <div className="app">
      <div className="quiz-container">
        {mode === "menu" && (
          <div className="menu-screen">
            <h1 className="quiz-title">Physics Quiz Hub ⚡</h1>
            <div className="menu-options">
              <button onClick={() => setMode("wep")} className="menu-btn wep-btn">
                Work, Energy & Power ({wepQuestions.length} Questions)
              </button>
              <button onClick={() => setMode("msl")} className="menu-btn msl-btn">
                Motion in a Straight Line ({mslQuestions.length} Questions)
              </button>
              <button onClick={() => setMode("mix")} className="menu-btn mix-btn">
                Mixed Quiz (Both Topics) ({mixedQuestions.length} Questions)
              </button>
            </div>
          </div>
        )}

        {mode === "wep" && <Quiz questions={wepQuestions} onBack={() => setMode("menu")} />}
        {mode === "msl" && <Quiz questions={mslQuestions} onBack={() => setMode("menu")} />}
        {mode === "mix" && <Quiz questions={mixedQuestions} onBack={() => setMode("menu")} />}
      </div>
    </div>
  );
}
