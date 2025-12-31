import React, { useState, useEffect } from 'react';
import CitySelector from '../components/CitySelector';
import CityMarquee from '../components/CityMarquee';
import NearMeSection from '../components/NearMeSection';

const Home = () => {
    const [userCity, setUserCity] = useState(null);

    useEffect(() => {
        // IP-Based Location Detection (Lifted from NearMeSection)
        const fetchLocation = async () => {
            try {
                const response = await fetch('https://ipwho.is/');
                const data = await response.json();

                if (data.success) {
                    const cityMap = {
                        "Istanbul": "İstanbul",
                        "Izmir": "İzmir",
                        "Afyonkarahisar": "Afyon",
                    };

                    let detectedName = data.city;
                    if (cityMap[detectedName]) {
                        detectedName = cityMap[detectedName];
                    }
                    setUserCity(detectedName);
                } else {
                    setUserCity("Erzurum");
                }
            } catch (err) {
                console.error("Location fetch error:", err);
                setUserCity("Erzurum");
            }
        };

        fetchLocation();
    }, []);

    return (
        <div>
            {/* Merged Hero + Marquee */}
            <CityMarquee userCityName={userCity} />

            <NearMeSection userCityName={userCity} />
            <CitySelector userCityName={userCity} />
        </div>
    );
};

export default Home;
