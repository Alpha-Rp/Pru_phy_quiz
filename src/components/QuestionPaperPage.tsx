import { useState } from 'react';

interface QuestionPaperPageProps {
  chapter: string;
  onBack: () => void;
}

interface QuestionPaperConfig {
  duration: number;
  totalMarks: number;
  sections: {
    shortAnswer: { count: number; marks: number };
    longAnswer: { count: number; marks: number };
    numerical: { count: number; marks: number };
    derivations: { count: number; marks: number };
  };
}

interface QuestionPaper {
  title: string;
  duration: number;
  totalMarks: number;
  instructions: string[];
  sections: {
    title: string;
    questions: Array<{
      id: number;
      question: string;
      marks: number;
      type: string;
    }>;
  }[];
}

export default function QuestionPaperPage({ chapter, onBack }: QuestionPaperPageProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPaper, setGeneratedPaper] = useState<QuestionPaper | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [config, setConfig] = useState<QuestionPaperConfig>({
    duration: 180, // 3 hours
    totalMarks: 70,
    sections: {
      shortAnswer: { count: 8, marks: 2 },
      longAnswer: { count: 6, marks: 5 },
      numerical: { count: 4, marks: 3 },
      derivations: { count: 2, marks: 5 }
    }
  });

  const isMixedQuiz = chapter === 'Mixed Quiz';

  const handleGeneratePaper = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      // TODO: Implement generateQuestionPaper
      // const paper = await generateQuestionPaper(chapter, config);
      const paper = {
        title: `Physics Question Paper - ${chapter}`,
        duration: config.duration,
        totalMarks: config.totalMarks,
        instructions: [
          "Read all questions carefully",
          "All questions are compulsory", 
          "Use supplementary answer sheets if required"
        ],
        sections: [{
          title: "Questions",
          questions: [{ id: 1, question: "Sample question", marks: 5, type: "short" }]
        }]
      };
      setGeneratedPaper(paper);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate question paper');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPaper = () => {
    if (!generatedPaper) return;

    const paperContent = formatPaperForDownload(generatedPaper);
    const blob = new Blob([paperContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chapter}-question-paper.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatPaperForDownload = (paper: QuestionPaper): string => {
    let content = `${paper.title}\n`;
    content += `Duration: ${paper.duration} minutes\n`;
    content += `Total Marks: ${paper.totalMarks}\n\n`;
    
    content += 'INSTRUCTIONS:\n';
    paper.instructions.forEach((instruction, index) => {
      content += `${index + 1}. ${instruction}\n`;
    });
    content += '\n';

    paper.sections.forEach((section, sectionIndex) => {
      content += `SECTION ${String.fromCharCode(65 + sectionIndex)}: ${section.title}\n\n`;
      section.questions.forEach((question, questionIndex) => {
        content += `${questionIndex + 1}. ${question.question} (${question.marks} marks)\n\n`;
      });
    });

    return content;
  };

  if (generatedPaper) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <button
              onClick={() => setGeneratedPaper(null)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              ← Generate New Paper
            </button>
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <button
                onClick={downloadPaper}
                style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  border: 'none',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                📥 Download
              </button>
              <button
                onClick={onBack}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Back to Chapter
              </button>
            </div>
          </div>

          {/* Paper Content */}
          <div style={{ color: 'white' }}>
            <h1 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '1rem'
            }}>
              {generatedPaper.title}
            </h1>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              marginBottom: '2rem',
              fontSize: '0.9rem',
              color: '#d1d5db'
            }}>
              <span>Duration: {generatedPaper.duration} minutes</span>
              <span>Total Marks: {generatedPaper.totalMarks}</span>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '2rem'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#fbbf24' }}>Instructions:</h3>
              <ul style={{ color: '#d1d5db', fontSize: '0.9rem' }}>
                {generatedPaper.instructions.map((instruction, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>
                    {instruction}
                  </li>
                ))}
              </ul>
            </div>

            {generatedPaper.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} style={{ marginBottom: '2rem' }}>
                <h2 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: '#60a5fa'
                }}>
                  Section {String.fromCharCode(65 + sectionIndex)}: {section.title}
                </h2>
                
                {section.questions.map((question, questionIndex) => (
                  <div key={question.id} style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '0.5rem'
                    }}>
                      <span style={{ fontWeight: '600', color: '#fbbf24' }}>
                        Q{questionIndex + 1}.
                      </span>
                      <span style={{
                        background: 'rgba(34, 197, 94, 0.2)',
                        color: '#4ade80',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {question.marks} marks
                      </span>
                    </div>
                    <p style={{
                      color: '#e5e7eb',
                      lineHeight: '1.6',
                      marginLeft: '1.5rem'
                    }}>
                      {question.question}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          maxWidth: '64rem',
          margin: '0 auto',
          padding: '2rem 1rem'
        }}>
          <button
            onClick={onBack}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              marginBottom: '1rem'
            }}
          >
            ← Back to Chapter
          </button>
          <h1 style={{
            fontSize: '2.25rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '0.5rem'
          }}>
            {chapter} - AI Question Paper Generator
          </h1>
          <p style={{ color: '#d1d5db' }}>
            {isMixedQuiz 
              ? "Generate comprehensive exam papers covering all physics chapters"
              : `Create custom question papers for ${chapter} with AI-generated questions`
            }
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '64rem',
        margin: '0 auto',
        padding: '3rem 1rem'
      }}>
        {/* Configuration Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          marginBottom: '2rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            📝 Configure Your Question Paper
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            {/* Duration */}
            <div>
              <label style={{
                display: 'block',
                color: '#fbbf24',
                fontWeight: '600',
                marginBottom: '0.5rem'
              }}>
                Duration (minutes)
              </label>
              <select
                value={config.duration}
                onChange={(e) => setConfig({ ...config, duration: Number(e.target.value) })}
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '0.75rem',
                  color: 'white',
                  fontSize: '1rem'
                }}
              >
                <option value={60} style={{ background: '#1f2937' }}>1 Hour</option>
                <option value={120} style={{ background: '#1f2937' }}>2 Hours</option>
                <option value={180} style={{ background: '#1f2937' }}>3 Hours (Board Exam)</option>
                <option value={240} style={{ background: '#1f2937' }}>4 Hours</option>
              </select>
            </div>

            {/* Total Marks */}
            <div>
              <label style={{
                display: 'block',
                color: '#fbbf24',
                fontWeight: '600',
                marginBottom: '0.5rem'
              }}>
                Total Marks
              </label>
              <select
                value={config.totalMarks}
                onChange={(e) => setConfig({ ...config, totalMarks: Number(e.target.value) })}
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '0.75rem',
                  color: 'white',
                  fontSize: '1rem'
                }}
              >
                <option value={50} style={{ background: '#1f2937' }}>50 Marks</option>
                <option value={70} style={{ background: '#1f2937' }}>70 Marks (Board)</option>
                <option value={100} style={{ background: '#1f2937' }}>100 Marks</option>
              </select>
            </div>
          </div>

          {/* Question Types Configuration */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {Object.entries(config.sections).map(([key, section]) => (
              <div key={key} style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                padding: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <h4 style={{
                  color: '#60a5fa',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  textTransform: 'capitalize'
                }}>
                  {key.replace(/([A-Z])/g, ' $1').trim()} Questions
                </h4>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={section.count}
                    onChange={(e) => setConfig({
                      ...config,
                      sections: {
                        ...config.sections,
                        [key]: { ...section, count: Number(e.target.value) }
                      }
                    })}
                    style={{
                      width: '60px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '4px',
                      padding: '0.25rem',
                      color: 'white',
                      textAlign: 'center'
                    }}
                  />
                  <span style={{ color: '#d1d5db', fontSize: '0.9rem' }}>
                    × {section.marks} marks
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Generate Button */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={handleGeneratePaper}
              disabled={isGenerating}
              style={{
                background: isGenerating 
                  ? 'rgba(107, 114, 128, 0.5)' 
                  : 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '12px',
                border: 'none',
                cursor: isGenerating ? 'not-allowed' : 'pointer',
                fontWeight: '700',
                fontSize: '1.1rem',
                boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
                transition: 'all 0.3s ease',
                opacity: isGenerating ? 0.7 : 1
              }}
            >
              {isGenerating ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid transparent',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Generating Question Paper...
                </span>
              ) : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  🤖 Generate AI Question Paper
                </span>
              )}
            </button>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              padding: '1rem',
              marginTop: '1rem',
              textAlign: 'center'
            }}>
              <p style={{ color: '#fca5a5', margin: 0 }}>
                ❌ {error}
              </p>
            </div>
          )}
        </div>

        {/* Features Info */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '1rem'
            }}>🎯</div>
            <h3 style={{
              color: 'white',
              fontWeight: '600',
              marginBottom: '0.5rem'
            }}>
              AI-Powered Questions
            </h3>
            <p style={{
              color: '#d1d5db',
              fontSize: '0.9rem',
              lineHeight: '1.5'
            }}>
              Questions generated using Google's Gemini AI, tailored to Karnataka Board and JEE patterns
            </p>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '1rem'
            }}>📋</div>
            <h3 style={{
              color: 'white',
              fontWeight: '600',
              marginBottom: '0.5rem'
            }}>
              Multiple Question Types
            </h3>
            <p style={{
              color: '#d1d5db',
              fontSize: '0.9rem',
              lineHeight: '1.5'
            }}>
              Short answers, long answers, numerical problems, and derivations with proper mark distribution
            </p>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '1rem'
            }}>⚡</div>
            <h3 style={{
              color: 'white',
              fontWeight: '600',
              marginBottom: '0.5rem'
            }}>
              Instant Generation
            </h3>
            <p style={{
              color: '#d1d5db',
              fontSize: '0.9rem',
              lineHeight: '1.5'
            }}>
              Generate complete question papers in seconds with downloadable format
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}