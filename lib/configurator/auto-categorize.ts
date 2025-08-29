// Auto-categorization system for catalog images
export interface CatalogImage {
  id: number;
  filename: string;
  path: string;
  category: string;
  component_type: string | null;
}

// CORRECTED categorization based on actual catalog structure
// EXACT image ranges provided by user analysis
export function categorizeCatalogImages(images: CatalogImage[]): CatalogImage[] {
  return images.map((image, index) => {
    const imageNumber = image.id;
    
    // EXACT categorization based on actual catalog content
    let category = 'uncategorized';
    let component_type = null;
    
    if (imageNumber >= 1 && imageNumber <= 10) {
      // LOP: catalog_001.png to catalog_010.png (10 images)
      category = 'lop';
      component_type = 'lop';
    } else if (imageNumber >= 11 && imageNumber <= 17) {
      // COP: catalog_011.png to catalog_017.png (7 images)
      category = 'cop';
      component_type = 'cop';
    } else if (imageNumber >= 18 && imageNumber <= 23) {
      // Floor: catalog_018.png to catalog_023.png (6 images)
      category = 'floor';
      component_type = 'floor';
    } else if (imageNumber >= 24 && imageNumber <= 32) {
      // Ceiling: catalog_024.png to catalog_032.png (9 images) - includes lighting
      category = 'ceiling';
      component_type = 'ceiling';
    } else if (imageNumber >= 33 && imageNumber <= 38) {
      // Handrail: catalog_033.png to catalog_038.png (6 images)
      category = 'handrail';
      component_type = 'handrail';
    }
    // Images 39-83: Other parts - excluded from configurator
    // These will remain as 'uncategorized' and won't show up in the component selector
    
    return {
      ...image,
      category,
      component_type,
    };
  });
}

// Alternative: Categorize based on filename patterns or content analysis
export function categorizeByFilename(images: CatalogImage[]): CatalogImage[] {
  return images.map(image => {
    const filename = image.filename.toLowerCase();
    let category = 'uncategorized';
    let component_type = null;
    
    // Look for keywords in filename (if your catalog has descriptive names)
    if (filename.includes('floor') || filename.includes('tile') || filename.includes('marble')) {
      category = 'floor';
      component_type = 'floor';
    } else if (filename.includes('ceiling') || filename.includes('light') || filename.includes('panel')) {
      category = 'ceiling';
      component_type = 'ceiling';
    } else if (filename.includes('button') || filename.includes('control') || filename.includes('cop')) {
      category = 'cop';
      component_type = 'cop';
    } else if (filename.includes('call') || filename.includes('lop') || filename.includes('landing')) {
      category = 'lop';
      component_type = 'lop';
    } else if (filename.includes('rail') || filename.includes('handrail') || filename.includes('grip')) {
      category = 'handrail';
      component_type = 'handrail';
    } else if (filename.includes('light') || filename.includes('led') || filename.includes('lamp')) {
      category = 'lighting';
      component_type = 'lighting';
    }
    
    return {
      ...image,
      category,
      component_type,
    };
  });
}

// Get categorized images for a specific component
export function getImagesForComponent(images: CatalogImage[], componentType: string): CatalogImage[] {
  return images.filter(img => 
    img.category === componentType || 
    img.component_type === componentType ||
    img.category === 'uncategorized' // Include uncategorized as fallback
  );
} 