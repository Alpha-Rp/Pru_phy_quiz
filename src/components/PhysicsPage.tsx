import { PHYSICS_CHAPTERS } from '../data/questions';

interface PhysicsPageProps {
  onNavigate: (page: string, chapter?: string) => void;
  onBack: () => void;
}

export default function PhysicsPage({ onNavigate, onBack }: PhysicsPageProps) {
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
          padding: '24px',
          marginBottom: '0'
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: 'white',
                marginBottom: '8px',
                margin: '0 0 8px 0'
              }}
            >
              Physics Chapters
            </h1>
            <p
              style={{
                color: '#d1d5db',
                fontSize: '1.1rem',
                margin: '0'
              }}
            >
              Master all 15 chapters for Board & JEE preparation
            </p>
          </div>
          <button
            onClick={onBack}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.2s ease',
              fontSize: '16px'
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
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '32px 24px'
        }}
      >
        {/* Progress Overview */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '8px' }}>15</div>
            <div style={{ color: '#d1d5db', fontSize: '1rem' }}>Chapters</div>
          </div>
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '8px' }}>75+</div>
            <div style={{ color: '#d1d5db', fontSize: '1rem' }}>MCQ Questions</div>
          </div>
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '8px' }}>100%</div>
            <div style={{ color: '#d1d5db', fontSize: '1rem' }}>NCERT Aligned</div>
          </div>
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '8px' }}>JEE</div>
            <div style={{ color: '#d1d5db', fontSize: '1rem' }}>Ready</div>
          </div>
        </div>

        {/* Chapters Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}
        >
          {PHYSICS_CHAPTERS.map((chapter, index) => (
            <div
              key={chapter}
              onClick={() => onNavigate('chapter', chapter)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}
              >
                <div
                  style={{
                    background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                    color: 'white',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    marginRight: '16px'
                  }}
                >
                  {index + 1}
                </div>
                <div>
                  <h3
                    style={{
                      color: 'white',
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      margin: '0 0 4px 0'
                    }}
                  >
                    {chapter}
                  </h3>
                  <p
                    style={{
                      color: '#9ca3af',
                      fontSize: '0.9rem',
                      margin: '0'
                    }}
                  >
                    5 MCQ Questions • Theory & Numericals
                  </p>
                </div>
              </div>
              <button
                style={{
                  background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
                  color: 'white',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  width: '100%',
                  transition: 'all 0.2s ease'
                }}
              >
                Start Learning →
              </button>
            </div>
          ))}

          {/* Mixed Quiz Card */}
          <div
            style={{
              background: 'linear-gradient(45deg, #f59e0b, #d97706)',
              borderRadius: '16px',
              padding: '32px',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)'
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⚡</div>
            <h3
              style={{
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '8px'
              }}
            >
              Mixed Quiz
            </h3>
            <p
              style={{
                color: '#fef3c7',
                marginBottom: '24px',
                fontSize: '1rem'
              }}
            >
              All 75 Questions • Complete Assessment
            </p>
            <button
              onClick={() => onNavigate('mcq', 'Mixed Quiz')}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                padding: '14px 28px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '1rem',
                transition: 'all 0.2s ease'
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
              Take Challenge →
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            padding: '32px',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          <h2
            style={{
              color: 'white',
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '16px'
            }}
          >
            Ready to Ace Physics?
          </h2>
          <p
            style={{
              color: '#d1d5db',
              fontSize: '1.1rem',
              marginBottom: '24px'
            }}
          >
            Start with any chapter or take the complete mixed quiz to test your knowledge.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '24px'
            }}
          >
            <button
              onClick={() => onNavigate('chapter', PHYSICS_CHAPTERS[0])}
              style={{
                background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.2s ease'
              }}
            >
              Start with Chapter 1
            </button>
            <button
              onClick={() => onNavigate('mcq', 'Mixed Quiz')}
              style={{
                background: 'transparent',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                padding: '14px 28px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.2s ease'
              }}
            >
              Take Mixed Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 1.8rem !important;
          }
        }
      `}</style>
    </div>
  );
}