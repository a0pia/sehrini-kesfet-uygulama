import realVenues from './real_venues.json';

// Simply export the imported JSON as our venues source
// If fetch_real_data.py hasn't run or is empty, fallback to empty array or keep some static backups if desired but let's go full real.
export const venues = realVenues.length > 0 ? realVenues : [];

export const categories = [
    { id: 'all', name: 'Tümü' },
    { id: 'cafe', name: 'Kafeler' },
    { id: 'restaurant', name: 'Restoranlar' },
    { id: 'attraction', name: 'Gezilecek Yerler' }
];

export const getVenuesByCity = (cityId) => {
    return venues.filter(v => v.cityId === parseInt(cityId));
};

export const getVenueById = (id) => {
    // Google IDs are strings, so we compare directly as strings
    return venues.find(v => String(v.id) === String(id));
};
