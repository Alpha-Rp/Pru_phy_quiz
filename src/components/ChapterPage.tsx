interface ChapterPageProps {
  chapter: string;
  onNavigate: (page: string, chapter?: string) => void;
  onBack: () => void;
}

export default function ChapterPage({ chapter, onNavigate, onBack }: ChapterPageProps) {
  const isMixedQuiz = chapter === 'Mixed Quiz';
  
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)',
        padding: '0',
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    >
      {/* Header */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '32px 24px'
        }}
      >
        <div
          style={{
            maxWidth: '1000px',
            margin: '0 auto'
          }}
        >
          <button
            onClick={onBack}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.2s ease',
              fontSize: '14px',
              marginBottom: '16px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            ← Back to Physics
          </button>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '800',
              color: 'white',
              marginBottom: '12px',
              margin: '0 0 12px 0'
            }}
          >
            {chapter}
          </h1>
          <p
            style={{
              color: '#d1d5db',
              fontSize: '1.2rem',
              margin: '0'
            }}
          >
            {isMixedQuiz 
              ? "Complete assessment with all 75 questions from every chapter"
              : "Master this chapter with comprehensive quizzes and practice papers"
            }
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '48px 24px'
        }}
      >
        {/* Chapter Info */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '32px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            marginBottom: '32px'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                  borderRadius: '20px',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  marginBottom: '16px'
                }}
              >
                🧠
              </div>
              <h3
                style={{
                  color: 'white',
                  fontWeight: '700',
                  marginBottom: '8px',
                  fontSize: '1.1rem'
                }}
              >
                MCQ Quiz
              </h3>
              <p
                style={{
                  color: '#9ca3af',
                  fontSize: '0.9rem',
                  margin: '0'
                }}
              >
                {isMixedQuiz ? "75 Questions" : "5 Questions"}
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(45deg, #10b981, #14b8a6)',
                  borderRadius: '20px',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  marginBottom: '16px'
                }}
              >
                📝
              </div>
              <h3
                style={{
                  color: 'white',
                  fontWeight: '700',
                  marginBottom: '8px',
                  fontSize: '1.1rem'
                }}
              >
                Question Paper
              </h3>
              <p
                style={{
                  color: '#9ca3af',
                  fontSize: '0.9rem',
                  margin: '0'
                }}
              >
                Exam Style
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(45deg, #f59e0b, #ef4444)',
                  borderRadius: '20px',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  marginBottom: '16px'
                }}
              >
                🎯
              </div>
              <h3
                style={{
                  color: 'white',
                  fontWeight: '700',
                  marginBottom: '8px',
                  fontSize: '1.1rem'
                }}
              >
                Difficulty
              </h3>
              <p
                style={{
                  color: '#9ca3af',
                  fontSize: '0.9rem',
                  margin: '0'
                }}
              >
                {isMixedQuiz ? "Mixed Levels" : "Board + JEE"}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <button
            onClick={() => onNavigate('mcq', chapter)}
            style={{
              width: '100%',
              background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
              color: 'white',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '1.2rem',
              boxShadow: '0 12px 40px rgba(59, 130, 246, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(59, 130, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.3)';
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px'
              }}
            >
              <div style={{ fontSize: '2.5rem' }}>🧠</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>Start MCQ Quiz</div>
                <div
                  style={{
                    color: '#bfdbfe',
                    fontSize: '1rem',
                    fontWeight: '400',
                    marginTop: '4px'
                  }}
                >
                  {isMixedQuiz 
                    ? "Test your knowledge across all chapters"
                    : "Practice with chapter-specific questions"
                  }
                </div>
              </div>
              <div style={{ fontSize: '2rem' }}>→</div>
            </div>
          </button>
          
          <button
            onClick={() => onNavigate('question-paper', chapter)}
            style={{
              width: '100%',
              background: 'linear-gradient(45deg, #10b981, #14b8a6)',
              color: 'white',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '1.2rem',
              boxShadow: '0 12px 40px rgba(16, 185, 129, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(16, 185, 129, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(16, 185, 129, 0.3)';
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px'
              }}
            >
              <div style={{ fontSize: '2.5rem' }}>📝</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>Generate Question Paper</div>
                <div
                  style={{
                    color: '#a7f3d0',
                    fontSize: '1rem',
                    fontWeight: '400',
                    marginTop: '4px'
                  }}
                >
                  {isMixedQuiz 
                    ? "Comprehensive exam-style paper"
                    : "Board & JEE style questions"
                  }
                </div>
              </div>
              <div style={{ fontSize: '2rem' }}>→</div>
            </div>
          </button>
        </div>

        {/* Features */}
        <div
          style={{
            marginTop: '48px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '24px'
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3
              style={{
                color: 'white',
                fontWeight: '700',
                fontSize: '1.2rem',
                marginBottom: '16px'
              }}
            >
              What You'll Get
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#10b981', marginRight: '8px', fontWeight: '700' }}>✓</span>
                Instant feedback on answers
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#10b981', marginRight: '8px', fontWeight: '700' }}>✓</span>
                Detailed explanations
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#10b981', marginRight: '8px', fontWeight: '700' }}>✓</span>
                Progress tracking
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#10b981', marginRight: '8px', fontWeight: '700' }}>✓</span>
                Performance analytics
              </div>
            </div>
          </div>
          
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3
              style={{
                color: 'white',
                fontWeight: '700',
                fontSize: '1.2rem',
                marginBottom: '16px'
              }}
            >
              Exam Preparation
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#3b82f6', marginRight: '8px' }}>🎯</span>
                Board exam format
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#3b82f6', marginRight: '8px' }}>🎯</span>
                JEE/NEET level questions
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#3b82f6', marginRight: '8px' }}>🎯</span>
                Time management practice
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#d1d5db' }}>
                <span style={{ color: '#3b82f6', marginRight: '8px' }}>🎯</span>
                Real exam simulation
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 2.2rem !important;
          }
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="padding: 32px"] {
            padding: 20px !important;
          }
          div[style*="fontSize: 1.5rem"] {
            font-size: 1.3rem !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 1.8rem !important;
          }
          div[style*="padding: 48px 24px"] {
            padding: 24px 16px !important;
          }
          div[style*="padding: 32px 24px"] {
            padding: 24px 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
