import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVenuesByCity } from '../data/venues';
import { cities } from '../data/cities';
import VenueList from '../components/VenueList';

const VenuePage = () => {
    const { cityId } = useParams();
    const city = cities.find(c => c.id === parseInt(cityId));
    const cityVenues = getVenuesByCity(cityId);

    if (!city) return <div className="container">Şehir bulunamadı.</div>;

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <div style={{ marginBottom: '40px' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#60a5fa', fontWeight: 'bold', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.5rem' }}>←</span> Ana Sayfaya Dön
                </Link>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="text-glow" style={{ fontSize: '4rem', marginBottom: '20px', color: 'white', fontWeight: '800' }}>
                    {city.name} Mekanları
                </h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', color: '#cbd5e1' }}>
                    {city.name} şehrindeki en iyi kafeleri, restoranları ve gezilecek yerleri keşfedin.
                </p>
            </div>

            <VenueList venues={cityVenues} />
        </div>
    );
};

export default VenuePage;
