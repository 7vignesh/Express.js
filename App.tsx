
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Content } from './components/Content';
import { TOPICS } from './constants/topics';
import type { Topic } from './types';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic>(TOPICS[0]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar
        topics={TOPICS}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <Content topic={selectedTopic} />
        </div>
      </main>
    </div>
  );
};

export default App;
