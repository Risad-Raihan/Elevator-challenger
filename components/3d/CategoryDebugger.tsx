'use client';

import { useEffect, useState } from 'react';
import { useConfiguratorStore } from '@/lib/configurator/store';

export function CategoryDebugger() {
  const { catalogImages } = useConfiguratorStore();
  const [isVisible, setIsVisible] = useState(false);

  if (!isVisible) {
    return (
      <button 
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-purple-600 text-white px-3 py-2 rounded-lg text-sm z-50"
      >
        Show Categories
      </button>
    );
  }

  const categories = catalogImages.reduce((acc, img) => {
    if (!acc[img.category]) acc[img.category] = [];
    acc[img.category].push(img);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg p-4 max-w-md max-h-96 overflow-y-auto z-50 shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-lg">Image Categories</h3>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-3">
        {Object.entries(categories).map(([category, images]) => (
          <div key={category} className="border border-gray-200 rounded p-2">
            <h4 className="font-semibold text-sm capitalize mb-2">
              {category} ({images.length} images)
            </h4>
            <div className="text-xs text-gray-600">
              {category === 'lop' && 'Images 1-10: Landing Operating Panels'}
              {category === 'cop' && 'Images 11-17: Car Operating Panels'}
              {category === 'floor' && 'Images 18-23: Floor Materials'}
              {category === 'ceiling' && 'Images 24-32: Ceiling & Lighting'}
              {category === 'handrail' && 'Images 33-38: Handrail Styles'}
              {category === 'uncategorized' && 'Images 39-83: Other Parts (excluded)'}
            </div>
            <div className="mt-1 text-xs">
              Range: catalog_{String(Math.min(...images.map(img => img.id))).padStart(3, '0')} - catalog_{String(Math.max(...images.map(img => img.id))).padStart(3, '0')}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-2 bg-green-50 rounded text-xs">
        <div className="font-semibold text-green-800">✅ Categorization Complete!</div>
        <div className="text-green-700">
          • {categories.lop?.length || 0} LOP panels
          • {categories.cop?.length || 0} COP panels  
          • {categories.floor?.length || 0} Floor materials
          • {categories.ceiling?.length || 0} Ceiling & lighting
          • {categories.handrail?.length || 0} Handrail styles
          • {categories.uncategorized?.length || 0} Other parts (hidden)
        </div>
      </div>
    </div>
  );
} 