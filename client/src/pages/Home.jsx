import { useState, useEffect } from 'react';
import axios from 'axios';
import ParticleBackground from '../components/ParticleBackground';
import LoadingScreen from '../components/LoadingScreen';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import GlassPanel from '../components/GlassPanel';
import PillarCard from '../components/PillarCard';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

function Home() {
    const [pillars, setPillars] = useState([]);
    const [content, setContent] = useState({});
    const [navigation, setNavigation] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [pillarsRes, contentRes, navRes] = await Promise.all([
                    axios.get('/api/pillars'),
                    axios.get('/api/content'),
                    axios.get('/api/navigation')
                ]);

                setPillars(pillarsRes.data);

                // Organize content by section
                const contentMap = {};
                contentRes.data.forEach(item => {
                    contentMap[item.section] = item;
                });
                setContent(contentMap);

                setNavigation(navRes.data);

                // Simulate loading screen
                setTimeout(() => setLoading(false), 1500);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <div className="app">
            <ParticleBackground />
            <Navigation items={navigation} />

            <main className="main-content">
                <Hero data={content.hero} />

                <section id="introduction" className="content-section">
                    <div className="container">
                        <GlassPanel data={content.introduction} />
                    </div>
                </section>

                <section id="pillars" className="pillars-section">
                    <div className="container">
                        <h2 className="section-title text-center">Les Trois Piliers du NIRD</h2>
                        <p className="section-subtitle">Une approche globale pour une éducation numérique moderne</p>

                        <div className="pillars-grid">
                            {pillars.map(pillar => (
                                <PillarCard key={pillar._id} pillar={pillar} />
                            ))}
                        </div>
                    </div>
                </section>

                <CTASection data={content.cta} />
            </main>

            <Footer />
        </div>
    );
}

export default Home;
