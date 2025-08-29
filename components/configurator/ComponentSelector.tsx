'use client';

import { useState, useEffect } from 'react';
import { useConfiguratorStore } from '@/lib/configurator/store';
import { ComponentOption } from '@/types/configurator';
import Image from 'next/image';

const componentCategories = {
  floor: { name: 'Floor Materials', icon: '🏢' },
  ceiling: { name: 'Ceiling & Lighting', icon: '⬆️' },
  cop: { name: 'Car Operating Panel', icon: '🎛️' },
  lop: { name: 'Landing Operating Panel', icon: '📱' },
  handrail: { name: 'Handrails', icon: '🤚' }
};

export default function ComponentSelector() {
  const { 
    selectedComponent, 
    setSelectedComponent, 
    updateComponent, 
    catalogImages,
    loadCatalogImages,
    currentConfig 
  } = useConfiguratorStore();

  const [availableOptions, setAvailableOptions] = useState<ComponentOption[]>([]);

  useEffect(() => {
    loadCatalogImages();
  }, [loadCatalogImages]);

  useEffect(() => {
    if (selectedComponent && catalogImages.length > 0) {
      // Filter images by selected component type (exclude uncategorized internal parts)
      const filteredImages = catalogImages
        .filter(img => img.category === selectedComponent)
        .slice(0, 12) // Limit to 12 options for now
        .map((img, index) => ({
          id: `${selectedComponent}-${index}`,
          name: `${componentCategories[selectedComponent]?.name} ${index + 1}`,
          image: img.path,
          material: generateMaterialForComponent(selectedComponent, index)
        }));

      console.log(`🎯 Filtered ${filteredImages.length} images for ${selectedComponent}:`, filteredImages);
      setAvailableOptions(filteredImages);
    }
  }, [selectedComponent, catalogImages]);

  const generateMaterialForComponent = (component: string, index: number) => {
    const materials = {
      floor: [
        { color: '#8B7355', metalness: 0.1, roughness: 0.8 },
        { color: '#A0522D', metalness: 0.2, roughness: 0.7 },
        { color: '#D2B48C', metalness: 0.0, roughness: 0.9 },
      ],
      ceiling: [
        { color: '#F5F5F5', metalness: 0.0, roughness: 0.9 },
        { color: '#FFFFFF', metalness: 0.1, roughness: 0.8 },
        { color: '#E8E8E8', metalness: 0.0, roughness: 0.95 },
      ],
      cop: [
        { color: '#2C3E50', metalness: 0.8, roughness: 0.2 },
        { color: '#34495E', metalness: 0.7, roughness: 0.3 },
        { color: '#1f6886', metalness: 0.9, roughness: 0.1 },
      ],
      lop: [
        { color: '#34495E', metalness: 0.7, roughness: 0.3 },
        { color: '#2C3E50', metalness: 0.8, roughness: 0.2 },
        { color: '#1f6886', metalness: 0.9, roughness: 0.1 },
      ],
      handrail: [
        { color: '#BDC3C7', metalness: 0.9, roughness: 0.1 },
        { color: '#95A5A6', metalness: 0.8, roughness: 0.2 },
        { color: '#7F8C8D', metalness: 0.9, roughness: 0.1 },
      ],
      lighting: [
        { color: '#F39C12', metalness: 0.0, roughness: 0.0 },
        { color: '#E67E22', metalness: 0.0, roughness: 0.0 },
        { color: '#FFFFFF', metalness: 0.0, roughness: 0.0 },
      ]
    };

    return materials[component as keyof typeof materials]?.[index % 3] || 
           { color: '#888888', metalness: 0.5, roughness: 0.5 };
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Component Category Tabs */}
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Customize Your Lift</h2>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(componentCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedComponent(key as keyof typeof componentCategories)}
              className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                selectedComponent === key
                  ? 'bg-[#1f6886] text-white border-[#1f6886]'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Component Options */}
      <div className="flex-1 overflow-y-auto p-4">
        {selectedComponent ? (
          <div>
            <h3 className="text-md font-medium text-gray-900 mb-4">
              Select {componentCategories[selectedComponent]?.name}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {availableOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => updateComponent(selectedComponent, option)}
                  className={`p-2 rounded-lg border transition-all ${
                    currentConfig.components[selectedComponent]?.id === option.id
                      ? 'border-[#1f6886] ring-2 ring-[#1f6886] ring-opacity-20'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-square relative mb-2 rounded overflow-hidden">
                    <Image
                      src={option.image}
                      alt={option.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <p className="text-xs font-medium text-gray-900 truncate">
                    {option.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-4">🏗️</div>
              <p>Select a component to customize</p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="border-t border-gray-200 p-4 space-y-2">
        <button
          onClick={() => useConfiguratorStore.getState().exportToPDF()}
          className="w-full bg-[#1f6886] text-white py-2 px-4 rounded-lg font-medium hover:bg-[#1a5a75] transition-colors"
        >
          Export Configuration
        </button>
        <button
          onClick={() => useConfiguratorStore.getState().resetConfiguration()}
          className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Reset to Default
        </button>
      </div>
    </div>
  );
}