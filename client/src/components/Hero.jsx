import useParallax from '../hooks/useParallax';

function Hero({ data }) {
    const heroRef = useParallax();

    if (!data) return null;

    return (
        <section id="hero" className="hero-section">
            <div className="hero-content" ref={heroRef}>
                <h1 className="hero-title glitch-text" data-text={data.title}>
                    {data.title}
                </h1>
                <p className="hero-subtitle neon-text">{data.text}</p>
                <div className="hero-divider"></div>
                <p className="hero-description">
                    Une démarche <span className="highlight-cyan">inclusive</span>,
                    <span className="highlight-green">responsable</span> et
                    <span className="highlight-cyan">durable</span>
                </p>
            </div>
        </section>
    );
}

export default Hero;
