import { useEffect, useState } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import './AtmosphereMoodOrb.css';

const MOODS = [
  { id: 'midnight', label: 'Canopy', accent: 'gold' },
  { id: 'aurora', label: 'Aurora', accent: 'lavender' },
  { id: 'rose', label: 'Petal Dusk', accent: 'blush' },
];

/**
 * Floating 3-mode botanical mood crystal that shifts the Enchanted Garden's
 * glowing highlight palette between Canopy Gold, Dream Aurora, and Petal Dusk.
 */
export function AtmosphereMoodOrb() {
  const [moodIndex, setMoodIndex] = useState(0);
  const currentMood = MOODS[moodIndex];

  useEffect(() => {
    const root = document.documentElement;
    if (currentMood.id === 'midnight') {
      delete root.dataset.forestMood;
    } else {
      root.dataset.forestMood = currentMood.id;
    }
  }, [currentMood.id]);

  const cycleMood = () => {
    const nextIdx = (moodIndex + 1) % MOODS.length;
    setMoodIndex(nextIdx);
    playBotanicalNote(MOODS[nextIdx].accent);
  };

  return (
    <button
      type="button"
      className={`mood-orb-pill mood-orb-pill--${currentMood.id}`}
      onClick={cycleMood}
      aria-label={`Atmosphere mood: ${currentMood.label}. Click to switch palette.`}
      title={`Atmosphere mood: ${currentMood.label}`}
    >
      <span className="mood-orb-pill__gem" aria-hidden="true" />
      <span className="mood-orb-pill__label">{currentMood.label}</span>
    </button>
  );
}
