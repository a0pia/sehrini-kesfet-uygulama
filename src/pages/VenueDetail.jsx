import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVenueById } from '../data/venues';
import { FaMapMarkedAlt, FaStar, FaUser, FaQuoteLeft, FaImages } from 'react-icons/fa';

const VenueDetail = () => {
    const { venueId } = useParams();
    const venue = getVenueById(venueId);

    // State for the main header image
    const [activeImage, setActiveImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null); // Lightbox state

    // Update active image when venue changes or loads
    useEffect(() => {
        if (venue) {
            setActiveImage(venue.imageUrl || (venue.images && venue.images.length > 0 ? venue.images[0] : null));
        }
    }, [venue]);

    if (!venue) return <div className="container" style={{ padding: '50px', color: 'white' }}>Mekan bulunamadı.</div>;

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.name + ' ' + venue.address)}`;

    // Use activeImage or fallback placeholder
    const displayImage = activeImage || `https://loremflickr.com/1200/400/${venue.category === 'attraction' ? 'city' : venue.category}?random=${venue.id}`;

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
            {/* Header Image Area */}
            <div style={{ height: '500px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={displayImage}
                    alt={venue.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s ease-in-out' }}
                />
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), var(--bg-dark))' }}></div>

                <div className="container" style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', width: '100%', padding: '0 20px', color: 'white', zIndex: 10 }}>
                    <Link to={`/city/${venue.cityId}`} style={{ color: '#60a5fa', fontSize: '1rem', textDecoration: 'none', marginBottom: '15px', display: 'inline-block', fontWeight: '600' }}>← Listeye Dön</Link>
                    <h1 className="text-glow" style={{ fontSize: '3.5rem', color: 'white', margin: '0 0 10px 0', fontWeight: '800' }}>{venue.name}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', backgroundColor: 'rgba(251, 192, 45, 0.2)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(251, 192, 45, 0.4)' }}>
                            <FaStar color="#fbc02d" size={16} />
                            <span style={{ color: '#fbc02d', fontWeight: 'bold' }}>{venue.rating || 0}</span>
                        </div>
                        <span style={{ color: '#cbd5e1' }}>{venue.reviews} Yorum</span>

                        {/* Price Batch in Header */}
                        {venue.price && (
                            <div style={{
                                backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#4ade80',
                                padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(34, 197, 94, 0.4)', fontWeight: 'bold'
                            }}>
                                {venue.price}
                            </div>
                        )}
                    </div>
                </div>

                {/* Thumbnail Gallery Overlay (Header) - Keep changing header image */}
                {venue.images && venue.images.length > 1 && (
                    <div style={{
                        position: 'absolute', bottom: '40px', right: '40px',
                        display: 'flex', gap: '10px', zIndex: 20,
                        background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '12px', backdropFilter: 'blur(5px)'
                    }}>
                        {venue.images.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                alt={`Galeri ${idx}`}
                                onClick={() => setActiveImage(img)}
                                style={{
                                    width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px',
                                    cursor: 'pointer', border: activeImage === img ? '2px solid #60a5fa' : '2px solid transparent',
                                    transition: 'transform 0.2s'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1.0)'}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="container" style={{ marginTop: '20px', position: 'relative', zIndex: 10 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'start' }}>

                    {/* Main Info */}
                    <div className="card" style={{ padding: '40px' }}>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '20px', color: '#f8fafc' }}>Hakkında</h2>
                        <p style={{ fontSize: '1.1rem', color: '#cbd5e1', marginBottom: '40px', lineHeight: '1.8' }}>{venue.description || "Bu mekan hakkında henüz detaylı açıklama bulunmuyor."}</p>

                        {/* Dedicated Gallery Grid - OPENS LIGHTBOX */}
                        {venue.images && venue.images.length > 0 && (
                            <div style={{ marginBottom: '40px' }}>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FaImages color="#60a5fa" />
                                    Mekan Görselleri
                                </h3>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                                    gap: '10px'
                                }}>
                                    {venue.images.map((img, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => setSelectedImage(img)}
                                            style={{
                                                height: '100px',
                                                borderRadius: '8px',
                                                overflow: 'hidden',
                                                cursor: 'zoom-in',
                                                border: '2px solid transparent',
                                                transition: 'transform 0.2s'
                                            }}
                                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                                        >
                                            <img
                                                src={img}
                                                alt={`Galeri ${idx}`}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#f8fafc' }}>Konum</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '25px', fontSize: '1.1rem' }}>{venue.address}</p>

                        <a
                            href={mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', width: '100%', justifyContent: 'center' }}
                        >
                            <FaMapMarkedAlt size={20} />
                            Yol Tarifi Al
                        </a>

                        {/* Mini Map Embed */}
                        <div style={{ marginTop: '15px', borderRadius: '8px', overflow: 'hidden', height: '250px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <iframe
                                title="map"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                allowFullScreen
                                src={`https://maps.google.com/maps?q=${venue.lat && venue.lng ? `loc:${venue.lat},${venue.lng}` : encodeURIComponent(venue.address)}&hl=tr&z=15&output=embed`}
                            ></iframe>
                        </div>
                    </div>

                    {/* Reviews */}
                    <div className="card" style={{ padding: '30px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '25px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', color: 'white' }}>Ziyaretçi Yorumları</h3>
                        {venue.reviewsList && venue.reviewsList.length > 0 ? (
                            venue.reviewsList.map((review, i) => (
                                <div key={i} style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <FaUser color="#cbd5e1" size={16} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <span style={{ fontWeight: '600', fontSize: '1rem', display: 'block', color: 'white' }}>{review.author}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{review.time}</span>
                                        </div>
                                        <div style={{ color: '#fbc02d', fontSize: '0.8rem' }}>
                                            {[...Array(5)].map((_, index) => (
                                                <span key={index} style={{ color: index < review.rating ? '#fbc02d' : 'rgba(255,255,255,0.1)' }}>★</span>
                                            ))}
                                        </div>
                                    </div>
                                    {review.text && (
                                        <p style={{ fontSize: '0.95rem', color: '#cbd5e1', fontStyle: 'italic', display: 'flex', gap: '8px', lineHeight: '1.6' }}>
                                            <FaQuoteLeft size={12} color="#475569" style={{ flexShrink: 0, marginTop: '5px' }} />
                                            <span>{review.text}</span>
                                        </p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', padding: '20px' }}>Henüz yorum bulunmuyor veya yüklenemedi.</div>
                        )}

                    </div>
                </div>
            </div>
            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 1000,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        backdropFilter: 'blur(5px)', cursor: 'zoom-out'
                    }}
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                        src={selectedImage}
                        alt="Tam Ekran"
                        style={{
                            maxWidth: '90vw', maxHeight: '90vh',
                            objectFit: 'contain', borderRadius: '8px',
                            boxShadow: '0 0 30px rgba(0,0,0,0.5)'
                        }}
                    />
                    <div style={{ position: 'absolute', top: '20px', right: '30px', color: 'white', fontSize: '2rem', cursor: 'pointer' }}>&times;</div>
                </div>
            )}
        </div>
    );
};

export default VenueDetail;
