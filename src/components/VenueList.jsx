import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VenueCard from './VenueCard';
import { categories } from '../data/venues';
import { cities } from '../data/cities';

const VenueList = ({ venues }) => {
    const { cityId } = useParams();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDistrict, setSelectedDistrict] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortType, setSortType] = useState('rating');
    const [visibleCount, setVisibleCount] = useState(12);

    // Dynamic distinct districts
    const districts = ['all', ...new Set(venues.map(v => v.district).filter(d => d && d !== 'Merkez'))].sort();

    const filtered = venues.filter(v => {
        const catMatch = selectedCategory === 'all' ? true : v.category === selectedCategory;
        const distMatch = selectedDistrict === 'all' ? true : v.district === selectedDistrict;
        const searchMatch = v.name.toLowerCase().includes(searchQuery.toLowerCase());
        return catMatch && distMatch && searchMatch;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sortType === 'rating') {
            // Bayesian Average Formula: (R * v + C * m) / (v + m)
            // R = venue rating, v = # of reviews
            // m = weight (minimum reviews threshold, e.g., 20)
            // C = average rating of all venues (approx 4.0)
            // This penalizes venues with very few reviews, even if they have 5.0 stars.
            const m = 20;
            const C = 4.0;

            const scoreA = (a.rating * a.reviews + C * m) / (a.reviews + m);
            const scoreB = (b.rating * b.reviews + C * m) / (b.reviews + m);

            return scoreB - scoreA;
        }
        if (sortType === 'reviews') return b.reviews - a.reviews;
        return 0;
    });

    const visibleVenues = sorted.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 12);
    };

    return (
        <div>
            {/* Filter Bar */}
            <div className="card" style={{
                marginBottom: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
            }}>
                {/* Top Row: Search */}
                <div style={{ width: '100%' }}>
                    <input
                        type="text"
                        placeholder="Mekanları ve lezzetleri filtrele..."
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(12); }}
                        style={{ width: '100%', padding: '16px 20px', fontSize: '1rem', background: 'rgba(0,0,0,0.2)', boxSizing: 'border-box', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                </div>

                {/* Bottom Row: Filters */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>

                    {/* Categories */}
                    <div className="no-scrollbar" style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => { setSelectedCategory(cat.id); setVisibleCount(12); }}
                                style={{
                                    background: selectedCategory === cat.id ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : 'rgba(255,255,255,0.05)',
                                    color: selectedCategory === cat.id ? 'white' : '#94a3b8',
                                    border: selectedCategory === cat.id ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    padding: '8px 20px',
                                    borderRadius: '50px',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Dropdowns */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                        {/* City Selector */}
                        <select
                            value={cityId}
                            onChange={(e) => navigate(`/city/${e.target.value}`)}
                            style={{ minWidth: '150px' }}
                        >
                            {cities.map(city => (
                                <option key={city.id} value={city.id} style={{ color: 'black' }}>
                                    {city.name}
                                </option>
                            ))}
                        </select>

                        <select
                            value={selectedDistrict}
                            onChange={(e) => { setSelectedDistrict(e.target.value); setVisibleCount(12); }}
                            style={{ minWidth: '150px' }}
                        >
                            <option value="all">Tüm Bölgeler</option>
                            {districts.filter(d => d !== 'all').map(d => (
                                <option key={d} value={d} style={{ color: 'black' }}>{d}</option>
                            ))}
                        </select>

                        <select
                            value={sortType}
                            onChange={(e) => setSortType(e.target.value)}
                        >
                            <option value="rating" style={{ color: 'black' }}>Puana Göre</option>
                            <option value="reviews" style={{ color: 'black' }}>Yoruma Göre</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Info */}
            <div style={{ marginBottom: '20px', color: '#94a3b8', fontSize: '0.9rem' }}>
                Toplam <span style={{ color: 'white', fontWeight: 'bold' }}>{sorted.length}</span> mekan bulundu.
            </div>

            {/* Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '20px'
            }}>
                {visibleVenues.map(venue => (
                    <VenueCard key={venue.id} venue={venue} />
                ))}
            </div>

            {/* Empty State */}
            {sorted.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Sonuç Bulunamadı 😔</h3>
                    <p>Farklı bir arama terimi veya kategori deneyebilirsin.</p>
                </div>
            )}

            {/* Load More */}
            {visibleCount < sorted.length && (
                <div style={{ textAlign: 'center', marginTop: '60px' }}>
                    <button
                        onClick={handleLoadMore}
                        style={{
                            background: 'transparent',
                            border: '1px solid rgba(255,255,255,0.2)',
                            padding: '12px 40px',
                            color: 'white',
                            borderRadius: '50px'
                        }}
                        onMouseOver={(e) => {
                            e.target.style.background = 'rgba(255,255,255,0.1)';
                            e.target.style.borderColor = 'white';
                        }}
                        onMouseOut={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.borderColor = 'rgba(255,255,255,0.2)';
                        }}
                    >
                        Daha Fazla Keşfet
                    </button>
                </div>
            )}
        </div>
    );
};

export default VenueList;
