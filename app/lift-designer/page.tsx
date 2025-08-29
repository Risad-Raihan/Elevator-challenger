'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import ComponentSelector from '@/components/configurator/ComponentSelector';

// Dynamically import 3D components to avoid SSR issues
const LiftViewer = dynamic(() => import('@/components/3d/LiftViewer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1f6886] mx-auto mb-4"></div>
        <p className="text-gray-600">Loading 3D Viewer...</p>
      </div>
    </div>
  )
});

export default function LiftDesignerPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Lift Designer</h1>
              <p className="text-sm text-gray-600">Design your perfect elevator</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Challenger Elevator
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Component Selector - Left Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border h-full">
              <ComponentSelector />
            </div>
          </div>

          {/* 3D Viewer - Right Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border h-full overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">3D Preview</h2>
                <p className="text-sm text-gray-600">Rotate, zoom, and explore your design</p>
              </div>
              <div className="h-[calc(100%-80px)]">
                <Suspense fallback={
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1f6886]"></div>
                  </div>
                }>
                  <LiftViewer />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}