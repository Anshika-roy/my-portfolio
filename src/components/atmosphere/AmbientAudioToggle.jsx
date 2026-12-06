import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import {
  disposeForestAudio,
  startForestAudio,
  stopForestAudio,
} from '../../utils/forestAudio';
import './AmbientAudioToggle.css';

/**
 * Floating muted-by-default Web Audio API botanical ambient soundscape toggle.
 */
export function AmbientAudioToggle() {
  const [playing, setPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleSound = async () => {
    const nextState = !playing;
    if (nextState) {
      setPlaying(true);
      const started = await startForestAudio();
      if (!started) setPlaying(false);
    } else {
      setPlaying(false);
      stopForestAudio();
    }
  };

  useEffect(() => {
    return () => {
      disposeForestAudio();
    };
  }, []);

  return (
    <button
      type="button"
      className={`ambient-audio-pill ${playing ? 'is-playing' : ''} ${
        prefersReducedMotion ? 'is-reduced' : ''
      }`}
      aria-pressed={playing}
      aria-label={playing ? 'Mute ambient forest soundscape' : 'Play ambient forest soundscape'}
      onClick={toggleSound}
    >
      <span className="ambient-audio-pill__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="ambient-audio-pill__label">
        {playing ? 'Forest Sound · On' : 'Sound · Off'}
      </span>
    </button>
  );
}
