# Physics Study Portal

A comprehensive study portal for Class 11 Physics (Karnataka State Board PUC, NCERT syllabus) designed to help students prepare for board exams, CET, NEET, and JEE.

## Features

### 🏠 Dashboard
- Clean, modern interface with Physics as the main subject
- Responsive design with beautiful gradients

### 📚 Physics Subject Page
- All 15 Class 11 Physics chapters organized as clickable cards
- Special "Mixed Quiz" option covering all chapters
- Chapter numbering for easy navigation

### 📖 Chapter Pages
- Two main options for each chapter:
  - **MCQ Quiz**: Interactive multiple choice questions
  - **Question Paper**: Placeholder for exam-style papers (coming soon with Gemini API)

### 🧠 MCQ Quiz System
- Shuffled question order for variety
- Real-time scoring and feedback
- Visual feedback with color-coded answers (green for correct, red for wrong, yellow for correct answer)
- Final score display with percentage
- Progress tracking

### 📝 Question Paper Generator
- Placeholder for future Gemini API integration
- Will generate exam-style papers with:
  - Short answer questions
  - Long answer questions
  - Derivations
  - Numerical problems

## Technical Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Component-based architecture** for maintainability

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── PhysicsPage.tsx
│   ├── ChapterPage.tsx
│   ├── MCQQuiz.tsx
│   └── QuestionPaperPage.tsx
├── data/
│   └── questions.ts     # Question banks for all chapters
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the local development URL (usually `http://localhost:5173`)

## Question Coverage

Each chapter includes 5 carefully crafted MCQ questions covering:
- **Physical world**: Fundamental concepts and scientific method
- **Units and Measurement**: SI units and measurement principles
- **Motion in a Straight Line**: Kinematics and motion equations
- **Motion in a Plane**: Projectile motion and circular motion
- **Laws of Motion**: Newton's laws and applications
- **Work, Energy and Power**: Energy concepts and work-energy theorem
- **System of Particles and Rotational Motion**: Center of mass and rotational dynamics
- **Gravitation**: Universal gravitation and planetary motion
- **Mechanical Properties of Solids**: Stress, strain, and elasticity
- **Mechanical Properties of Fluids**: Pressure, buoyancy, and fluid dynamics
- **Thermal Properties of Matter**: Heat, temperature, and thermal expansion
- **Thermodynamics**: Laws of thermodynamics and heat engines
- **Behaviour of Perfect Gas and Kinetic Theory**: Gas laws and molecular motion
- **Oscillations**: Simple harmonic motion and pendulums
- **Waves**: Wave properties and wave equations

## Future Enhancements

- Integration with Gemini API for dynamic question paper generation
- User progress tracking and analytics
- Additional subjects (Chemistry, Mathematics)
- Advanced quiz features (timed quizzes, difficulty levels)
- Offline support with PWA capabilities

## Contributing

This project is designed for educational purposes. Feel free to extend and customize for your specific needs.

## License

This project is open source and available under the MIT License.