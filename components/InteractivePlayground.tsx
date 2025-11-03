
import React, { useState } from 'react';
import { generateExplanation } from '../services/geminiService';

export const InteractivePlayground: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const examples = [
    "What is `next()` in middleware?",
    "How to handle file uploads?",
    "Explain Express Routers.",
    "Best practices for security.",
  ];

  const handleExampleClick = (example: string) => {
    setPrompt(example);
    handleSubmit(example);
  };
  
  const handleSubmit = async (currentPrompt: string) => {
    if (!currentPrompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setExplanation('');

    try {
      const result = await generateExplanation(currentPrompt);
      setExplanation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleSubmit(prompt);
  }

  return (
    <div className="space-y-6">
      <p className="text-slate-300">
        Have a question about Express.js? Ask our AI assistant, powered by Gemini. Enter a concept or question below to get a detailed explanation and code example.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {examples.map((ex, i) => (
          <button 
            key={i} 
            onClick={() => handleExampleClick(ex)}
            disabled={isLoading}
            className="text-xs text-center p-2 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {ex}
          </button>
        ))}
      </div>

      <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Explain what res.locals does"
          className="flex-grow bg-slate-800 border border-slate-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-sky-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-sky-500 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : 'Explain'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-md">
          <p><strong>Error:</strong> {error}</p>
        </div>
      )}

      {explanation && (
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 mt-4">
          <h3 className="text-lg font-semibold text-sky-400 mb-2">Explanation</h3>
          <div className="prose prose-invert max-w-none prose-p:text-slate-300 prose-pre:bg-slate-900/70 prose-pre:text-amber-200">
             <pre className="whitespace-pre-wrap font-sans">{explanation}</pre>
          </div>
        </div>
      )}
    </div>
  );
};
