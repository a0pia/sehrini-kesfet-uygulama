import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const VenueCard = ({ venue }) => {
    const navigate = useNavigate();
    const reliableImage = venue.imageUrl || `https://loremflickr.com/600/400/${venue.category === 'attraction' ? 'city' : venue.category}?random=${venue.id}`;

    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="card" // Uses the Glassmorphism class from index.css
            style={{
                padding: '0', // Reset padding for image
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                background: 'rgba(30, 41, 59, 0.4)' // Slightly darker card bg
            }}
            onClick={() => navigate(`/venue/${venue.id}`)}
        >
            {/* Image Container */}
            <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={reliableImage}
                    alt={venue.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1.0)'}
                />

                {/* Dark Gradient Overlay for text readability on image */}
                <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: '80px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                }}></div>

                {/* Badge (Category) */}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(0, 0, 0, 0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '6px 14px',
                    borderRadius: '30px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    color: '#e2e8f0',
                    letterSpacing: '0.5px'
                }}>
                    {venue.category === 'attraction' ? 'GEZİLECEK YER' : (venue.category === 'restaurant' ? 'RESTORAN' : 'KAFE')}
                </div>

                {/* Price Badge */}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: venue.price ? 'rgba(34, 197, 94, 0.9)' : 'rgba(100, 116, 139, 0.8)', // Green or Gray
                    backdropFilter: 'blur(4px)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    color: 'white',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                }}>
                    {venue.price || '?'}
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', fontWeight: '700', color: 'white' }}>
                    {venue.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: 'auto', lineHeight: '1.5' }}>
                    {venue.address || 'Adres bilgisi mevcut değil.'}
                </p>

                {/* Footer Info */}
                <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    marginTop: '20px', paddingTop: '15px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaStar color="#facc15" size={16} />
                        <span style={{ fontWeight: 'bold', color: 'white' }}>{venue.rating || 0}</span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        {venue.reviews || 0} Yorum
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default VenueCard;
