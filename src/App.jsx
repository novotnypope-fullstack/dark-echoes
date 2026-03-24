import { useState } from 'react';
import { episodeList } from './data';
import './index.css';

function EpisodeList({ episodes, selected, onSelectEpisode }) {
  return (
    <ul className="episode-list">
      {episodes.map((episode) => (
        <li 
          key={episode.id}
          className={selected?.id === episode.id ? 'selected' : ''}
          onClick={() => onSelectEpisode(episode)}
        >
          {episode.title}
        </li>
      ))}
    </ul>
  );
}

function EpisodeDetail({ episode }) {
  if (!episode) {
    return <p className="no-selection">Pick an episode to get started</p>;
  }

  return (
    <div className="episode-detail">
      <h2>Episode {episode.id}: {episode.title}</h2>
      <p>{episode.description}</p>
    </div>
  );
}

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <div className="app">
      <h1>Dark Echoes</h1>
      <div className="container">
        <EpisodeList 
          episodes={episodes}
          selected={selectedEpisode}
          onSelectEpisode={setSelectedEpisode}
        />
        <EpisodeDetail episode={selectedEpisode} />
      </div>
    </div>
  );
}
