
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{
            background: '#0f172a',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            padding: '60px 0 20px',
            marginTop: 'auto', // Push to bottom if flex container
            position: 'relative',
            zIndex: 10
        }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between' }}>

                {/* Brand Column */}
                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <FaMapMarkerAlt color="#4ade80" size={24} />
                        <span className="text-glow" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                            Şehrini Keşfet
                        </span>
                    </div>
                    <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '25px' }}>
                        Şehrindeki en iyi mekanları, gizli kalmış lezzet duraklarını ve popüler etkinlik alanlarını keşfetmenin en kolay yolu.
                    </p>
                    {/* Social Icons */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                        {[FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn].map((Icon, index) => (
                            <a key={index} href="#" style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                background: 'rgba(255,255,255,0.05)', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                color: 'white', transition: 'all 0.3s',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.background = '#4ade80';
                                    e.currentTarget.style.color = '#0f172a';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                    e.currentTarget.style.color = 'white';
                                }}
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div style={{ flex: '1 1 200px' }}>
                    <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.1rem' }}>Hızlı Bağlantılar</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {['Ana Sayfa', 'Hakkımızda', 'Mekan Ekle', 'İletişim', 'Gizlilik Politikası'].map(item => (
                            <li key={item}>
                                <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}
                                    onMouseOver={(e) => e.target.style.color = '#4ade80'}
                                    onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Popular Cities */}
                <div style={{ flex: '1 1 200px' }}>
                    <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.1rem' }}>Popüler Şehirler</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { name: 'İstanbul', id: 34 },
                            { name: 'Ankara', id: 6 },
                            { name: 'İzmir', id: 35 },
                            { name: 'Antalya', id: 7 },
                            { name: 'Bursa', id: 16 }
                        ].map(city => (
                            <li key={city.id}>
                                <Link to={`/city/${city.id}`} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}
                                    onMouseOver={(e) => e.target.style.color = '#4ade80'}
                                    onMouseOut={(e) => e.target.style.color = '#94a3b8'}
                                >
                                    {city.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div style={{ flex: '1 1 250px' }}>
                    <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.1rem' }}>İletişim</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', gap: '10px', color: '#94a3b8' }}>
                            <FaMapMarkerAlt style={{ marginTop: '4px', color: '#4ade80' }} />
                            <span style={{ fontStyle: 'italic', opacity: 0.7 }}>Yakında</span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', color: '#94a3b8' }}>
                            <FaPhoneAlt style={{ marginTop: '4px', color: '#4ade80' }} />
                            <span style={{ fontStyle: 'italic', opacity: 0.7 }}>Yakında</span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', color: '#94a3b8' }}>
                            <FaEnvelope style={{ marginTop: '4px', color: '#4ade80' }} />
                            <span>info@sehrinikesfet.com</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div style={{
                marginTop: '60px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                paddingTop: '20px',
                textAlign: 'center',
                color: '#64748b',
                fontSize: '0.9rem'
            }}>
                <div className="container">
                    &copy; {new Date().getFullYear()} Şehrini Keşfet. Tüm hakları saklıdır.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
