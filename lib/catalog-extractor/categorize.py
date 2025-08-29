import json
import os

def create_categorization_interface():
    """Create categorization template for manual sorting"""
    
    categories = {
        'floor': {'name': 'Floor Materials', 'images': []},
        'ceiling': {'name': 'Ceiling Designs', 'images': []},
        'cop': {'name': 'Car Operating Panel', 'images': []},
        'lop': {'name': 'Landing Operating Panel', 'images': []},
        'handrail': {'name': 'Handrails', 'images': []},
        'lighting': {'name': 'Lighting Systems', 'images': []},
        'doors': {'name': 'Door Systems', 'images': []},
        'control_cabinet': {'name': 'Control Systems', 'images': []},
        'safety': {'name': 'Safety Devices', 'images': []},
        'misc': {'name': 'Miscellaneous', 'images': []}
    }
    
    # Load extracted images
    try:
        with open('public/catalog-images/metadata.json', 'r') as f:
            data = json.load(f)
            images = data['images']
    except FileNotFoundError:
        print("❌ Run extract_images.py first!")
        return
    
    categorization = {
        'instructions': 'Move images from uncategorized to appropriate categories',
        'categories': categories,
        'uncategorized': images
    }
    
    with open('lib/catalog-extractor/categorization.json', 'w') as f:
        json.dump(categorization, f, indent=2)
    
    print("📋 Categorization template created!")
    print("📝 Edit: lib/catalog-extractor/categorization.json")

if __name__ == "__main__":
    create_categorization_interface()