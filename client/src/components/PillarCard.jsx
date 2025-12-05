import useScrollAnimation from '../hooks/useScrollAnimation';

function PillarCard({ pillar }) {
    const cardRef = useScrollAnimation();

    return (
        <article
            className="pillar-card"
            data-pillar={pillar.number}
            ref={cardRef}
        >
            <div className="card-glow"></div>
            <div className="card-header">
                <div className={`card-icon ${pillar.color === 'green' ? 'green-glow' : 'cyan-glow'}`}>
                    {pillar.icon}
                </div>
                <h3 className="card-title">{pillar.title}</h3>
                <p className="card-subtitle">{pillar.subtitle}</p>
            </div>

            <div className="card-content">
                <p className="card-intro">{pillar.intro}</p>

                <ul className="feature-list">
                    {pillar.features.map((feature, index) => (
                        <li key={index}>
                            <strong>{feature.title}:</strong> {feature.description}
                        </li>
                    ))}
                </ul>

                <p className="card-conclusion">{pillar.conclusion}</p>
            </div>
        </article>
    );
}

export default PillarCard;
