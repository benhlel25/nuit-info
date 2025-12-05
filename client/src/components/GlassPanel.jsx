function GlassPanel({ data }) {
    if (!data) return null;

    return (
        <div className="glass-panel">
            <div className="panel-glow"></div>
            <h2 className="section-title">{data.title}</h2>

            <div className="content-text">
                {data.text.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}

                {data.infoBox && (
                    <div className="info-box">
                        <h3>{data.infoBox.title}</h3>
                        <ul className="check-list">
                            {data.infoBox.items.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default GlassPanel;
