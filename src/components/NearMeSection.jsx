import React, { useState, useEffect } from 'react';
import { venues } from '../data/venues';
import { cities } from '../data/cities';
import VenueCard from './VenueCard';
import { FaMapMarkerAlt, FaSpinner, FaCoffee, FaUtensils, FaCamera } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
    {
        key: 'cafe',
        title: '☕ Şehrinizin En Çok Yorum Alan Mekanları',
        subtitle: 'Şehrinizdeki en çok yorum alan 3 popüler kafe.',
        icon: FaCoffee
    },
    {
        key: 'attraction',
        title: '🗽 Gezilecek Yerler',
        subtitle: 'Şehrinizin en gözde turistik noktaları.',
        icon: FaCamera
    },
    {
        key: 'restaurant',
        title: '🍔 Acıktınız mı?',
        subtitle: 'En yüksek puanlı restoranlar burada.',
        icon: FaUtensils
    }
];

const letterContainerVariants = {
    hidden: { transition: { staggerChildren: 0.05 } },
    visible: { transition: { staggerChildren: 0.05 } }
};

const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
};

const NearMeSection = ({ userCityName }) => {
    const [nearbyVenues, setNearbyVenues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Carousel Timer
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % CATEGORIES.length);
        }, 20000);
        return () => clearInterval(timer);
    }, []);

    // Fetch Content on Change
    useEffect(() => {
        if (!userCityName) return;

        // Find city ID
        const matchedCity = cities.find(c =>
            c.name.toLowerCase() === userCityName.toLowerCase() ||
            c.name.toLowerCase().includes(userCityName.toLowerCase())
        );

        const currentCat = CATEGORIES[currentIndex];

        if (matchedCity) {
            recommendVenues(matchedCity.id, currentCat.key);
            setLoading(false);
        } else {
            setError(`Harika! ${userCityName} şehrindesiniz ama henüz orayı kapsamıyoruz.İstanbul önerilerine bakalım mı ? `);
            recommendVenues(34, currentCat.key); // Fallback to Istanbul
            setLoading(false);
        }
    }, [userCityName, currentIndex]);

    const recommendVenues = (cityId, catKey) => {
        // Filter: City + Current Category
        const cityVenues = venues.filter(v => v.cityId === cityId && v.category === catKey);

        // Sort by Reviews (Most Popular)
        const sorted = cityVenues.sort((a, b) => b.reviews - a.reviews);

        // Take Top 3
        setNearbyVenues(sorted.slice(0, 3));
    };

    if (loading) return null;

    const currentCategory = CATEGORIES[currentIndex];

    // Helper to split text for animation
    const splitText = (text) => text.split('').map((char, i) => (
        <motion.span key={i} variants={letterVariants}>
            {char}
        </motion.span>
    ));

    return (
        <section className="container" style={{ padding: '80px 20px 40px 20px' }}>
            {/* Recommendation Header */}
            {userCityName && !error && (
                <div style={{ marginBottom: '30px', textAlign: 'left', minHeight: '120px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#60a5fa', marginBottom: '10px' }}>
                        <FaMapMarkerAlt />
                        <span style={{ fontWeight: '600', letterSpacing: '0.5px' }}>KONUMUNUZ: {userCityName.toUpperCase()}</span>
                    </div>

                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={letterContainerVariants}
                        >
                            <motion.h2 className="text-glow" style={{ fontSize: '2rem', margin: 0, display: 'inline-block' }}>
                                {splitText(currentCategory.title)}
                            </motion.h2>
                            <motion.p style={{ color: '#94a3b8', marginTop: '5px', fontSize: '1.1rem' }}>
                                {splitText(currentCategory.subtitle)}
                            </motion.p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            )}

            {/* Error/Fallback Message */}
            {error && (
                <div style={{ marginBottom: '30px', color: '#94a3b8' }}>
                    <span style={{ color: '#facc15' }}>⚠️</span> {error}
                </div>
            )}

            {/* Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '20px'
            }}>
                <AnimatePresence mode='popLayout'>
                    {nearbyVenues.map((venue, index) => {
                        // Define rank colors
                        let rankBg = '#1e293b';
                        if (index === 0) rankBg = 'linear-gradient(135deg, #FFD700, #FDB931)'; // Gold/Yellow
                        else if (index === 1) rankBg = 'linear-gradient(135deg, #FFA500, #FF8C00)'; // Orange
                        else if (index === 2) rankBg = 'linear-gradient(135deg, #FF4500, #d93d04)'; // Dark Orange/Reddish

                        return (
                            <motion.div
                                key={venue.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                style={{ position: 'relative', zIndex: 1 }}
                            >
                                <VenueCard venue={venue} />

                                {/* Large Rank Number Background */}
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '-50px',
                                    transform: 'translateY(-50%)',
                                    fontSize: '12rem',
                                    fontWeight: '900',
                                    color: 'transparent',
                                    WebkitTextStroke: '2px #4ade80', // Green Outline
                                    zIndex: -1,
                                    lineHeight: 1,
                                    fontFamily: 'Inter, sans-serif',
                                    pointerEvents: 'none',
                                    userSelect: 'none',
                                    opacity: 0.6
                                }}>
                                    {index + 1}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default NearMeSection;
