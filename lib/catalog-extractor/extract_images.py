import os
import zipfile
import shutil
from pathlib import Path
import json

def extract_catalog_images(docx_path="Catalog.docx", output_dir="public/catalog-images"):
    """Extract all images from catalog docx file"""
    
    # Ensure we're in the right directory
    if not os.path.exists(docx_path):
        print(f"Error: {docx_path} not found in current directory")
        print("Please place Catalog.docx in the project root")
        return []
    
    # Create output directory
    Path(output_dir).mkdir(parents=True, exist_ok=True)
    
    extracted_images = []
    
    try:
        with zipfile.ZipFile(docx_path, 'r') as zip_ref:
            image_files = [f for f in zip_ref.namelist() 
                          if f.startswith('word/media/') and 
                          f.lower().endswith(('.png', '.jpg', '.jpeg', '.gif'))]
            
            print(f"🔍 Found {len(image_files)} images in catalog")
            
            for i, img_file in enumerate(image_files, 1):
                file_extension = img_file.split('.')[-1].lower()
                new_filename = f"catalog_{i:03d}.{file_extension}"
                output_path = os.path.join(output_dir, new_filename)
                
                with zip_ref.open(img_file) as source:
                    with open(output_path, 'wb') as target:
                        shutil.copyfileobj(source, target)
                
                extracted_images.append({
                    'id': i,
                    'filename': new_filename,
                    'path': f"/catalog-images/{new_filename}",
                    'category': 'uncategorized',
                    'component_type': None,
                    'original_name': img_file
                })
                
                if i % 10 == 0:
                    print(f"✅ Extracted {i}/{len(image_files)} images...")
    
    except Exception as e:
        print(f"❌ Error extracting images: {e}")
        return []
    
    # Save metadata
    metadata_path = f"{output_dir}/metadata.json"
    with open(metadata_path, 'w') as f:
        json.dump({
            'total_images': len(extracted_images),
            'extraction_date': str(Path().resolve()),
            'images': extracted_images
        }, f, indent=2)
    
    print(f"🎉 Successfully extracted {len(extracted_images)} images")
    print(f"📁 Images: {output_dir}/")
    print(f"📄 Metadata: {metadata_path}")
    
    return extracted_images

if __name__ == "__main__":
    extract_catalog_images()