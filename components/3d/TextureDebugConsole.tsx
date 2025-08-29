'use client';

import { useEffect } from 'react';
import { useConfiguratorStore } from '@/lib/configurator/store';

export function TextureDebugConsole() {
  const { currentConfig, catalogImages } = useConfiguratorStore();

  useEffect(() => {
    console.log('🔍 TEXTURE DEBUG INFO:');
    console.log('📦 Current Config:', currentConfig);
    console.log('📁 Catalog Images:', catalogImages.length, 'images loaded');
    
    // Test each component's image
    Object.entries(currentConfig.components).forEach(([componentName, component]) => {
      console.log(`\n🧩 ${componentName.toUpperCase()}:`);
      console.log(`  Image Path: ${component.image}`);
      console.log(`  Material:`, component.material);
      
      // Test if image can be loaded
      if (typeof window !== 'undefined') {
        const testImg = new Image();
        testImg.onload = () => {
          console.log(`  ✅ ${componentName} image loaded successfully`);
        };
        testImg.onerror = () => {
          console.log(`  ❌ ${componentName} image failed to load`);
        };
        testImg.src = component.image;
      }
    });

    // Show categorized images
    if (catalogImages.length > 0) {
      console.log('\n📊 CATEGORIZED IMAGES:');
      const categories = catalogImages.reduce((acc, img) => {
        if (!acc[img.category]) acc[img.category] = [];
        acc[img.category].push(img);
        return acc;
      }, {} as Record<string, any[]>);
      
      Object.entries(categories).forEach(([category, images]) => {
        console.log(`  ${category}: ${images.length} images`);
        images.slice(0, 3).forEach(img => {
          console.log(`    - ${img.filename} (${img.path})`);
        });
      });
    }
  }, [currentConfig, catalogImages]);

  // Test direct image access
  useEffect(() => {
    const testImages = [
      '/catalog-images/catalog_001.png',
      '/catalog-images/catalog_002.png', 
      '/catalog-images/catalog_003.jpeg',
      '/catalog-images/catalog_004.jpeg',
      '/catalog-images/catalog_005.png'
    ];

    console.log('\n🧪 TESTING DIRECT IMAGE ACCESS:');
    testImages.forEach(imagePath => {
      if (typeof window !== 'undefined') {
        fetch(imagePath)
          .then(response => {
            if (response.ok) {
              console.log(`✅ ${imagePath} - accessible`);
            } else {
              console.log(`❌ ${imagePath} - ${response.status} ${response.statusText}`);
            }
          })
          .catch(error => {
            console.log(`❌ ${imagePath} - ${error.message}`);
          });
      }
    });
  }, []);

  return null; // This component only logs to console
}

// Component that shows texture loading in the UI
export function TextureStatusDisplay() {
  const { currentConfig, catalogImages } = useConfiguratorStore();

  return (
    <div className="absolute top-4 right-4 bg-black/80 text-white p-4 rounded-lg text-xs max-w-sm z-50">
      <h3 className="font-bold mb-2">Texture Status</h3>
      <div className="space-y-1">
        <div>Catalog Images: {catalogImages.length}</div>
        {Object.entries(currentConfig.components).map(([name, component]) => (
          <div key={name} className="flex justify-between">
            <span>{name}:</span>
            <span className="ml-2 truncate max-w-[120px]">
              {component.image.split('/').pop()}
            </span>
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => {
          console.log('🔄 REFRESHING TEXTURE DEBUG INFO');
          // Trigger a reload of catalog images
          useConfiguratorStore.getState().loadCatalogImages();
        }}
        className="mt-2 bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs"
      >
        Reload Images
      </button>
    </div>
  );
} 