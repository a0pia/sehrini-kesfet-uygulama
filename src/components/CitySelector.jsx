import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { cities } from '../data/cities';

const CitySelector = ({ userCityName }) => {
    const navigate = useNavigate();

    let popularCities = cities.filter(c =>
        ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa', 'Adana', 'Gaziantep', 'Trabzon'].includes(c.name)
    );

    // If user's city is detected, move it to the front!
    if (userCityName) {
        // Find if it's already in the list
        const existingIndex = popularCities.findIndex(c => c.name === userCityName);
        if (existingIndex > -1) {
            // Move to top
            const [city] = popularCities.splice(existingIndex, 1);
            popularCities.unshift(city);
        } else {
            // If not in popular list but exists in DB, add it to top
            const userCityObj = cities.find(c => c.name === userCityName);
            if (userCityObj) {
                popularCities.unshift(userCityObj);
            }
        }
    }

    // Ensure we have enough items for a smooth loop (duplicate list)
    // If the list is small, we duplicate it more times to fill width
    const marqueeList = [...popularCities, ...popularCities, ...popularCities];

    return (
        <section style={{ padding: '60px 0', overflow: 'hidden', position: 'relative' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 className="text-glow" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
                    Şehrini Seç, Eğlenceye Başla!
                </h2>
                <p style={{ color: '#94a3b8' }}>
                    Popüler rotalar ve en sevilen mekanlar seni bekliyor.
                </p>
            </div>

            {/* Marquee Track Container */}
            <div style={{
                position: 'relative',
                width: '100%',
                overflow: 'hidden',
                maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            }}>
                <div style={{
                    display: 'flex',
                    width: 'max-content',
                    animation: 'scroll 60s linear infinite',
                    gap: '20px',
                    padding: '20px 0' // Space for hover effects
                }}
                    onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
                    onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
                >
                    {marqueeList.map((city, index) => (
                        <div
                            key={`${city.id}-${index}`}
                            onClick={() => navigate(`/city/${city.id}`)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 30px',
                                borderRadius: '50px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.3s ease',
                                backdropFilter: 'blur(5px)'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.borderColor = '#3b82f6';
                                e.currentTarget.style.transform = 'scale(1.05)';
                                e.currentTarget.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.4)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            {/* Green Dot Indicator */}
                            <span style={{
                                width: '10px',
                                height: '10px',
                                backgroundColor: '#4ade80',
                                borderRadius: '50%',
                                boxShadow: '0 0 10px #4ade80',
                                display: 'block'
                            }}></span>

                            <span style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                color: '#f8fafc',
                                letterSpacing: '0.5px'
                            }}>
                                {city.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px', opacity: 0.6 }}>
                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>
                    veya yukarıdan arama yaparak tüm şehirleri keşfedin.
                </p>
            </div>
        </section>
    );
};

export default CitySelector;
