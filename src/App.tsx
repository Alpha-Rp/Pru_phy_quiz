import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import PhysicsPage from "./components/PhysicsPage";
import ChapterPage from "./components/ChapterPage";
import MCQQuiz from "./components/MCQQuiz.js";
import QuestionPaperPage from "./components/QuestionPaperPage.js";

type AppState = {
  currentPage: 'dashboard' | 'physics' | 'chapter' | 'mcq' | 'question-paper';
  selectedChapter?: string;
};

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'dashboard'
  });

  const navigateToPage = (page: string, chapter?: string) => {
    setAppState({
      currentPage: page as AppState['currentPage'],
      selectedChapter: chapter
    });
  };

  const goBack = () => {
    switch (appState.currentPage) {
      case 'physics':
        setAppState({ currentPage: 'dashboard' });
        break;
      case 'chapter':
        setAppState({ currentPage: 'physics' });
        break;
      case 'mcq':
      case 'question-paper':
        setAppState({ 
          currentPage: 'chapter',
          selectedChapter: appState.selectedChapter
        });
        break;
      default:
        setAppState({ currentPage: 'dashboard' });
    }
  };

  return (
    <div className="App">
      {appState.currentPage === 'dashboard' && (
        <Dashboard onNavigate={navigateToPage} />
      )}
      
      {appState.currentPage === 'physics' && (
        <PhysicsPage onNavigate={navigateToPage} onBack={goBack} />
      )}
      
      {appState.currentPage === 'chapter' && appState.selectedChapter && (
        <ChapterPage 
          chapter={appState.selectedChapter} 
          onNavigate={navigateToPage} 
          onBack={goBack} 
        />
      )}
      
      {appState.currentPage === 'mcq' && appState.selectedChapter && (
        <MCQQuiz 
          chapter={appState.selectedChapter} 
          onBack={goBack} 
        />
      )}
      
      {appState.currentPage === 'question-paper' && appState.selectedChapter && (
        <QuestionPaperPage 
          chapter={appState.selectedChapter} 
          onBack={goBack} 
        />
      )}
    </div>
  );
}