import { useEffect, useRef } from 'react';

function useParticles(canvasRef) {
    const particlesRef = useRef([]);
    const animationFrameRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const CONFIG = {
            count: window.innerWidth < 768 ? 50 : 100,
            maxDistance: 150,
            speed: 0.5,
            size: 2,
            color: { r: 0, g: 247, b: 255, a: 0.8 }
        };

        // Resize canvas
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = document.documentElement.scrollHeight;
        };
        resize();

        // Create particles
        const createParticles = () => {
            particlesRef.current = [];
            for (let i = 0; i < CONFIG.count; i++) {
                particlesRef.current.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * CONFIG.speed,
                    vy: (Math.random() - 0.5) * CONFIG.speed,
                    size: Math.random() * CONFIG.size + 1
                });
            }
        };
        createParticles();

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current.forEach((particle, index) => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Bounce off edges
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

                // Keep within bounds
                particle.x = Math.max(0, Math.min(canvas.width, particle.x));
                particle.y = Math.max(0, Math.min(canvas.height, particle.y));

                // Draw particle
                const { r, g, b, a } = CONFIG.color;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
                ctx.fill();

                // Draw connections
                for (let i = index + 1; i < particlesRef.current.length; i++) {
                    const other = particlesRef.current[i];
                    const dx = particle.x - other.x;
                    const dy = particle.y - other.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < CONFIG.maxDistance) {
                        const opacity = (1 - distance / CONFIG.maxDistance) * 0.3;
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };
        animate();

        // Handle resize
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [canvasRef]);
}

export default useParticles;
