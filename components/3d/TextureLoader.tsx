'use client';

import { useState, useEffect, useMemo } from 'react';
import * as THREE from 'three';

export interface TextureLoaderState {
  texture: THREE.Texture | null;
  isLoading: boolean;
  hasError: boolean;
  progress: number;
}

export function useTextureLoader(imagePath: string): TextureLoaderState {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!imagePath) {
      setIsLoading(false);
      setHasError(true);
      setProgress(0);
      return;
    }

    setIsLoading(true);
    setHasError(false);
    setProgress(0);

    const loader = new THREE.TextureLoader();
    
    // Set up progress tracking
    const manager = new THREE.LoadingManager();
    loader.manager = manager;
    
    manager.onProgress = (url, loaded, total) => {
      if (total > 0) {
        setProgress((loaded / total) * 100);
      }
    };

    loader.load(
      imagePath,
      (loadedTexture) => {
        // Configure texture settings for better appearance
        loadedTexture.wrapS = THREE.RepeatWrapping;
        loadedTexture.wrapT = THREE.RepeatWrapping;
        loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTexture.magFilter = THREE.LinearFilter;
        loadedTexture.generateMipmaps = true;
        loadedTexture.flipY = false; // Important for proper UV mapping
        
        // Enhanced settings for better catalog image visibility
        loadedTexture.anisotropy = 16; // Better texture quality at angles
        // Note: colorSpace is the modern property for texture encoding
        
        console.log(`✅ Loaded texture: ${imagePath}`, loadedTexture);
        
        setTexture(loadedTexture);
        setIsLoading(false);
        setProgress(100);
      },
      (progressEvent) => {
        if (progressEvent.lengthComputable) {
          setProgress((progressEvent.loaded / progressEvent.total) * 100);
        }
      },
      (error) => {
        console.warn(`Failed to load texture: ${imagePath}`, error);
        setHasError(true);
        setIsLoading(false);
        setProgress(0);
      }
    );

    // Cleanup function
    return () => {
      if (texture) {
        texture.dispose();
      }
    };
  }, [imagePath]);

  return { texture, isLoading, hasError, progress };
}

export interface TexturedMaterialProps {
  imagePath: string;
  fallbackColor: string;
  metalness?: number;
  roughness?: number;
  repeatX?: number;
  repeatY?: number;
  tintColor?: string;
}

export function useTexturedMaterial({
  imagePath,
  fallbackColor,
  metalness = 0.5,
  roughness = 0.5,
  repeatX = 1,
  repeatY = 1,
  tintColor
}: TexturedMaterialProps) {
  const { texture, isLoading, hasError } = useTextureLoader(imagePath);

  const material = useMemo(() => {
    const baseProps = {
      color: tintColor || fallbackColor,
      metalness,
      roughness,
      transparent: false, // Make materials opaque for better texture visibility
    };

    if (texture && !hasError) {
      // Configure texture repeat
      texture.repeat.set(repeatX, repeatY);
      texture.needsUpdate = true;
      
      return {
        ...baseProps,
        map: texture,
        // Use white color for better texture visibility (no tinting)
        color: new THREE.Color(0xffffff),
        // Enhanced settings for better texture display
        transparent: false,
        opacity: 1.0,
      };
    }

    return baseProps;
  }, [texture, hasError, fallbackColor, metalness, roughness, repeatX, repeatY, tintColor]);

  return { material, isLoading, hasError };
}

// Component for showing texture loading states
export function TextureLoadingIndicator({ 
  isLoading, 
  hasError, 
  progress,
  componentName 
}: { 
  isLoading: boolean; 
  hasError: boolean; 
  progress: number;
  componentName: string;
}) {
  if (!isLoading && !hasError) return null;

  return (
    <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs z-10">
      {isLoading && (
        <div className="flex items-center space-x-2">
          <div className="animate-spin h-3 w-3 border border-white border-t-transparent rounded-full"></div>
          <span>Loading {componentName} {Math.round(progress)}%</span>
        </div>
      )}
      {hasError && (
        <div className="text-red-300">
          ⚠️ {componentName} texture failed
        </div>
      )}
    </div>
  );
} 