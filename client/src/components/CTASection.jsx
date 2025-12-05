function CTASection({ data }) {
    if (!data) return null;

    return (
        <section id="cta" className="cta-section">
            <div className="container">
                <div className="cta-glass">
                    <div className="cta-glow"></div>
                    <h2 className="cta-title">{data.title}</h2>
                    <p className="cta-text">{data.text}</p>
                    <a
                        href="https://edurl.fr/tchap-laforgeedu-nird"
                        className="btn-primary"
                        id="cta-button"
                    >
                        <span className="btn-text">Rejoindre le forum Tchap</span>
                        <span className="btn-glow"></span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
