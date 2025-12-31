import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cities } from '../data/cities';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';

const Hero = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    // Simple filter for dropdown
    const filteredCities = searchTerm
        ? cities.filter(c => c.name.toLocaleLowerCase('tr').includes(searchTerm.toLocaleLowerCase('tr')))
        : cities;

    return (
        <div style={{
            position: 'relative',
            minHeight: '70vh',
            width: '100%',
            /* overflow: 'hidden' REMOVED to allow dropdown to show fully */
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '100px 20px'
        }}>

            {/* Removed local background blobs to rely on the global body background for consistency */}

            {/* Search Widget Container */}
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'white', zIndex: 10, width: '100%' }}>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-glow"
                    style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '20px', textAlign: 'center', fontWeight: '800', lineHeight: 1.1 }}
                >
                    Şehrini<br />Yeniden Keşfet
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ fontSize: '1.25rem', marginBottom: '60px', color: '#cbd5e1', textAlign: 'center', maxWidth: '600px', lineHeight: '1.6' }}
                >
                    En iyi kahveciler, gizli restoranlar ve popüler mekanlar.
                </motion.p>

                {/* Search Box Widget (Glassmorphism) */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="card"
                    style={{
                        padding: '12px 20px',
                        width: '100%',
                        maxWidth: '700px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px', /* Reduced gap */
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                        flexWrap: 'wrap' /* Allow wrapping on very small screens if absolutely necessary */
                    }}
                >
                    <FaMapMarkerAlt color="#60a5fa" size={24} style={{ flexShrink: 0 }} />

                    <div style={{ flex: 1, position: 'relative' }}>
                        <label style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            DESTİNASYON
                        </label>
                        <input
                            type="text"
                            placeholder="Hangi şehirdesin? (Örn: İzmir)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                border: 'none',
                                background: 'transparent',
                                boxShadow: 'none',
                                fontSize: '1.2rem',
                                width: '100%',
                                padding: '5px 0',
                                color: 'white',
                                fontWeight: '500'
                            }}
                        />

                        {/* Dropdown Results */}
                        {searchTerm && (
                            <div style={{
                                position: 'absolute',
                                top: '100%', /* Position right below */
                                marginTop: '10px',
                                left: 0,
                                width: '100%', /* Match parent width */
                                maxHeight: '300px',
                                overflowY: 'auto',
                                background: '#1e293b',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                zIndex: 1000,
                                padding: '10px'
                            }}>
                                {filteredCities.map(city => (
                                    <div
                                        key={city.id}
                                        onClick={() => { navigate(`/city/${city.id}`); setSearchTerm('') }}
                                        style={{
                                            padding: '15px',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            color: '#e2e8f0',
                                            transition: 'background 0.2s',
                                            borderBottom: '1px solid rgba(255,255,255,0.05)'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                        onMouseLeave={(e) => e.target.style.background = 'transparent'}
                                    >
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{city.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Popüler mekanları keşfet</div>
                                    </div>
                                ))}
                                {filteredCities.length === 0 && <div style={{ padding: '15px', color: '#64748b' }}>Şehir bulunamadı.</div>}
                            </div>
                        )}
                    </div>

                    <button
                        className="btn-primary"
                        style={{ padding: '12px 25px', fontSize: '1.1rem', borderRadius: '12px', flexShrink: 0 }}
                    >
                        <FaSearch />
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
