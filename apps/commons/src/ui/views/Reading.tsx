import { useState } from 'react';
import publications from '../../../../../articles/catalog.json';

const topics = [...new Set(publications.map((entry) => entry.topic))].sort();
const kitArticles = 'https://github.com/agentictrustlabs/agentic-primitives/blob/main/articles/';
const pageSize = 8;

export function Reading() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [limit, setLimit] = useState(pageSize);
  const term = query.trim().toLowerCase();
  const matches = publications.filter((entry) =>
    (!topic || entry.topic === topic) &&
    [entry.title, entry.topic, entry.source, entry.summary].some((value) => value.toLowerCase().includes(term)),
  );

  function reset() {
    setQuery('');
    setTopic('');
    setLimit(pageSize);
  }

  return (
    <section className="reading" aria-labelledby="reading-title">
      <h2 id="reading-title">Reading shelf</h2>
      <p>Published essays and field notes from Agentic Primitives, LinkedIn, RichCanvas and Poker Night.</p>
      <div className="reading-controls">
        <div>
          <label htmlFor="article-search">Search articles</label>
          <input id="article-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} />
        </div>
        <div>
          <label htmlFor="article-topic">Topic</label>
          <select id="article-topic" value={topic} onChange={(event) => { setTopic(event.target.value); setLimit(pageSize); }}>
            <option value="">All topics</option>
            {topics.map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>
      </div>
      <div className="row">
        <p role="status" className="muted">{matches.length} {matches.length === 1 ? 'article' : 'articles'}</p>
        {(topic || query) && <button className="link" onClick={reset}>Clear filters</button>}
      </div>
      <ul className="reading-list">
        {matches.slice(0, limit).map((entry) => (
          <li key={entry.file}>
            <p className="muted">{entry.source} · {entry.topic}{entry.date && <> · <time dateTime={entry.date}>{entry.date}</time></>}</p>
            <h3><a href={kitArticles + entry.file}>{entry.title}</a></h3>
            <p>{entry.summary}</p>
            <a href={entry.url}>Publisher’s edition</a>
            {entry.linkedin && <> · <a href={entry.linkedin}>LinkedIn edition</a></>}
          </li>
        ))}
      </ul>
      {!matches.length && <p>Try a different title, topic or publisher.</p>}
      {matches.length > limit && <button className="ghost" onClick={() => setLimit(limit + pageSize)}>Show more articles</button>}
    </section>
  );
}
