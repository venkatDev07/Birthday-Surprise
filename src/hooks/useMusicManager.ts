import { useEffect, useRef, useCallback } from 'react';
import { Howl } from 'howler';

/**
 * All URLs are from Internet Archive (archive.org) — public domain / open access.
 * These are direct .mp3 download links that work in any browser.
 * The archive.org download URL format: https://archive.org/download/<identifier>/<filename>
 */
const TRACKS: Record<number, string[]> = {
  // Phase 1 & 2 — Romantic / emotional piano
  1: [
    'https://archive.org/download/piano-music/Romantic%20Piano%20Music.mp3',
    'https://archive.org/download/piano-music/Beautiful%20Relaxing%20Piano%20Music.mp3',
  ],
  // Phase 3 — Playful / upbeat (healing/bright piano)
  3: [
    'https://archive.org/download/piano-music/Healing%20Piano%20Music.mp3',
  ],
  // Phase 4 & 5 — Inspiring / gentle
  4: [
    'https://archive.org/download/piano-music/Relaxing%20Piano%20Music.mp3',
  ],
  // Phase 6 — Grand / cinematic finale
  6: [
    'https://archive.org/download/piano-music/Piano%20Music.mp3',
  ],
};

/** Map every phase to which track group to use */
const PHASE_TO_TRACK: Record<number, number> = {
  1: 1, 2: 1,   // romantic
  3: 3,         // playful
  4: 4, 5: 4,   // gentle
  6: 6,         // grand
};

// ---------------------------------------------------------------------------
// Web Audio API fallback — generates a looping soft ambient chord pad
// ---------------------------------------------------------------------------
let audioCtx: AudioContext | null = null;
const activeFallbackNodes: AudioNode[] = [];

function stopFallbackTone() {
  activeFallbackNodes.forEach((n) => {
    try { (n as OscillatorNode).stop(); } catch (_) {}
  });
  activeFallbackNodes.length = 0;
}

// Pentatonic love chord frequencies for each phase
const PHASE_CHORDS: Record<number, number[]> = {
  1: [261.63, 329.63, 392.00, 523.25],  // C maj — warm romantic
  3: [293.66, 369.99, 440.00, 587.33],  // D maj — bright playful
  4: [349.23, 440.00, 523.25, 698.46],  // F maj — gentle inspiring
  6: [220.00, 277.18, 329.63, 440.00],  // A min — grand emotional
};

function playFallbackTone(phase: number) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    stopFallbackTone();

    const group = PHASE_TO_TRACK[phase] || 1;
    const freqs = PHASE_CHORDS[group] || PHASE_CHORDS[1];

    freqs.forEach((freq, i) => {
      const osc = audioCtx!.createOscillator();
      const gain = audioCtx!.createGain();
      const lfo = audioCtx!.createOscillator();
      const lfoGain = audioCtx!.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;

      // Gentle tremolo via LFO
      lfo.type = 'sine';
      lfo.frequency.value = 0.3 + i * 0.05;
      lfoGain.gain.value = freq * 0.01;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.value = 0.018 - i * 0.003;
      osc.connect(gain);
      gain.connect(audioCtx!.destination);

      osc.start();
      lfo.start();
      activeFallbackNodes.push(osc, lfo);
    });
  } catch (_) {
    // Audio totally unsupported — silent fail
  }
}

// ---------------------------------------------------------------------------
// Howl manager
// ---------------------------------------------------------------------------
let howlInstance: Howl | null = null;
let currentHowlPhase = -1;

function stopHowl() {
  if (howlInstance) {
    try {
      howlInstance.fade(howlInstance.volume(), 0, 1000);
      setTimeout(() => {
        try { howlInstance?.stop(); howlInstance?.unload(); } catch (_) {}
        howlInstance = null;
      }, 1100);
    } catch (_) {
      howlInstance = null;
    }
  }
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useMusicManager(phase: number, soundEnabled: boolean) {
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const startMusic = useCallback((p: number) => {
    if (!soundEnabledRef.current || p === 0) return;

    const trackGroup = PHASE_TO_TRACK[p];
    if (!trackGroup || currentHowlPhase === trackGroup) return; // already playing right track
    currentHowlPhase = trackGroup;

    stopHowl();
    stopFallbackTone();

    const srcs = TRACKS[trackGroup] || TRACKS[1];

    howlInstance = new Howl({
      src: srcs,
      loop: true,
      volume: 0,
      html5: true,          // streams instead of loading fully — key for large files
      preload: true,
      onplay: () => {
        howlInstance?.fade(0, 0.4, 2500);
      },
      onloaderror: (_id: number, err: unknown) => {
        console.warn('[Music] Howl load error, falling back to Web Audio tone', err);
        howlInstance = null;
        currentHowlPhase = -1;
        playFallbackTone(p);
      },
      onplayerror: (_id: number, err: unknown) => {
        console.warn('[Music] Howl play error', err);
        // Browser blocked autoplay — wait for user gesture
        howlInstance?.once('unlock', () => {
          howlInstance?.play();
        });
      },
    });

    howlInstance.play();
  }, []);

  const stopAll = useCallback(() => {
    stopHowl();
    stopFallbackTone();
    currentHowlPhase = -1;
  }, []);

  // Phase changes → start new track
  useEffect(() => {
    if (phase === 0) return;
    if (soundEnabled) {
      startMusic(phase);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Sound toggle
  useEffect(() => {
    if (!soundEnabled) {
      stopAll();
    } else if (phase > 0) {
      currentHowlPhase = -1; // force re-start
      startMusic(phase);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundEnabled]);

  // Cleanup
  useEffect(() => () => stopAll(), [stopAll]);
}
