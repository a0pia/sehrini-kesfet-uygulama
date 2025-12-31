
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
                    className="navbar-container"
                    style={{}} /* Keep empty style to override framer motion if needed or just remove style prop entirely if classes handle it perfectly. Framer motion style prop merges. Let's remove the inline styles that are now in CSS class. */
                >
                    {/* Left: Logo / Home Link */}
                    <div
                        onClick={handleLogoClick}
                        className="navbar-logo"
                    >
                        <FaMapMarkerAlt color="#4ade80" size={24} />
                        <span className="text-glow navbar-logo-text">
                            Şehrini Keşfet
                        </span>
                    </div>

                    {/* Right: City Selector Dropdown */}
                    <div className="navbar-right">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="city-dropdown-btn"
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
                                    className="city-dropdown-menu"
                                >
                                    {cities.map(city => (
                                        <div
                                            key={city.id}
                                            onClick={() => handleCitySelect(city.id)}
                                            className="city-dropdown-item"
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
