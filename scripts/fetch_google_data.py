import requests
import json
import time
import os

# Load API Key
API_KEY = None
try:
    possible_paths = ['.env', '../.env']
    for path in possible_paths:
        if os.path.exists(path):
            with open(path, 'r') as f:
                for line in f:
                    if line.startswith('VITE_GOOGLE_MAPS_API_KEY='):
                        API_KEY = line.strip().split('=')[1]
                        break
            if API_KEY: break
except Exception as e:
    print(f"Error reading .env: {e}")

if not API_KEY:
    print("API Key not found!")
    exit(1)

# Places API (New) Endpoint
BASE_URL = "https://places.googleapis.com/v1/places:searchText"

# Cities to fetch data for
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

CATEGORIES = {
    "restaurant": [
        "en iyi restoranlar", "meşhur yemek yerleri", "esnaf lokantası", "kebapçı", 
        "ocakbaşı", "pizzacı", "hamburgerci", "meyhane", "sushi restoranı", "steakhouse",
        "yöresel yemekler", "lüks restoranlar", "uygun fiyatlı restoranlar"
    ],
    "cafe": [
        "en iyi kafeler", "kahve mekanları", "3. dalga kahveciler", "kitap kafe", 
        "pastane", "tatlıcı", "çay bahçesi", "nargile kafe", "çikolatacı", 
        "ders çalışma mekanı", "mekan", "kahvaltı mekanı",
        "Kahve", "Coffe", "Coffee", "Cafe", "Kafe", "Coffee Shop",
        "Starbucks", "Kahve Dünyası", "Espresso Lab", "Gloria Jeans", "Mado", "Tchibo",
        "Artukbey", "Soul Mate", "Soulmate", "Mackbear", "Yıldızkent Cafe", "Yıldızkent Kahve"
    ],
    "attraction": [
        "gezilecek yerler", "turistik yerler", "müze", "tarihi yerler", 
        "park", "alışveriş merkezi (AVM)", "plaj", "cami", "kilise", 
        "sanat galerisi", "tiyatro", "konser alanı", "manzaralı yerler"
    ]
}

OUTPUT_FILE = "src/data/real_venues.json"

def fetch_places_new(city_name, query_term):
    print(f"Searching for '{query_term}' in {city_name} (New API)...")
    
    headers = {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': API_KEY,
        # FieldMask with addressComponents added for District Separation, location for Near Me
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.priceLevel,places.rating,places.userRatingCount,places.photos,places.types,places.reviews,places.addressComponents,places.location'
    }
    
    payload = {
        "textQuery": f"{query_term} in {city_name}",
        "languageCode": "tr",
        "pageSize": 50 # Increased to get maximum possible results per page
    }
    
    try:
        response = requests.post(BASE_URL, headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
        return data.get('places', [])
    except Exception as e:
        print(f"Error fetching data: {e}")
        return []

def transform_place_new(place, city_id, category_key):
    # Construct photo URLs (Max 5)
    images = []
    if 'photos' in place:
        for photo in place['photos'][:5]:
            photo_name = photo['name']
            url = f"https://places.googleapis.com/v1/{photo_name}/media?maxHeightPx=1000&maxWidthPx=1000&key={API_KEY}"
            images.append(url)

    # Primary image (fallback to first image or None)
    photo_url = images[0] if images else None

    # Parse Real Reviews
    reviews_list = []
    if 'reviews' in place:
        for r in place['reviews']:
            reviews_list.append({
                "author": r.get('authorAttribution', {}).get('displayName', 'Misafir'),
                "rating": r.get('rating', 5),
                "text": r.get('text', {}).get('text', ''),
                "time": r.get('relativePublishTimeDescription', '')
            })

    # Extract District (Ilce)
    district = "Merkez"
    if 'addressComponents' in place:
        for component in place['addressComponents']:
            if 'administrative_area_level_2' in component.get('types', []):
                district = component.get('longText')
                break
            # Fallback for some cities where district might be level 1 or locality
            elif 'sublocality' in component.get('types', []):
                district = component.get('longText')

    # Price level mapping
    price_level = place.get('priceLevel', 'PRICE_LEVEL_UNSPECIFIED')
    price_symbol = None
    
    if price_level == 'PRICE_LEVEL_MODERATE': price_symbol = "₺₺"
    elif price_level == 'PRICE_LEVEL_EXPENSIVE': price_symbol = "₺₺₺"
    elif price_level == 'PRICE_LEVEL_INEXPENSIVE': price_symbol = "₺"
    elif price_level == 'PRICE_LEVEL_VERY_EXPENSIVE': price_symbol = "₺₺₺₺"
    
    # Extract Location
    lat = place.get('location', {}).get('latitude', 0)
    lng = place.get('location', {}).get('longitude', 0)

    return {
        "id": place.get('id'),
        "cityId": city_id,
        "name": place.get('displayName', {}).get('text', 'Bilinmeyen Mekan'),
        "category": category_key,
        "district": district, 
        "rating": place.get('rating', 0),
        "reviews": place.get('userRatingCount', 0),
        "reviewsList": reviews_list, 
        "price": price_symbol,
        "imageTerm": category_key,
        "imageUrl": photo_url,
        "images": images, # New field
        "description": place.get('formattedAddress', ''),
        "address": place.get('formattedAddress', 'Adres bilgisi yok'),
        "lat": lat,
        "lng": lng
    }

def main():
    all_venues = []
    
    for city in CITIES:
        for cat_key, queries in CATEGORIES.items():
            for query in queries:
                results = fetch_places_new(city['name'], query)
                
                # Removed [:5] limit. Taking all returned results (up to 20 per query)
                for place in results: 
                    venue = transform_place_new(place, city['id'], cat_key)
                    if not any(v['id'] == venue['id'] for v in all_venues):
                        all_venues.append(venue)
                
                time.sleep(1)

    # Save to JSON
    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(all_venues, f, ensure_ascii=False, indent=2)
    
    print(f"Successfully saved {len(all_venues)} high-quality venues with reviews.")

if __name__ == "__main__":
    main()
