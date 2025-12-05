function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">La Démarche NIRD</h3>
                        <p className="footer-description">
                            Numérique Inclusif, Responsable et Durable
                        </p>
                    </div>

                    <div className="footer-section">
                        <h3 className="footer-title">Liens Utiles</h3>
                        <ul className="footer-links">
                            <li><a href="https://edurl.fr/tchap-demarche-nird" className="footer-link">Salon Tchap</a></li>
                            <li><a href="https://mastodon.mim-libre.fr/@demarchenird" className="footer-link">Compte Mastodon</a></li>
                            <li><a href="https://forge.apps.education.fr/nird" className="footer-link">GitLab</a></li>
                            <li><a href="https://nird.forge.apps.education.fr/linux" className="footer-link">Distributions</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3 className="footer-title">Ressources</h3>
                        <ul className="footer-links">
                            <li><a href="https://edurl.fr/tchap-laforgeedu-nird" className="footer-link">Forum Tchap</a></li>
                            <li><a href="https://docs.forge.apps.education.fr/" className="footer-link">Forge des communs numériques éducatifs</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} NIRD - Résistance Numérique pour l'Éducation
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
