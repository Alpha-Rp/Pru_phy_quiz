interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
        padding: '48px',
        maxWidth: '800px',
        width: '100%',
        textAlign: 'center',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
          borderRadius: '16px',
          margin: '0 auto 32px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          color: 'white'
        }}>
          ⚡
        </div>
        
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          color: 'white',
          marginBottom: '16px'
        }}>
          Physics Mastery
        </h1>
        
        <p style={{
          fontSize: '1.25rem',
          color: '#e2e8f0',
          marginBottom: '8px',
          fontWeight: '600'
        }}>
          Class 11 Study Portal
        </p>
        
        <p style={{
          fontSize: '1rem',
          color: '#94a3b8',
          marginBottom: '48px'
        }}>
          Karnataka State Board PUC • NCERT Syllabus
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px'
        }}>
          <div 
            onClick={() => onNavigate('physics')}
            style={{
              background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
              borderRadius: '16px',
              padding: '24px',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📚</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>
              Physics Topics
            </h3>
            <p>15 Complete Chapters</p>
          </div>

          <div 
            onClick={() => onNavigate('physics')}
            style={{
              background: 'linear-gradient(45deg, #f59e0b, #d97706)',
              borderRadius: '16px',
              padding: '24px',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🧮</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>
              Question Papers
            </h3>
            <p>Board Exam Ready</p>
          </div>

          <div 
            onClick={() => onNavigate('physics')}
            style={{
              background: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
              borderRadius: '16px',
              padding: '24px',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(139, 92, 246, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>⚡</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>
              Quick Practice
            </h3>
            <p>JEE/NEET Prep</p>
          </div>
        </div>
      </div>
    </div>
  );
}