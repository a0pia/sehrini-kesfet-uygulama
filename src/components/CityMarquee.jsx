
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';
import { cities } from '../data/cities';
import { venues } from '../data/venues';

const CityMarquee = ({ userCityName }) => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [bgImage, setBgImage] = useState(null);
    const [placeholder, setPlaceholder] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    const phrases = [
        "Nereye gitmek istersiniz?",
        "Şehrini keşfet...",
        "Favori mekanını bul...",
        "Rotan neresi?"
    ];

    useEffect(() => {
        const timeout = setTimeout(() => {
            const currentPhrase = phrases[phraseIndex];

            if (isTyping) {
                if (charIndex < currentPhrase.length) {
                    setPlaceholder(prev => prev + currentPhrase[charIndex]);
                    setCharIndex(prev => prev + 1);
                } else {
                    setTimeout(() => setIsTyping(false), 2000);
                }
            } else {
                if (charIndex > 0) {
                    setPlaceholder(prev => prev.slice(0, -1));
                    setCharIndex(prev => prev - 1);
                } else {
                    setIsTyping(true);
                    setPhraseIndex(prev => (prev + 1) % phrases.length);
                }
            }
        }, isTyping ? 100 : 50);

        return () => clearTimeout(timeout);
    }, [charIndex, isTyping, phraseIndex]);

    // Simple filter for dropdown
    const filteredCities = searchTerm
        ? cities.filter(c => c.name.toLocaleLowerCase('tr').includes(searchTerm.toLocaleLowerCase('tr')))
        : cities;

    // Dynamic Background Logic
    useEffect(() => {
        if (userCityName) {
            const city = cities.find(c => c.name.toLowerCase().includes(userCityName.toLowerCase()));
            if (city) {
                const cityVenues = venues.filter(v => v.cityId === city.id && v.imageUrl);
                if (cityVenues.length > 0) {
                    let i = 0;
                    setBgImage(cityVenues[0].imageUrl);
                    const interval = setInterval(() => {
                        i = (i + 1) % cityVenues.length;
                        setBgImage(cityVenues[i].imageUrl);
                    }, 5000);
                    return () => clearInterval(interval);
                }
            }
        }
    }, [userCityName]);

    let popularCities = cities.filter(c =>
        ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa', 'Adana', 'Gaziantep', 'Trabzon'].includes(c.name)
    );
    const marqueeList = Array(10).fill(popularCities).flat();

    return (
        <section style={{
            height: '900px',
            position: 'relative',
            background: '#020617',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            overflow: 'hidden'
        }}>
            {/* Top Fade Gradient */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '300px',
                background: 'linear-gradient(to bottom, #020617 0%, transparent 100%)',
                zIndex: 2, pointerEvents: 'none'
            }}></div>

            {/* Dynamic Background Image */}
            {bgImage && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(6px) brightness(0.5)',
                    transform: 'scale(1.1)',
                    transition: 'background-image 1s ease-in-out',
                    zIndex: 0
                }}></div>
            )}

            {/* Main Content Container (Hero + Marquee) */}
            <div className="container" style={{
                position: 'relative', zIndex: 10, height: '100%',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}>

                {/* --- HERO SEARCH SECTION --- */}
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 'auto', marginTop: 'auto' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                            marginBottom: '25px',
                            textAlign: 'center',
                            fontWeight: '900',
                            lineHeight: 1.1,
                            letterSpacing: '-2px',
                            color: '#e2e8f0',
                            textShadow: '0 4px 10px rgba(0,0,0,0.5)'
                        }}
                    >
                        Şehrini<br />
                        <span className="text-gradient-animated" style={{ display: 'inline-block', padding: '0 10px' }}>
                            Yeniden Keşfet
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '1.25rem', marginBottom: '50px', color: '#cbd5e1', textAlign: 'center', maxWidth: '600px', lineHeight: '1.6' }}
                    >
                        En iyi kahveciler, gizli restoranlar ve popüler mekanlar.
                    </motion.p>

                    {/* Search Widget */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="card search-container"
                    >
                        <FaMapMarkerAlt color="#60a5fa" size={28} className="search-icon" style={{ flexShrink: 0 }} />
                        <div style={{ flex: 1, position: 'relative' }}>
                            <input
                                type="text"
                                placeholder={placeholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            {/* Dropdown Results */}
                            {searchTerm && (
                                <div style={{
                                    position: 'absolute', top: '100%', marginTop: '15px', left: '-20px', width: 'calc(100% + 100px)', // Wider dropdown
                                    maxHeight: '300px', overflowY: 'auto', background: '#1e293b',
                                    border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px',
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)', zIndex: 1000, padding: '10px'
                                }}>
                                    {filteredCities.map(city => (
                                        <div
                                            key={city.id}
                                            onClick={() => { navigate(`/city/${city.id}`); setSearchTerm('') }}
                                            style={{
                                                padding: '15px 20px', cursor: 'pointer', borderRadius: '12px',
                                                color: '#e2e8f0', transition: 'background 0.2s',
                                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{city.name}</div>
                                            <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Keşfet &rarr;</div>
                                        </div>
                                    ))}
                                    {filteredCities.length === 0 && <div style={{ padding: '20px', color: '#64748b', textAlign: 'center' }}>Şehir bulunamadı.</div>}
                                </div>
                            )}
                        </div>
                        <button className="btn-primary search-button">
                            ARA
                        </button>
                    </motion.div>
                </div>


            </div>

            {/* --- MARQUEE SECTION (Moved Outside Container for Full Width) --- */}
            <div style={{
                position: 'absolute',
                bottom: '40px',
                left: 0,
                width: '100%',
                zIndex: 20
            }}>
                <div style={{
                    position: 'relative', width: '100%', overflow: 'hidden',
                    maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
                }}>
                    <div style={{
                        display: 'flex', width: 'max-content',
                        animation: 'scroll 200s linear infinite',
                        gap: '20px', padding: '10px 0'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
                        onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
                    >
                        {marqueeList.map((city, index) => (
                            <div
                                key={`${city.id}-${index}`}
                                onClick={() => navigate(`/city/${city.id}`)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 25px',
                                    borderRadius: '50px', background: 'rgba(2, 6, 23, 0.8)',
                                    border: '1px solid rgba(255, 255, 255, 0.15)', cursor: 'pointer',
                                    whiteSpace: 'nowrap', transition: 'all 0.3s ease',
                                    backdropFilter: 'blur(4px)', boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.background = 'rgba(30, 41, 59, 0.9)';
                                    e.currentTarget.style.borderColor = '#4ade80';
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.background = 'rgba(2, 6, 23, 0.8)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                <span style={{
                                    width: '8px', height: '8px', backgroundColor: '#4ade80',
                                    borderRadius: '50%', boxShadow: '0 0 8px #4ade80', display: 'block'
                                }}></span>
                                <span style={{ fontSize: '1rem', fontWeight: '600', color: 'white', letterSpacing: '0.5px' }}>
                                    {city.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CityMarquee;

