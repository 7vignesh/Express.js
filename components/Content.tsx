
import React from 'react';
import type { Topic } from '../types';

interface ContentProps {
  topic: Topic;
}

export const Content: React.FC<ContentProps> = ({ topic }) => {
  return (
    <article className="prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-slate-100">
      <h2 className="text-3xl font-bold text-sky-400 border-b border-slate-700 pb-2 mb-6">
        {topic.title}
      </h2>
      <div>{topic.content}</div>
    </article>
  );
};
