export interface CameraFeature {
  id: string;
  name: string;
  description: string;
  position: {
    x: number; // percentage from left
    y: number; // percentage from top
  };
  side: 'front' | 'back';
}

export interface Camera {
  id: string;
  brand: string;
  model: string;
  name: string;
  price: number;
  type: 'DSLR' | 'Mirrorless' | 'Point & Shoot' | 'Film' | 'Medium Format' | 'Action';
  releaseYear: number;
  megapixels: number;
  isoRange: string;
  videoResolution: string;
  lensMount: string;
  bodyType: string;
  weight: number; // in grams
  dimensions: string;
  batteryLife: number; // shots
  screenSize: number; // inches
  screenType: string;
  viewfinder: string;
  autofocusPoints: number;
  continuousShootingSpeed: number; // fps
  storageType: string;
  connectivity: string[];
  weatherSealing: boolean;
  imageStabilization: boolean;
  frontImage: string;
  backImage: string;
  features: CameraFeature[];
  description: string;
  keyFeatures: string[];
}