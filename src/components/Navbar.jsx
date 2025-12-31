
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';
import { cities } from '../data/cities';

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Scroll Detection
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) { // Show after 300px scroll
                setIsVisible(true);
            } else {
                setIsVisible(false);
                setIsDropdownOpen(false); // Close dropdown when hiding
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogoClick = () => {
        if (location.pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            navigate('/');
            // Scroll to top happens automatically by Router usually, but to be safe:
            window.scrollTo(0, 0);
        }
    };

    const handleCitySelect = (cityId) => {
        navigate(`/city/${cityId}`);
        setIsDropdownOpen(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        zIndex: 1000,
                        padding: '15px 30px',
                        background: 'rgba(2, 6, 23, 0.8)', // Slightly more transparent for glass effect
                        backdropFilter: 'blur(16px)', // Stronger blur
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        boxShadow: '0 4px 30px rgba(0,0,0,0.1)'
                    }}
                >
                    {/* Left: Logo / Home Link */}
                    <div
                        onClick={handleLogoClick}
                        style={{
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                    >
                        <FaMapMarkerAlt color="#4ade80" size={24} />
                        <span className="text-glow" style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: 'white',
                            letterSpacing: '0.5px'
                        }}>
                            Şehrini Keşfet
                        </span>
                    </div>

                    {/* Right: City Selector Dropdown */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                padding: '10px 20px',
                                borderRadius: '30px',
                                color: 'white',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                        >
                            <span>Şehir Seç</span>
                            <FaChevronDown size={12} style={{
                                transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.3s'
                            }} />
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                            {isDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: 15, scale: 0.95, filter: 'blur(10px)' }}
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    style={{
                                        position: 'absolute',
                                        top: '120%',
                                        right: 0,
                                        width: '280px',
                                        maxHeight: '400px',
                                        overflowY: 'auto',
                                        background: '#1e293b',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '16px',
                                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                        padding: '10px',
                                        zIndex: 1001
                                    }}
                                >
                                    {cities.map(city => (
                                        <div
                                            key={city.id}
                                            onClick={() => handleCitySelect(city.id)}
                                            style={{
                                                padding: '12px 15px',
                                                color: '#e2e8f0',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                marginBottom: '4px',
                                                transition: 'background 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <span style={{ fontWeight: '500' }}>{city.name}</span>
                                        </div>
                                    ))}
                                    {cities.length === 0 && <div style={{ padding: '15px', color: '#94a3b8' }}>Şehir bulunamadı.</div>}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
};

export default Navbar;
