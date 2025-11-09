'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const productionStack = [
  {
    title: 'Research',
    spotlight: 'Discover insights with precision',
    tools: [
      { name: 'Socialsonic', note: 'Audience-first listening and trend intelligence.' }
    ]
  },
  {
    title: 'Script Writing',
    spotlight: 'Craft narratives that resonate',
    tools: [
      { name: 'Poppy AI', note: 'Punchy scripts with personality and pacing.' },
      { name: 'Subscribr', note: 'Long-form storytelling refined for retention.' }
    ]
  },
  {
    title: 'AI Voice',
    spotlight: 'Bring the message to life',
    tools: [
      { name: 'Eleven Labs', note: 'Hyper-realistic vocal nuance and emotion.' },
      { name: 'Play.ht', note: 'Scalable voice cloning for every language.' }
    ]
  },
  {
    title: 'AI Avatars',
    spotlight: 'Human presence with zero studio time',
    tools: [
      { name: 'Heygen', note: 'Expressive presenters in minutes.' },
      { name: 'Synthesia', note: 'Enterprise-ready avatar production.' }
    ]
  },
  {
    title: 'AI Video',
    spotlight: 'Cinematic visuals at machine speed',
    tools: [
      { name: 'Kling AI', note: 'Dynamic storytelling with 3D motion.' },
      { name: 'Veo3', note: 'Photorealistic generative filmmaking.' }
    ]
  },
  {
    title: 'Image Upscaler',
    spotlight: 'Sharpen every frame',
    tools: [
      { name: 'Topaz', note: 'Detail restoration for production masters.' },
      { name: 'Magnific', note: 'Hallucination-free enhancement for creative teams.' }
    ]
  },
  {
    title: 'Image Generation',
    spotlight: 'Visual concepts on demand',
    tools: [
      { name: 'Recraft', note: 'Brand-safe style control and iterations.' },
      { name: 'Ideogram', note: 'Typography-perfect image prompts.' }
    ]
  },
  {
    title: 'Music Generation',
    spotlight: 'Score every moment',
    tools: [
      { name: 'Suno AI', note: 'Radio-ready tracks from prompts.' },
      { name: 'Aiva', note: 'Emotive orchestration for storytelling.' }
    ]
  },
  {
    title: 'Video Editing',
    spotlight: 'Polish and publish fast',
    tools: [
      { name: 'Captions', note: 'Creator-grade edits with viral overlays.' },
      { name: 'InVideo', note: 'Template-driven finishing in the browser.' }
    ]
  }
];

export default function Page() {
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const script = useMemo(() => {
    const intro = 'Here is the end-to-end AI production stack for a standout multimedia experience.';
    const sections = productionStack
      .map(({ title, tools, spotlight }) => {
        const toolLine = tools
          .map(({ name, note }) => `${name}, ${note}`)
          .join(' Next, ');
        return `${title}. ${spotlight}. ${toolLine}.`;
      })
      .join(' ');
    const outro = 'Together, these systems orchestrate research, story, visuals, sound, and delivery into one cohesive voice.';
    return `${intro} ${sections} ${outro}`;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const synth = window.speechSynthesis;

    const loadVoices = () => {
      const available = synth
        .getVoices()
        .filter((voice) => voice.lang.toLowerCase().startsWith('en'));
      setVoices(available);
      if (!selectedVoice && available.length) {
        setSelectedVoice(available[0].name);
      }
    };

    loadVoices();
    synth.addEventListener('voiceschanged', loadVoices);

    return () => {
      synth.removeEventListener('voiceschanged', loadVoices);
    };
  }, [selectedVoice]);

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !script.trim()) return;

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(script);
    const voice = voices.find((item) => item.name === selectedVoice);
    if (voice) {
      utterance.voice = voice;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    utteranceRef.current = utterance;
    setSpeaking(true);
    synth.speak(utterance);
  };

  const handleStop = () => {
    if (typeof window === 'undefined') return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeaking(false);
  };

  return (
    <main>
      <h1>Voice of the AI Production Stack</h1>
      <p>
        Press play to hear a narrated journey across the creative automation toolkit, or dive into each stage
        below to explore the highlights.
      </p>

      <div className="voice-controls">
        <button onClick={speaking ? handleStop : handleSpeak}>
          {speaking ? 'Stop Voiceover' : 'Play Voiceover'}
        </button>
        <label>
          <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8' }}>
            Voice
          </span>
          <select value={selectedVoice} onChange={(event) => setSelectedVoice(event.target.value)}>
            {voices.length ? (
              voices.map((voice) => (
                <option key={voice.name} value={voice.name}>
                  {voice.name} {voice.default ? '(Default)' : ''}
                </option>
              ))
            ) : (
              <option value="">Enable speech synthesis in your browser</option>
            )}
          </select>
        </label>
        <label>
          <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8' }}>
            Rate
          </span>
          <input
            type="range"
            min="0.5"
            max="1.75"
            step="0.05"
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
          />
        </label>
        <label>
          <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8' }}>
            Pitch
          </span>
          <input
            type="range"
            min="0.5"
            max="1.75"
            step="0.05"
            value={pitch}
            onChange={(event) => setPitch(Number(event.target.value))}
          />
        </label>
      </div>

      <section>
        <div
          style={{
            background: 'rgba(30, 41, 59, 0.65)',
            borderRadius: '14px',
            padding: '1.5rem',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            marginTop: '2rem'
          }}
        >
          <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#a5b4fc' }}>
            Voiceover Script
          </div>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', color: '#e2e8f0' }}>{script}</p>
        </div>
      </section>

      {productionStack.map((group) => (
        <section key={group.title}>
          <div className="section-title">
            <span style={{ width: '8px', height: '8px', background: '#6366f1', borderRadius: '999px' }} />
            {group.title}
          </div>
          <p>{group.spotlight}</p>
          <div className="section-grid">
            {group.tools.map((tool) => (
              <div className="chip" key={tool.name}>
                <div>
                  <strong>{tool.name}</strong>
                  <span>{tool.note}</span>
                </div>
                <span style={{ fontSize: '1.5rem' }}>🔊</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
