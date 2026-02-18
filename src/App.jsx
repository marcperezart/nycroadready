import React, { useState } from 'react';
import './App.css';
import { Level1Gameplay } from './Level1Gameplay';

const levels = [
  { id: 1, name: 'The Quiet Side Street', location: 'Fresh Meadows, Queens', status: 'completed' },
  { id: 2, name: 'The Double Parked Dilemma', location: 'Richmond Hill, Queens', status: 'active' },
  { id: 3, name: 'The All-Way Stop', location: 'Seaview, Brooklyn', status: 'locked' },
  { id: 4, name: 'The Busy Boulevard', location: 'Jamaica Ave, Queens', status: 'locked' },
  { id: 5, name: 'The Official DMV Test Site', location: 'Red Hook, Brooklyn', status: 'locked' },
];

function App() {
  const [activeLevel, setActiveLevel] = useState(levels[1]);
  const [mode, setMode] = useState('practice');
  const [inGame, setInGame] = useState(false);

  if (inGame) {
    return <Level1Gameplay onExit={() => setInGame(false)} />;
  }

  return (
    <div className="dashboard">
      <header>
        <div className="logo">NYC ROAD READY</div>
        <div className="progress-container">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LICENSE PROGRESS</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '45%' }}></div>
          </div>
          <span style={{ fontWeight: '700' }}>45%</span>
        </div>
        <div className="profile">
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontWeight: '800' }}>JS</div>
        </div>
      </header>

      <aside className="side-panel">
        <h3>PROGRESS MAP</h3>
        <div className="level-list">
          {levels.map((l) => (
            <div
              key={l.id}
              className={`level-item ${activeLevel.id === l.id ? 'active' : ''} ${l.status}`}
              onClick={() => l.status !== 'locked' && setActiveLevel(l)}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                borderRadius: '12px',
                background: activeLevel.id === l.id ? 'rgba(255, 204, 0, 0.1)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeLevel.id === l.id ? 'var(--primary)' : 'transparent'}`,
                cursor: l.status === 'locked' ? 'not-allowed' : 'pointer',
                opacity: l.status === 'locked' ? 0.5 : 1
              }}
            >
              <div style={{ fontSize: '0.7rem', color: 'var(--primary)', marginBottom: '0.2rem' }}>LEVEL {l.id}</div>
              <div style={{ fontWeight: '600' }}>{l.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l.location}</div>
            </div>
          ))}
        </div>
      </aside>

      <main className="main-content">
        <div className="map-view">
          {/* Placeholder for a stylized NYC map */}
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ opacity: 0.2, fontSize: '4rem' }}>NYC</h2>
            <div style={{ position: 'absolute', top: '40%', left: '60%', width: '20px', height: '20px', background: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 20px var(--primary)', animation: 'pulse 2s infinite' }}></div>
          </div>
        </div>

        <div className="level-detail-card" style={{ padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)' }}>{activeLevel.name}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{activeLevel.location}</p>
            </div>
            <div className="difficulty" style={{ background: 'rgba(255,255,255,0.1)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem' }}>
              DIFFICULTY: MODERATE
            </div>
          </div>

          <p style={{ marginBottom: '1.5rem' }}>
            Master the art of yielding and spatial awareness in the narrow, busy streets of Richmond Hill.
            Watch out for double-parked delivery trucks and aggressive school buses.
          </p>

          <button
            className="btn-primary"
            style={{ height: '54px', fontSize: '1.1rem' }}
            onClick={() => setInGame(true)}
          >
            START MISSION
          </button>
        </div>
      </main>

      <aside className="side-panel">
        <h3>COACH CORNER</h3>
        <div className="coach-tip">
          <strong>MIRROR CHECK MISSING</strong>
          <p>You missed checking your blind spot 3 times in your last run. Focus on the right side-mirror!</p>
        </div>

        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>AVG SPEED</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>22 MPH</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>SIGNAL %</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent-green)' }}>92%</div>
          </div>
        </div>

        <h3>RECENT ERRORS</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(255, 59, 48, 0.1)', borderLeft: '4px solid var(--accent-red)' }}>
            Rolling Stop at Stop Sign
          </div>
          <div style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(255, 59, 48, 0.1)', borderLeft: '4px solid var(--accent-red)' }}>
            Incorrect Hand Position
          </div>
        </div>
      </aside>

      <footer className="footer-nav">
        <div className="mode-toggle">
          <button
            className={`mode-btn ${mode === 'practice' ? 'active' : ''}`}
            onClick={() => setMode('practice')}
          >
            PRACTICE
          </button>
          <button
            className={`mode-btn ${mode === 'test' ? 'active' : ''}`}
            onClick={() => setMode('test')}
          >
            TEST MODE
          </button>
        </div>
      </footer>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;
