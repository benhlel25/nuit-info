import { useEffect, useRef } from 'react';
import useParticles from '../hooks/useParticles';

function ParticleBackground() {
    const canvasRef = useRef(null);
    useParticles(canvasRef);

    return (
        <canvas
            ref={canvasRef}
            id="particle-canvas"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none'
            }}
        />
    );
}

export default ParticleBackground;
