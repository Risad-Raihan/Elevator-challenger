'use client';

import { useState, useEffect } from 'react';
import { useConfiguratorStore } from '@/lib/configurator/store';
import { useTextureLoader } from './TextureLoader';

interface TextureLoadingStatus {
  component: string;
  isLoading: boolean;
  hasError: boolean;
  progress: number;
}

export function TexturePreloader() {
  const { currentConfig } = useConfiguratorStore();
  const [loadingStatuses, setLoadingStatuses] = useState<TextureLoadingStatus[]>([]);

  // Track loading status for each component
  const floorTexture = useTextureLoader(currentConfig.components.floor.image);
  const ceilingTexture = useTextureLoader(currentConfig.components.ceiling.image);
  const copTexture = useTextureLoader(currentConfig.components.cop.image);
  const lopTexture = useTextureLoader(currentConfig.components.lop.image);
  const handrailTexture = useTextureLoader(currentConfig.components.handrail.image);

  useEffect(() => {
    const statuses: TextureLoadingStatus[] = [
      {
        component: 'Floor',
        isLoading: floorTexture.isLoading,
        hasError: floorTexture.hasError,
        progress: floorTexture.progress,
      },
      {
        component: 'Ceiling',
        isLoading: ceilingTexture.isLoading,
        hasError: ceilingTexture.hasError,
        progress: ceilingTexture.progress,
      },
      {
        component: 'Control Panel',
        isLoading: copTexture.isLoading,
        hasError: copTexture.hasError,
        progress: copTexture.progress,
      },
      {
        component: 'Call Panel',
        isLoading: lopTexture.isLoading,
        hasError: lopTexture.hasError,
        progress: lopTexture.progress,
      },
      {
        component: 'Handrail',
        isLoading: handrailTexture.isLoading,
        hasError: handrailTexture.hasError,
        progress: handrailTexture.progress,
      },
    ];

    setLoadingStatuses(statuses);
  }, [floorTexture, ceilingTexture, copTexture, lopTexture, handrailTexture]);

  const allLoaded = loadingStatuses.every(status => !status.isLoading && !status.hasError);
  const hasErrors = loadingStatuses.some(status => status.hasError);
  const totalProgress = loadingStatuses.reduce((sum, status) => sum + status.progress, 0) / loadingStatuses.length;

  // Don't show if everything is loaded and no errors
  if (allLoaded && !hasErrors) {
    return null;
  }

  return (
    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg p-4 min-w-[250px] z-10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">Loading Textures</h3>
        <div className="text-xs text-gray-500">
          {Math.round(totalProgress)}%
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
        <div 
          className="bg-[#1f6886] h-2 rounded-full transition-all duration-300"
          style={{ width: `${totalProgress}%` }}
        />
      </div>

      {/* Individual component statuses */}
      <div className="space-y-2">
        {loadingStatuses.map((status) => (
          <div key={status.component} className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              {status.isLoading && (
                <div className="animate-spin h-3 w-3 border border-[#1f6886] border-t-transparent rounded-full" />
              )}
              {status.hasError && (
                <div className="text-red-500">⚠️</div>
              )}
              {!status.isLoading && !status.hasError && (
                <div className="text-green-500">✅</div>
              )}
              <span className={`${status.hasError ? 'text-red-600' : 'text-gray-700'}`}>
                {status.component}
              </span>
            </div>
            <span className="text-gray-500">
              {status.isLoading ? `${Math.round(status.progress)}%` : 
               status.hasError ? 'Failed' : 'Ready'}
            </span>
          </div>
        ))}
      </div>

      {hasErrors && (
        <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
          <div className="font-medium">Some textures failed to load</div>
          <div>Fallback colors are being used instead.</div>
        </div>
      )}
    </div>
  );
}

// Simplified version for just showing loading state
export function SimpleTextureLoader() {
  const { currentConfig } = useConfiguratorStore();
  
  const floorTexture = useTextureLoader(currentConfig.components.floor.image);
  const ceilingTexture = useTextureLoader(currentConfig.components.ceiling.image);
  const copTexture = useTextureLoader(currentConfig.components.cop.image);
  const lopTexture = useTextureLoader(currentConfig.components.lop.image);
  const handrailTexture = useTextureLoader(currentConfig.components.handrail.image);

  const anyLoading = floorTexture.isLoading || ceilingTexture.isLoading || 
                   copTexture.isLoading || lopTexture.isLoading || handrailTexture.isLoading;
  
  const anyErrors = floorTexture.hasError || ceilingTexture.hasError || 
                   copTexture.hasError || lopTexture.hasError || handrailTexture.hasError;

  if (!anyLoading && !anyErrors) {
    return null;
  }

  return (
    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm z-10">
      {anyLoading && (
        <div className="flex items-center space-x-2">
          <div className="animate-spin h-4 w-4 border border-white border-t-transparent rounded-full" />
          <span>Loading materials...</span>
        </div>
      )}
      {!anyLoading && anyErrors && (
        <div className="flex items-center space-x-2 text-yellow-300">
          <span>⚠️</span>
          <span>Some materials failed to load</span>
        </div>
      )}
    </div>
  );
} 