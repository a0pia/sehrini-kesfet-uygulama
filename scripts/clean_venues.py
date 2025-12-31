import json
import os

# Define paths
FILE_PATH = os.path.join(os.path.dirname(__file__), '../src/data/real_venues.json')

# Simplified City Map (ID -> Name)
CITY_MAP = {
    1: 'Adana', 2: 'Adıyaman', 3: 'Afyon', 6: 'Ankara', 7: 'Antalya', 
    16: 'Bursa', 20: 'Denizli', 21: 'Diyarbakır', 25: 'Erzurum', 
    26: 'Eskişehir', 27: 'Gaziantep', 34: 'İstanbul', 35: 'İzmir', 
    38: 'Kayseri', 41: 'Kocaeli', 42: 'Konya', 46: 'Maraş', 47: 'Mardin', 
    48: 'Muğla', 50: 'Nevşehir', 54: 'Sakarya', 55: 'Samsun', 
    58: 'Sivas', 61: 'Trabzon', 63: 'Urfa', 65: 'Van'
    # Added major cities for collision detection
}

IDS_TO_NAMES = {
    34: "Istanbul", 6: "Ankara", 35: "Izmir", 25: "Erzurum", 7: "Antalya" 
}

def scan_data():
    print(f"Reading from {FILE_PATH}...")
    
    try:
        with open(FILE_PATH, 'r', encoding='utf-8') as f:
            venues = json.load(f)
    except FileNotFoundError:
        print("File not found.")
        return

    suspicious_count = 0
    venues_to_remove = []

    print("\n--- Scanning for City Mismatches ---")
    
    # We will check if a venue assigned to City A has City B in its address
    # List of MAJOR cities to check against
    major_cities = ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa', 'Adana', 'Gaziantep', 'Konya', 'Erzurum', 'Denizli', 'Nevşehir', 'Eskişehir']

    for venue in venues:
        cid = venue.get('cityId')
        address = venue.get('address', '').lower()
        name = venue.get('name', '')
        
        # Get the assigned city name logic (simplified)
        # If I am looking at venue with cityId=25 (Erzurum), I should NOT see 'Antalya' in the address
        
        if cid == 25: # Erzurum Check
            for bad_city in ['Nevşehir', 'Denizli', 'Ürgüp', 'Antalya', 'İstanbul', 'İzmir']:
                if bad_city.lower() in address:
                    print(f"[Mismatch-Erzurum] ID: {venue['id']} - Name: {name} - Addr: {venue['address']}")
                    venues_to_remove.append(venue['id'])
                    suspicious_count += 1
                    break
        
        if cid == 34: # Istanbul Check (Should not have Ankara, Izmir etc)
             for bad_city in ['Ankara', 'İzmir', 'Antalya', 'Bursa', 'Adana']:
                if bad_city.lower() in address and 'istanbul' not in address:
                    print(f"[Mismatch-Istanbul] ID: {venue['id']} - Name: {name} - Addr: {venue['address']}")
                    # venues_to_remove.append(venue['id']) # Use caution before auto-delete for Istanbul
                    suspicious_count += 1
                    break

    print(f"\nFound {suspicious_count} suspicious venues.")
    
    if venues_to_remove:
        print(f"Deleting {len(venues_to_remove)} confirmed invalid venues...")
        cleaned_venues = [v for v in venues if v['id'] not in venues_to_remove]
        
        with open(FILE_PATH, 'w', encoding='utf-8') as f:
            json.dump(cleaned_venues, f, ensure_ascii=False, indent=2)
        print("Cleanup complete.")
    else:
        print("No definitive deletions made.")

if __name__ == "__main__":
    scan_data()
