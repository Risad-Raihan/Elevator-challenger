'use client';

import { useConfiguratorStore } from '@/lib/configurator/store';

export function TextureDebugger() {
  const { currentConfig } = useConfiguratorStore();

  const components = [
    { name: 'Floor', component: currentConfig.components.floor },
    { name: 'Ceiling', component: currentConfig.components.ceiling },
    { name: 'COP', component: currentConfig.components.cop },
    { name: 'LOP', component: currentConfig.components.lop },
    { name: 'Handrail', component: currentConfig.components.handrail },
    { name: 'Lighting', component: currentConfig.components.lighting },
  ];

  return (
    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg p-4 max-w-sm z-10">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Texture Debug Info</h3>
      <div className="space-y-2">
        {components.map(({ name, component }) => (
          <div key={name} className="text-xs">
            <div className="font-medium text-gray-800">{name}:</div>
            <div className="text-gray-600 pl-2">
              <div>Image: {component.image}</div>
              <div>Color: {component.material?.color}</div>
              <div className="flex items-center space-x-2 mt-1">
                <div className="w-4 h-4 border border-gray-300 rounded" 
                     style={{ backgroundColor: component.material?.color }} />
                <img 
                  src={component.image} 
                  alt={name}
                  className="w-8 h-8 object-cover border border-gray-300 rounded"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={(e) => {
                    console.log(`✅ ${name} texture loaded successfully`);
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200">
        <button 
          onClick={() => {
            console.log('Current Configuration:', currentConfig);
            components.forEach(({ name, component }) => {
              console.log(`${name}:`, {
                image: component.image,
                material: component.material
              });
            });
          }}
          className="text-xs text-blue-600 hover:text-blue-800"
        >
          Log Config to Console
        </button>
      </div>
    </div>
  );
}

// Simple component to test if images exist
export function ImageTester({ imagePath }: { imagePath: string }) {
  return (
    <div className="p-2 border border-gray-300 rounded bg-white">
      <div className="text-xs mb-1">Testing: {imagePath}</div>
      <img 
        src={imagePath}
        alt="Test"
        className="w-16 h-16 object-cover border"
        onLoad={() => console.log(`✅ Image loaded: ${imagePath}`)}
        onError={() => console.log(`❌ Image failed: ${imagePath}`)}
      />
    </div>
  );
} 