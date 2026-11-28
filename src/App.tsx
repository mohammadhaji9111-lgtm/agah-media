import {useEffect, useState} from 'react';
import {ImageLightboxModal} from './components/ImageLightboxModal.tsx';
import {LandingPage} from './components/LandingPage.tsx';
import {QuizFlow} from './components/QuizFlow.tsx';
import {TopBar} from './components/TopBar.tsx';
import {drawNextDidYouKnowTip, type DidYouKnowTip} from './data/didYouKnow.ts';
import type {LightboxPayload, QuizViewState, ThemeMode} from './types/quiz.ts';
import {syncLocalQuiz} from './utils/quizStorage.ts';
import {
  applyThemeToDocument,
  getInitialThemeMode,
  persistThemeMode,
} from './utils/theme.ts';

type AppView = 'landing' | 'quiz';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialThemeMode());
  const [didYouKnowTip, setDidYouKnowTip] = useState<DidYouKnowTip | null>(() => {
    try {
      return drawNextDidYouKnowTip(window.localStorage);
    } catch {
      return drawNextDidYouKnowTip(null);
    }
  });
  const [quizSummary, setQuizSummary] = useState<QuizViewState | null>(() => syncLocalQuiz());
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    persistThemeMode(next);
  };

  const handleStartQuiz = () => {
    setView('quiz');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleGoHome = () => {
    setView('landing');
    setQuizSummary(syncLocalQuiz());
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div
      className="min-h-screen bg-[#FAF6EB] text-[#0A3528] dark:bg-[#06151B] dark:text-[#F4FBF8] transition-colors duration-200"
      dir="rtl"
    >
      <TopBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onStartQuiz={handleStartQuiz}
        onGoHome={handleGoHome}
        inSubView={view !== 'landing'}
      />

      {view === 'landing' && (
        <LandingPage
          hasResumeAttempt={Boolean(quizSummary)}
          didYouKnowTip={didYouKnowTip}
          onDismissDidYouKnow={() => setDidYouKnowTip(null)}
          onStartQuiz={handleStartQuiz}
          onZoomImage={setLightboxItem}
        />
      )}

      {view === 'quiz' && (
        <QuizFlow
          onQuizStateChange={setQuizSummary}
          onBackHome={handleGoHome}
        />
      )}

      <ImageLightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
