
import React from 'react';
import type { Topic } from '../types';

interface SidebarProps {
  topics: Topic[];
  selectedTopic: Topic;
  onSelectTopic: (topic: Topic) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ topics, selectedTopic, onSelectTopic }) => {
  return (
    <aside className="w-full md:w-64 lg:w-72 bg-slate-950/70 p-4 sm:p-6 border-b md:border-b-0 md:border-r border-slate-800 flex-shrink-0">
      <div className="flex items-center space-x-3 mb-6">
        <svg className="w-8 h-8 text-sky-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
        </svg>
        <h1 className="text-xl font-bold text-slate-100">Express.js Guide</h1>
      </div>
      <nav>
        <ul>
          {topics.map((topic) => (
            <li key={topic.id} className="mb-1">
              <button
                onClick={() => onSelectTopic(topic)}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 text-sm ${
                  selectedTopic.id === topic.id
                    ? 'bg-sky-500/20 text-sky-300 font-semibold'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                {topic.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
