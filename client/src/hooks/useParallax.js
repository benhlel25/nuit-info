import { useRef, useEffect } from 'react';

function useParallax() {
    const elementRef = useRef(null);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    if (elementRef.current) {
                        elementRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
                        elementRef.current.style.opacity = 1 - (scrolled / window.innerHeight);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return elementRef;
}

export default useParallax;
