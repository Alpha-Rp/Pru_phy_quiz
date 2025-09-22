import { useState } from 'react';

// Temporary direct API integration
const GEMINI_API_KEY = 'AIzaSyBsOmxKzryKm08t1_uxLpCY_epQkTgCoyg';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

interface Question {
  question: string;
  options: string[];
  answer: number;
}

// Temporary API function
const generateQuestions = async (chapter: string, difficulty: string, count: number): Promise<Question[]> => {
  console.log('🚀 STARTING API CALL...', { chapter, difficulty, count });
  console.log('🔑 API Key:', GEMINI_API_KEY ? `${GEMINI_API_KEY.slice(0, 10)}...` : 'NOT FOUND');
  console.log('🌐 API URL:', GEMINI_API_URL);
  
  const prompt = `Generate ${count} MCQ questions for physics chapter "${chapter}" (${difficulty} level).

Return ONLY JSON array:
[{"question":"Question text","options":["A","B","C","D"],"answer":0}]

Requirements: Class 11 physics, 4 options each, answer index 0-3, JSON only.`;

  try {
    console.log('📤 Making API request...');
    console.log('📝 Prompt length:', prompt.length);
    
    const requestBody = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: count <= 5 ? 3072 : count <= 10 ? 5120 : count <= 15 ? 6144 : 8192, // Higher limits for more questions
      }
    };
    
    console.log('📋 Request body:', JSON.stringify(requestBody, null, 2));
    
    const startTime = Date.now();
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    const endTime = Date.now();
    console.log(`⏱️ Request took: ${endTime - startTime}ms`);
    console.log('📥 Response status:', response.status, response.statusText);
    console.log('📥 Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error Response:', errorText);
      console.error('❌ Full error details:', {
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        error: errorText
      });
      throw new Error(`API failed: ${response.status} - ${errorText}`);
    }

    console.log('📋 Parsing response JSON...');
    const data = await response.json();
    console.log('📊 Full response data:', JSON.stringify(data, null, 2));
    
    if (!data.candidates) {
      console.error('❌ No candidates in response');
      throw new Error('No candidates in API response');
    }
    
    if (!data.candidates[0]) {
      console.error('❌ No first candidate');
      throw new Error('No first candidate in API response');
    }
    
    if (!data.candidates[0].content) {
      console.error('❌ No content in first candidate');
      throw new Error('No content in first candidate');
    }
    
    if (!data.candidates[0].content.parts) {
      console.error('❌ No parts in content - API response was likely truncated');
      console.error('📊 Finish reason:', data.candidates[0].finishReason);
      throw new Error('API response was truncated - no content parts found. Try with fewer questions.');
    }
    
    if (!data.candidates[0].content.parts[0]) {
      console.error('❌ No first part in content');
      throw new Error('No first part in content');
    }
    
    const generatedText = data.candidates[0].content.parts[0].text;
    if (!generatedText) {
      console.error('❌ No text in first part');
      throw new Error('No text content in API response');
    }
    
    console.log('📝 Generated text length:', generatedText.length);
    console.log('📝 Generated text preview:', generatedText.substring(0, 200) + '...');
    console.log('📝 Generated text ending:', '...' + generatedText.substring(generatedText.length - 200));
    
    // Extract JSON
    console.log('🔍 Extracting JSON...');
    const jsonMatch = generatedText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error('❌ Could not extract JSON from response');
      console.error('📝 Full generated text:', generatedText);
      throw new Error('Could not extract JSON from response');
    }

    console.log('📋 Extracted JSON string length:', jsonMatch[0].length);
    console.log('📋 JSON preview:', jsonMatch[0].substring(0, 300) + '...');
    
    console.log('🔧 Parsing JSON...');
    let questions;
    try {
      questions = JSON.parse(jsonMatch[0]);
      console.log('✅ Parsed questions count:', questions.length);
      console.log('✅ First question preview:', questions[0]);
    } catch (parseError) {
      console.error('💥 JSON Parse Error - Response may be truncated');
      console.error('📝 Raw JSON string:', jsonMatch[0]);
      console.error('📝 JSON ends with:', jsonMatch[0].slice(-50));
      
      // Try to fix truncated JSON by removing incomplete objects
      const jsonStr = jsonMatch[0];
      const lastCompleteObject = jsonStr.lastIndexOf('},');
      
      if (lastCompleteObject > 0) {
        console.log('🔧 Attempting to fix truncated JSON...');
        const fixedJsonStr = jsonStr.substring(0, lastCompleteObject + 1) + ']';
        console.log('🔧 Fixed JSON length:', fixedJsonStr.length);
        
        try {
          questions = JSON.parse(fixedJsonStr);
          console.log('✅ Successfully parsed fixed JSON with', questions.length, 'questions');
        } catch (fixError) {
          console.error('❌ Could not fix truncated JSON');
          throw new Error(`JSON parsing failed: ${parseError instanceof Error ? parseError.message : 'Unknown error'}. Response may be truncated due to token limits.`);
        }
      } else {
        throw new Error(`JSON parsing failed: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
      }
    }
    
    if (!Array.isArray(questions)) {
      console.error('❌ Questions not an array:', typeof questions);
      throw new Error('Generated questions are not in array format');
    }

    // Validate we have enough questions
    if (questions.length < 3) {
      console.warn('⚠️ Got fewer questions than expected, retrying with smaller count...');
      throw new Error(`Only got ${questions.length} questions, expected ${count}. Retrying...`);
    }

    const validatedQuestions = questions.map((q: any, index: number) => ({
      question: q.question || `Question ${index + 1}`,
      options: Array.isArray(q.options) ? q.options : ['A', 'B', 'C', 'D'],
      answer: typeof q.answer === 'number' ? q.answer : 0
    }));

    console.log('🎯 Final validated questions:', validatedQuestions);
    console.log('✅ SUCCESS! Returning', validatedQuestions.length, 'questions');
    return validatedQuestions;

  } catch (error) {
    console.error('💥 COMPLETE ERROR DETAILS:');
    console.error('  - Error type:', typeof error);
    console.error('  - Error name:', error instanceof Error ? error.name : 'Unknown');
    console.error('  - Error message:', error instanceof Error ? error.message : String(error));
    console.error('  - Error stack:', error instanceof Error ? error.stack : 'No stack');
    console.error('  - Full error object:', error);
    throw error;
  }
};

interface MCQQuizProps {
  chapter: string;
  onBack: () => void;
}

export default function MCQQuiz({ chapter, onBack }: MCQQuizProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false); // Start with setup screen, not loading
  const [error, setError] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [questionCount, setQuestionCount] = useState(10);
  
  // Quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<string | null>(null);

  // Note: Removed auto-generation to show setup screen first

  const testAPI = async () => {
    setApiTestResult('Testing...');
    try {
      // Simple test call
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Say "Hello World"' }] }]
        })
      });
      
      if (response.ok) {
        setApiTestResult('✅ API is working!');
      } else {
        setApiTestResult('❌ API test failed: ' + response.status);
      }
    } catch (error) {
      setApiTestResult('💥 API test error: ' + error);
    }
  };

  const loadQuestions = async (selectedDifficulty?: 'easy' | 'medium' | 'hard', count?: number, retryCount = 0) => {
    setIsLoading(true);
    setError(null);
    
    const targetDifficulty = selectedDifficulty || difficulty;
    const targetCount = count || questionCount;
    
    try {
      const generatedQuestions = await generateQuestions(
        chapter, 
        targetDifficulty, 
        targetCount
      );
      setQuestions(generatedQuestions);
      setQuizStarted(true);
    } catch (err) {
      console.error('Failed to generate questions:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to load questions';
      
      // Check if it's a truncation/parsing error and we can retry with fewer questions
      if (retryCount < 2 && (
        errorMessage.includes('JSON parsing failed') || 
        errorMessage.includes('truncated') ||
        errorMessage.includes('Only got') ||
        errorMessage.includes('token limits') ||
        errorMessage.includes('no content parts found')
      )) {
        // More aggressive reduction for higher counts
        let newCount;
        if (targetCount >= 15) {
          newCount = Math.max(8, Math.floor(targetCount * 0.5)); // Reduce by 50% for high counts
        } else {
          newCount = Math.max(5, Math.floor(targetCount * 0.7)); // Reduce by 30% for normal counts
        }
        
        console.log(`🔄 Retrying with ${newCount} questions (attempt ${retryCount + 1}/2) - original count: ${targetCount}...`);
        
        // Add small delay before retry
        await new Promise(resolve => setTimeout(resolve, 1000));
        return loadQuestions(targetDifficulty, newCount, retryCount + 1);
      }
      
      setError(errorMessage);
      
      // Add fallback message
      if (err instanceof Error && err.message.includes('timeout')) {
        setError('Generation is taking longer than expected. This might be due to high API usage. Please try again in a moment or try with fewer questions.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);
    
    if (answerIndex === currentQuestion.answer) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      setShowFeedback(false);
      setSelectedAnswer(null);
      
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setShowScore(true);
      }
    }, 2500);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setQuizStarted(false);
    setQuestions([]);
    setError(null); // Clear any previous errors
    setIsLoading(false); // Ensure we show setup screen
    
    // Note: Removed loadQuestions() call to show setup screen instead
  };

  const getOptionStyle = (optionIndex: number) => {
    const baseStyle = {
      width: '100%',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      background: 'rgba(255, 255, 255, 0.1)',
      color: 'white',
      fontSize: '1rem',
      textAlign: 'left' as const,
      cursor: selectedAnswer !== null ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)'
    };

    if (!showFeedback) {
      return {
        ...baseStyle,
        ':hover': {
          background: 'rgba(255, 255, 255, 0.2)',
          transform: 'translateY(-2px)'
        }
      };
    }

    // Show feedback colors
    if (optionIndex === currentQuestion.answer) {
      return {
        ...baseStyle,
        background: 'linear-gradient(45deg, #10b981, #059669)',
        border: '2px solid #10b981',
        color: 'white',
        fontWeight: '600'
      };
    }

    if (optionIndex === selectedAnswer && optionIndex !== currentQuestion.answer) {
      return {
        ...baseStyle,
        background: 'linear-gradient(45deg, #ef4444, #dc2626)',
        border: '2px solid #ef4444',
        color: 'white',
        fontWeight: '600'
      };
    }

    return {
      ...baseStyle,
      opacity: 0.6
    };
  };

  // Setup/Configuration Screen (show when quiz hasn't started and not loading)
  if (!quizStarted && !isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            marginBottom: '2rem'
          }}>
            <button
              onClick={onBack}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                marginBottom: '1rem'
              }}
            >
              ← Back to Chapter
            </button>
            
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '0.5rem'
            }}>
              🧠 AI-Powered MCQ Quiz
            </h1>
            <p style={{
              color: '#d1d5db',
              fontSize: '1.1rem'
            }}>
              {chapter} - Customize your quiz experience
            </p>
          </div>

          {/* Configuration */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <h2 style={{
              color: 'white',
              fontWeight: '600',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              🎯 Configure Your Quiz
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
              marginBottom: '2rem'
            }}>
              {/* Difficulty Selection */}
              <div>
                <label style={{
                  display: 'block',
                  color: '#fbbf24',
                  fontWeight: '600',
                  marginBottom: '0.75rem',
                  fontSize: '1rem'
                }}>
                  Difficulty Level
                </label>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  {(['easy', 'medium', 'hard'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      style={{
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        border: '2px solid',
                        borderColor: difficulty === level ? '#3b82f6' : 'rgba(255, 255, 255, 0.2)',
                        background: difficulty === level 
                          ? 'linear-gradient(45deg, #3b82f6, #8b5cf6)' 
                          : 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        cursor: 'pointer',
                        fontWeight: '600',
                        textTransform: 'capitalize',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {level} {level === 'easy' ? '📚' : level === 'medium' ? '🎯' : '🔥'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Count */}
              <div>
                <label style={{
                  display: 'block',
                  color: '#fbbf24',
                  fontWeight: '600',
                  marginBottom: '0.75rem',
                  fontSize: '1rem'
                }}>
                  Number of Questions
                </label>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}
                >
                  <option value={5} style={{ background: '#1f2937' }}>5 Questions (Quick)</option>
                  <option value={10} style={{ background: '#1f2937' }}>10 Questions (Standard)</option>
                  <option value={15} style={{ background: '#1f2937' }}>15 Questions (Extended)</option>
                  <option value={20} style={{ background: '#1f2937' }}>20 Questions (Comprehensive)</option>
                </select>
              </div>
            </div>

            {/* Difficulty Info */}
            <div style={{
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '2rem'
            }}>
              <h4 style={{
                color: '#60a5fa',
                marginBottom: '0.5rem'
              }}>
                {difficulty === 'easy' ? '📚 Easy' : difficulty === 'medium' ? '🎯 Medium' : '🔥 Hard'} Level
              </h4>
              <p style={{
                color: '#bfdbfe',
                fontSize: '0.9rem',
                margin: 0
              }}>
                {difficulty === 'easy' && 'Basic concepts and definitions - Perfect for getting started'}
                {difficulty === 'medium' && 'Application-based questions - Standard exam level'}
                {difficulty === 'hard' && 'Advanced problem solving - JEE/Competition level'}
              </p>
            </div>

            {/* Test API Button */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <button
                onClick={testAPI}
                style={{
                  background: 'rgba(59, 130, 246, 0.2)',
                  border: '1px solid rgba(59, 130, 246, 0.4)',
                  color: '#60a5fa',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}
              >
                🔧 Test API Connection
              </button>
              {apiTestResult && (
                <p style={{
                  marginTop: '0.5rem',
                  color: apiTestResult.includes('successful') ? '#10b981' : '#ef4444',
                  fontSize: '0.9rem'
                }}>
                  {apiTestResult}
                </p>
              )}
            </div>

            {/* Start Button */}
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={() => loadQuestions()}
                style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '1.1rem',
                  boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(16, 185, 129, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(16, 185, 129, 0.3)';
                }}
              >
                🚀 Generate & Start Quiz
              </button>
            </div>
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
              <button
                onClick={() => loadQuestions()}
                style={{
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#fca5a5',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  marginTop: '0.5rem'
                }}
              >
                🔄 Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Loading Screen
  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '3rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid rgba(59, 130, 246, 0.3)',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem auto'
          }}></div>
          <h2 style={{
            color: 'white',
            marginBottom: '0.5rem'
          }}>
            🤖 Generating Your Quiz
          </h2>
          <p style={{
            color: '#d1d5db'
          }}>
            AI is creating {questionCount} {difficulty} level questions for {chapter}...
          </p>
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

  // Score Screen
  if (showScore) {
    const percentage = ((score / questions.length) * 100).toFixed(1);
    
    const getScoreMessage = (percentage: number) => {
      if (percentage >= 90) return 'Outstanding! 🏆';
      if (percentage >= 80) return 'Excellent! 🌟';
      if (percentage >= 70) return 'Great Job! 👏';
      if (percentage >= 60) return 'Good Work! 👍';
      if (percentage >= 50) return 'Not Bad! 📚';
      return 'Keep Practicing! 💪';
    };

    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '24px',
          padding: '3rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center',
          maxWidth: '600px',
          width: '100%'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '1rem'
          }}>
            {Number(percentage) >= 80 ? '🎉' : Number(percentage) >= 60 ? '👏' : '📚'}
          </div>
          
          <h1 style={{
            color: 'white',
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem'
          }}>
            Quiz Complete!
          </h1>
          
          {/* Difficulty Level Badge */}
          <div style={{
            display: 'inline-block',
            background: difficulty === 'easy' 
              ? 'linear-gradient(45deg, #10b981, #059669)' 
              : difficulty === 'medium' 
              ? 'linear-gradient(45deg, #f59e0b, #d97706)' 
              : 'linear-gradient(45deg, #ef4444, #dc2626)',
            color: 'white',
            padding: '0.5rem 1.5rem',
            borderRadius: '25px',
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            border: `2px solid ${difficulty === 'easy' ? '#10b981' : difficulty === 'medium' ? '#f59e0b' : '#ef4444'}`,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}>
            {difficulty === 'easy' ? '📚 Easy Level' : difficulty === 'medium' ? '🎯 Medium Level' : '🔥 Hard Level'}
          </div>
          
          <p style={{
            color: '#d1d5db',
            fontSize: '1.2rem',
            marginBottom: '2rem'
          }}>
            {getScoreMessage(Number(percentage))}
          </p>

          <div style={{
            background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
            borderRadius: '16px',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '0.5rem'
            }}>
              {score}/{questions.length}
            </div>
            <div style={{
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: '600'
            }}>
              {percentage}% Score
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              background: 'rgba(16, 185, 129, 0.2)',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}>
              <div style={{ color: '#10b981', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {score}
              </div>
              <div style={{ color: '#6ee7b7', fontSize: '0.9rem' }}>
                Correct
              </div>
            </div>
            
            <div style={{
              background: 'rgba(239, 68, 68, 0.2)',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(239, 68, 68, 0.3)'
            }}>
              <div style={{ color: '#ef4444', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {questions.length - score}
              </div>
              <div style={{ color: '#fca5a5', fontSize: '0.9rem' }}>
                Wrong
              </div>
            </div>
            
            <div style={{
              background: 'rgba(59, 130, 246, 0.2)',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(59, 130, 246, 0.3)'
            }}>
              <div style={{ color: '#3b82f6', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {questions.length}
              </div>
              <div style={{ color: '#93c5fd', fontSize: '0.9rem' }}>
                Total
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={resetQuiz}
              style={{
                background: 'linear-gradient(45deg, #10b981, #059669)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem'
              }}
            >
              🔄 Take New Quiz
            </button>
            
            <button
              onClick={onBack}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem'
              }}
            >
              🏠 Back to Chapter
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Interface
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '1rem 2rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <button
            onClick={onBack}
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
            ← Back
          </button>
          
          <div style={{
            color: 'white',
            fontWeight: '600'
          }}>
            Question {currentIndex + 1} of {questions.length}
          </div>
          
          <div style={{
            color: '#fbbf24',
            fontWeight: '600'
          }}>
            Score: {score}/{questions.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        height: '4px'
      }}>
        <div style={{
          background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
          height: '100%',
          width: `${progress}%`,
          transition: 'width 0.3s ease'
        }}></div>
      </div>

      {/* Question */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '3rem 2rem'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          marginBottom: '2rem'
        }}>
          <h2 style={{
            color: 'white',
            fontSize: '1.25rem',
            lineHeight: '1.6',
            margin: 0
          }}>
            {currentQuestion?.question}
          </h2>
        </div>

        {/* Options */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {currentQuestion?.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              style={getOptionStyle(index)}
              onMouseEnter={(e) => {
                if (!showFeedback) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!showFeedback) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              <span style={{ fontWeight: '600', marginRight: '1rem' }}>
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div style={{
            marginTop: '2rem',
            padding: '1rem',
            borderRadius: '12px',
            background: selectedAnswer === currentQuestion.answer 
              ? 'rgba(16, 185, 129, 0.2)' 
              : 'rgba(239, 68, 68, 0.2)',
            border: selectedAnswer === currentQuestion.answer 
              ? '1px solid rgba(16, 185, 129, 0.3)' 
              : '1px solid rgba(239, 68, 68, 0.3)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '1.5rem',
              marginBottom: '0.5rem'
            }}>
              {selectedAnswer === currentQuestion.answer ? '✅' : '❌'}
            </div>
            <p style={{
              color: selectedAnswer === currentQuestion.answer ? '#6ee7b7' : '#fca5a5',
              fontWeight: '600',
              margin: 0
            }}>
              {selectedAnswer === currentQuestion.answer 
                ? 'Correct!' 
                : `Wrong! The correct answer is ${String.fromCharCode(65 + currentQuestion.answer)}`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}