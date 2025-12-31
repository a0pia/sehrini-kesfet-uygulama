import requests
import json
import time
import os

# Define the Overpass API URL
OVERPASS_URL = "http://overpass-api.de/api/interpreter"

# List of cities (ID matches our React app)
# We will start with a few major cities to ensure the script runs fast and doesn't hit API limits.
# In a production run, we can expand this to all 81 cities.
# Coordinates for major city centers to use radius search (much faster/reliable than area search)
CITY_COORDS = {
    "Adana": (37.0000, 35.3213),
    "Ankara": (39.9334, 32.8597),
    "Antalya": (36.8841, 30.7056),
    "Bursa": (40.1885, 29.0610),
    "Erzurum": (39.9055, 41.2658),
    "Istanbul": (41.0082, 28.9784),
    "Izmir": (38.4237, 27.1428),
    "Trabzon": (41.0027, 39.7168),
    "Gaziantep": (37.0662, 37.3833)
}

# Re-adding the list structure for iteration
CITIES = [
    {"id": 1, "name": "Adana"},
    {"id": 6, "name": "Ankara"},
    {"id": 7, "name": "Antalya"},
    {"id": 16, "name": "Bursa"},
    {"id": 25, "name": "Erzurum"},
    {"id": 34, "name": "Istanbul"},
    {"id": 35, "name": "Izmir"},
    {"id": 61, "name": "Trabzon"},
    {"id": 27, "name": "Gaziantep"}
]

def fetch_venues(city_name):
    """
    Fetches restaurants, cafes, street food within 5km of city center.
    """
    print(f"Fetching data for: {city_name}...")
    coords = CITY_COORDS.get(city_name)
    if not coords:
        print(f"Coordinates not found for {city_name}")
        return []
    
    lat, lon = coords
    radius = 5000 # 5km radius

    # Overpass QL query: 'around' filter is much lighter on the server
    query = f"""
    [out:json][timeout:25];
    (
      node["amenity"~"restaurant|cafe|fast_food"](around:{radius},{lat},{lon});
      node["tourism"~"museum|attraction|viewpoint"](around:{radius},{lat},{lon});
    );
    out body 30; 
    >;
    out skel qt;
    """
    
    try:
        response = requests.get(OVERPASS_URL, params={'data': query})
        response.raise_for_status()
        return response.json().get('elements', [])
    except Exception as e:
        print(f"Error fetching {city_name}: {e}")
        return []

def transform_data(elements, city_id):
    """
    Transforms OSM raw data into our app's Venue format.
    """
    venues = []
    for el in elements:
        tags = el.get('tags', {})
        name = tags.get('name')
        
        if not name:
            continue

        # Determine category
        amenity = tags.get('amenity', '')
        tourism = tags.get('tourism', '')
        category = 'restaurant' # default
        
        if 'cafe' in amenity:
            category = 'cafe'
        elif tourism:
            category = 'attraction'
        
        # Mocking some data that OSM doesn't always provide (Rating, Reviews, Image)
        # In a real app, you might merge this with Google Place Photos API if you had budget.
        import random
        rating = round(random.uniform(3.5, 5.0), 1)
        reviews = random.randint(10, 500)
        
        venue = {
            "id": el.get('id'),
            "cityId": city_id,
            "name": name,
            "category": category,
            "rating": rating,
            "reviews": reviews,
            "price": "₺₺", # OSM doesn't usually have price
            "imageTerm": category, # Used for loremflickr
            "description": tags.get('cuisine', tags.get('description', 'Harika bir deneyim sizi bekliyor.')).title(),
            "address": tags.get('addr:street', tags.get('addr:suburb', 'Merkez')),
            "lat": el.get('lat'),
            "lon": el.get('lon')
        }
        venues.append(venue)
    
    return venues

def main():
    all_venues = []
    
    for city in CITIES:
        raw_data = fetch_venues(city['name'])
        cleaned_data = transform_data(raw_data, city['id'])
        all_venues.extend(cleaned_data)
        print(f"Found {len(cleaned_data)} venues for {city['name']}")
        time.sleep(1) # Respect API rate limits

    # Save to JSON
    # Ensure directory exists
    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(all_venues, f, ensure_ascii=False, indent=2)
    
    print(f"Successfully saved {len(all_venues)} venues to {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
