import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Sky, Stars } from '@react-three/drei';
import { GameEnvironment } from './GameEnvironment';
import { Car } from './Car';

export function Level1Gameplay({ onExit }) {
    const [coachMessage, setCoachMessage] = useState("");
    const carRef = useRef();

    // Unified Input State
    const [inputs, setInputs] = useState({
        gas: false,
        brake: false,
        steering: 0,
        gear: 'P',
        signal: 'none'
    });

    // Robust Keyboard Handling
    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key.toLowerCase();
            if (key === 'arrowup' || key === 'w') setInputs(i => ({ ...i, gas: true }));
            if (key === 'arrowdown' || key === 's' || key === ' ') setInputs(i => ({ ...i, brake: true }));
            if (key === 'arrowleft' || key === 'a') setInputs(i => ({ ...i, steering: -1 }));
            if (key === 'arrowright' || key === 'd') setInputs(i => ({ ...i, steering: 1 }));

            // Gear shortcuts
            if (key === 'p') setInputs(i => ({ ...i, gear: 'P' }));
            if (key === 'r') setInputs(i => ({ ...i, gear: 'R' }));
            if (key === 'd') setInputs(i => ({ ...i, gear: 'D' }));
        };

        const handleKeyUp = (e) => {
            const key = e.key.toLowerCase();
            if (key === 'arrowup' || key === 'w') setInputs(i => ({ ...i, gas: false }));
            if (key === 'arrowdown' || key === 's' || key === ' ') setInputs(i => ({ ...i, brake: false }));
            if (key === 'arrowleft' || key === 'a' || key === 'arrowright' || key === 'd') setInputs(i => ({ ...i, steering: 0 }));
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    const handleRestart = () => {
        if (carRef.current) {
            carRef.current.reset();
            setCoachMessage("SESSION RESTARTED. Position normalized.");
            setTimeout(() => setCoachMessage(""), 2000);
            setInputs(prev => ({ ...prev, gear: 'P', gas: false, brake: false, steering: 0 }));
        }
    };

    return (
        <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative', overflow: 'hidden', userSelect: 'none', fontFamily: '"Inter", sans-serif' }}>
            <Canvas shadows camera={{ position: [0, 5, 12], fov: 50 }}>
                <Sky sunPosition={[100, 20, 100]} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Physics gravity={[0, -9.81, 0]}>
                    <GameEnvironment />
                    <Car ref={carRef} setCoachMessage={setCoachMessage} inputs={inputs} />
                </Physics>
            </Canvas>

            {/* PREMIUM HUD */}
            <div style={{ position: 'absolute', top: '30px', left: '30px', background: 'rgba(0,0,0,0.9)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', color: 'white', backdropFilter: 'blur(20px)', zIndex: 100, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                <div style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: '900', letterSpacing: '2px', textTransform: 'uppercase' }}>Session Active</div>
                <h3 style={{ margin: '8px 0', fontSize: '1.4rem', fontWeight: '800' }}>NYC Road Ready</h3>
                <p style={{ margin: '0', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>Level 1: The Quiet Side Street</p>
                <button onClick={handleRestart} style={{ marginTop: '20px', background: 'var(--primary)', border: 'none', padding: '10px 24px', borderRadius: '10px', fontWeight: '900', cursor: 'pointer', width: '100%', transition: 'transform 0.2s', fontSize: '0.9rem' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>RESTART MISSION</button>
            </div>

            {/* STEERING & SIGNALS */}
            <div style={{ position: 'absolute', bottom: '50px', left: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', zIndex: 100 }}>
                <div
                    style={{
                        width: '220px', height: '220px', borderRadius: '50%', border: '12px solid #1a1a1a', position: 'relative',
                        transform: `rotate(${inputs.steering * 135}deg)`, transition: 'transform 0.15s ease-out',
                        background: 'conic-gradient(#111 0deg, #333 90deg, #111 180deg, #333 270deg, #111 360deg)',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.8)', cursor: 'grab'
                    }}
                    onMouseDown={(e) => {
                        const startX = e.clientX;
                        const onMove = (moveEvent) => {
                            const delta = (moveEvent.clientX - startX) / 110;
                            setInputs(i => ({ ...i, steering: Math.max(Math.min(delta, 1), -1) }));
                        };
                        const onUp = () => {
                            window.removeEventListener('mousemove', onMove);
                            window.removeEventListener('mouseup', onUp);
                            setInputs(i => ({ ...i, steering: 0 }));
                        };
                        window.addEventListener('mousemove', onMove);
                        window.addEventListener('mouseup', onUp);
                    }}
                >
                    <div style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)', width: '40px', height: '12px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                </div>

                <div style={{ display: 'flex', gap: '40px' }}>
                    <button
                        onMouseDown={() => setInputs(i => ({ ...i, signal: i.signal === 'left' ? 'none' : 'left' }))}
                        style={{ width: '70px', height: '70px', borderRadius: '50%', background: inputs.signal === 'left' ? '#4CD964' : 'rgba(255,255,255,0.08)', color: 'white', border: '2px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontSize: '1.6rem', backdropFilter: 'blur(15px)', transition: 'all 0.3s', boxShadow: inputs.signal === 'left' ? '0 0 30px #4CD964' : 'none' }}
                    >
                        ⬅️
                    </button>
                    <button
                        onMouseDown={() => setInputs(i => ({ ...i, signal: i.signal === 'right' ? 'none' : 'right' }))}
                        style={{ width: '70px', height: '70px', borderRadius: '50%', background: inputs.signal === 'right' ? '#4CD964' : 'rgba(255,255,255,0.08)', color: 'white', border: '2px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontSize: '1.6rem', backdropFilter: 'blur(15px)', transition: 'all 0.3s', boxShadow: inputs.signal === 'right' ? '0 0 30px #4CD964' : 'none' }}
                    >
                        ➡️
                    </button>
                </div>
            </div>

            {/* PEDALS */}
            <div style={{ position: 'absolute', bottom: '50px', right: '180px', display: 'flex', gap: '40px', alignItems: 'flex-end', zIndex: 100 }}>
                <div
                    onMouseDown={() => setInputs(i => ({ ...i, brake: true }))}
                    onMouseUp={() => setInputs(i => ({ ...i, brake: false }))}
                    onMouseLeave={() => setInputs(i => ({ ...i, brake: false }))}
                    style={{
                        width: '130px', height: '160px', background: inputs.brake ? '#444' : '#1a1a1a',
                        borderRadius: '16px', border: '6px solid #333', cursor: 'pointer',
                        transform: inputs.brake ? 'scale(0.92)' : 'scale(1)',
                        transition: 'all 0.1s', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.6)', userSelect: 'none'
                    }}
                >
                    <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '900', letterSpacing: '2px' }}>BRAKE</span>
                </div>

                <div
                    onMouseDown={() => setInputs(i => ({ ...i, gas: true }))}
                    onMouseUp={() => setInputs(i => ({ ...i, gas: false }))}
                    onMouseLeave={() => setInputs(i => ({ ...i, gas: false }))}
                    style={{
                        width: '100px', height: '210px', background: inputs.gas ? 'var(--primary-dark)' : 'var(--primary)',
                        borderRadius: '16px', border: '6px solid #886600', cursor: 'pointer',
                        transform: inputs.gas ? 'scale(0.92)' : 'scale(1)',
                        transition: 'all 0.1s', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.6)', userSelect: 'none'
                    }}
                >
                    <span style={{ fontSize: '0.9rem', color: 'black', fontWeight: '900', letterSpacing: '2px' }}>GAS</span>
                </div>
            </div>

            {/* GEARS */}
            <div style={{ position: 'absolute', bottom: '50px', right: '50px', background: 'rgba(0,0,0,0.95)', padding: '20px 15px', borderRadius: '50px', border: '2px solid #222', display: 'flex', flexDirection: 'column', gap: '20px', backdropFilter: 'blur(20px)', zIndex: 100 }}>
                {['P', 'R', 'D'].map(g => (
                    <div
                        key={g}
                        onClick={() => setInputs(i => ({ ...i, gear: g }))}
                        style={{
                            width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: inputs.gear === g ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: inputs.gear === g ? 'black' : 'white',
                            fontWeight: '900', cursor: 'pointer', border: inputs.gear === g ? 'none' : '1px solid rgba(255,255,255,0.1)',
                            transition: 'all 0.3s', fontSize: '1.2rem'
                        }}
                    >
                        {g}
                    </div>
                ))}
            </div>

            {/* COACH MESSAGES */}
            {coachMessage && (
                <div style={{ position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255, 59, 48, 0.98)', color: 'white', padding: '2rem 4rem', borderRadius: '28px', fontWeight: '900', fontSize: '2.2rem', boxShadow: '0 0 80px rgba(255, 59, 48, 0.8)', zIndex: 1000, border: '4px solid white', textAlign: 'center', textShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                    ⚠️ {coachMessage}
                </div>
            )}

            {/* EXIT MISSION */}
            <button
                onClick={onExit}
                style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px 24px', borderRadius: '12px', cursor: 'pointer', fontWeight: '900', fontSize: '0.9rem', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            >
                EXIT MISSION
            </button>
        </div>
    );
}
