import React, { useState } from "react";
import AgeCalculatorPage from "./pages/AgeCalculatorPage";
import CountdownPage from "./pages/CountdownPage";
import ResultDisplay from "./components/ResultDisplay";
import type { Result } from "./types";



// Removed unused top-level state and function referencing 'Page'


export default function App() {
  const [currentPage, setCurrentPage] = useState<'age' | 'countdown'>('age');
  const [result, setResult] = useState<Result>({ years: '--', months: '--', days: '--' });

  const navigate = (path: 'age' | 'countdown') => {
    setCurrentPage(path);
    setResult({ years: '--', months: '--', days: '--' });
  };

  return (
    <main className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl flex flex-col gap-8">
        {currentPage === 'age' ? (
          <AgeCalculatorPage navigate={navigate} setResult={setResult} />
        ) : (
          <CountdownPage navigate={navigate} setResult={setResult} />
        )}
        <ResultDisplay result={result} />
      </div>

      <footer className="text-center mt-8 text-gray-500 text-sm">
        <p>
          Design inspirado por <a href="https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Frontend Mentor</a>.
        </p>
      </footer>
    </main>
  );
}
