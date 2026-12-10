/* import { useState } from 'react';

import type { Tab } from './hook/types';

import { useStories } from './hook/useStories';

import { TabBar } from './components/TabBar';
import { StoryCard } from './components/StoryCard';
import { Loading, Empty, ErrorBox } from './components/States';

import './App.css'

export default function App() {
  const [tab, setTab] = useState<Tab>('top');
  const { stories, loading, error, retry } = useStories(tab);

  return (
    <div className="app">
      <header className="header">
        <h1>Tech Radar</h1>
        <p className="subtitle">Latest news for developers, from Hacker News</p>
      </header>

      <TabBar active={tab} onChange={setTab}></TabBar>

      <main className="list">
        {loading && <Loading />}
        {!loading && error && (
          <ErrorBox message={error} onRetry={retry} />
        )}
        {!loading && error && stories.length === 0 && <Empty />}
        {!loading && error && stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </main>

      <footer className="footer">Data from Hacker News</footer>
    </div>
  )
} */

//////////////

import { useState } from 'react';

import type { Tab } from './hook/types';

import { useStories } from './hook/useStories';

import { TabBar } from './components/TabBar';
import { StoryCard } from './components/StoryCard';
import { Loading, Empty, ErrorBox } from './components/States';

import './App.css'

export default function App() {
  const [tab, setTab] = useState<Tab>('top');
  const { stories, loading, error, retry } = useStories(tab);

  return (
    <div className="app">
      <header className="header">
        <h1>Tech Radar</h1>
        <p className="subtitle">Latest news for developers, from Hacker News</p>
      </header>

      <TabBar active={tab} onChange={setTab} />

      <main className="list">
        {loading && <Loading />}

        {!loading && error && <ErrorBox message={error} onRetry={retry} />}

        {!loading && !error && stories.length === 0 && <Empty />}

        {!loading && !error && stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </main>

      <footer className="footer">Data from Hacker News</footer>
    </div>
  )
}

