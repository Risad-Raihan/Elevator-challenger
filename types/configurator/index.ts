export interface LiftConfiguration {
    id: string;
    name: string;
    type: 'passenger' | 'freight' | 'hospital';
    components: {
      floor: ComponentOption;
      ceiling: ComponentOption;
      cop: ComponentOption;
      lop: ComponentOption;
      handrail: ComponentOption;
    };
  }
  
  export interface ComponentOption {
    id: string;
    name: string;
    image: string;
    texture?: string;
    material?: MaterialProperties;
    price?: number;
  }
  
  export interface MaterialProperties {
    color: string;
    metalness: number;
    roughness: number;
    normalMap?: string;
  }
  
  export interface CatalogImage {
    id: number;
    filename: string;
    path: string;
    category: string;
    component_type: string | null;
  }