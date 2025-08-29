import { create } from 'zustand';
import { ComponentOption, LiftConfiguration } from '@/types/configurator';
import { categorizeCatalogImages, CatalogImage } from './auto-categorize';

interface ConfiguratorState {
  currentConfig: LiftConfiguration;
  selectedComponent: keyof LiftConfiguration['components'] | null;
  isLoading: boolean;
  catalogImages: CatalogImage[];
  
  // Actions
  updateComponent: (componentType: keyof LiftConfiguration['components'], option: ComponentOption) => void;
  setSelectedComponent: (component: keyof LiftConfiguration['components'] | null) => void;
  resetConfiguration: () => void;
  loadCatalogImages: () => Promise<void>;
  exportToPDF: () => Promise<void>;
}

const defaultConfig: LiftConfiguration = {
  id: 'default-lift',
  name: 'Custom Lift Design',
  type: 'passenger',
  components: {
    floor: {
      id: 'floor-default',
      name: 'Standard Floor',
      image: '/catalog-images/catalog_018.png', // First floor material (corrected range)
      material: { color: '#8B7355', metalness: 0.1, roughness: 0.8 }
    },
    ceiling: {
      id: 'ceiling-default', 
      name: 'Standard Ceiling & Lighting',
      image: '/catalog-images/catalog_024.jpeg', // First ceiling design (corrected range)
      material: { color: '#F5F5F5', metalness: 0.0, roughness: 0.9 }
    },
    cop: {
      id: 'cop-default',
      name: 'Standard COP',
      image: '/catalog-images/catalog_011.png', // First COP panel (corrected range)
      material: { color: '#2C3E50', metalness: 0.8, roughness: 0.2 }
    },
    lop: {
      id: 'lop-default',
      name: 'Standard LOP', 
      image: '/catalog-images/catalog_001.png', // First LOP panel (correct)
      material: { color: '#34495E', metalness: 0.7, roughness: 0.3 }
    },
    handrail: {
      id: 'handrail-default',
      name: 'Standard Handrail',
      image: '/catalog-images/catalog_033.png', // First handrail (corrected range)
      material: { color: '#BDC3C7', metalness: 0.9, roughness: 0.1 }
    }
  }
};

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  currentConfig: defaultConfig,
  selectedComponent: null,
  isLoading: false,
  catalogImages: [],

  updateComponent: (componentType, option) => {
    set(state => ({
      currentConfig: {
        ...state.currentConfig,
        components: {
          ...state.currentConfig.components,
          [componentType]: option
        }
      }
    }));
  },

  setSelectedComponent: (component) => {
    set({ selectedComponent: component });
  },

  resetConfiguration: () => {
    set({ currentConfig: defaultConfig, selectedComponent: null });
  },

  loadCatalogImages: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/catalog-images/metadata.json');
      const data = await response.json();
      
      // Auto-categorize the images
      const categorizedImages = categorizeCatalogImages(data.images);
      
      console.log('📁 Loaded and categorized catalog images:', categorizedImages.length);
      console.log('🎯 Categories:', categorizedImages.reduce((acc, img) => {
        acc[img.category] = (acc[img.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>));
      
      set({ catalogImages: categorizedImages });
    } catch (error) {
      console.error('Failed to load catalog images:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  exportToPDF: async () => {
    // PDF export implementation
    const { jsPDF } = await import('jspdf');
    const html2canvas = (await import('html2canvas')).default;
    
    const config = get().currentConfig;
    const pdf = new jsPDF();
    
    // Add configuration details to PDF
    pdf.setFontSize(20);
    pdf.text('Lift Configuration', 20, 30);
    
    pdf.setFontSize(12);
    let yPos = 50;
    
    Object.entries(config.components).forEach(([key, component]) => {
      pdf.text(`${key.toUpperCase()}: ${component.name}`, 20, yPos);
      yPos += 10;
    });
    
    pdf.save(`${config.name}-configuration.pdf`);
  }
}));