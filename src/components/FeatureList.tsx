import React from 'react';
import { Camera, CameraFeature } from '../types/camera';
import { Settings, Zap, Focus, Camera as CameraIcon } from 'lucide-react';

interface FeatureListProps {
  camera: Camera;
  selectedFeature: CameraFeature | null;
  onFeatureSelect: (feature: CameraFeature) => void;
}

export default function FeatureList({ camera, selectedFeature, onFeatureSelect }: FeatureListProps) {
  const features = camera.features.filter(feature => feature.side === 'front');

  const getFeatureIcon = (featureName: string) => {
    const name = featureName.toLowerCase();
    if (name.includes('button') || name.includes('switch')) return Settings;
    if (name.includes('focus') || name.includes('af')) return Focus;
    if (name.includes('flash') || name.includes('light')) return Zap;
    return CameraIcon;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Camera Features & Controls</h3>
      <p className="text-gray-600 mb-6">
        Click on any feature below to highlight it on the camera and see detailed information.
      </p>
      
      <div className="grid gap-3">
        {features.map(feature => {
          const isSelected = selectedFeature?.id === feature.id;
          const Icon = getFeatureIcon(feature.name);
          
          return (
            <button
              key={feature.id}
              onClick={() => onFeatureSelect(feature)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                isSelected
                  ? 'border-orange-500 bg-orange-50 shadow-lg shadow-orange-100'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${
                  isSelected ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`font-semibold mb-1 ${
                    isSelected ? 'text-orange-900' : 'text-gray-900'
                  }`}>
                    {feature.name}
                  </h4>
                  <p className={`text-sm leading-relaxed ${
                    isSelected ? 'text-orange-700' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedFeature && (
        <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <CameraIcon className="w-6 h-6 text-orange-600" />
            </div>
            <h4 className="text-xl font-bold text-orange-900">
              {selectedFeature.name}
            </h4>
          </div>
          <p className="text-orange-800 leading-relaxed text-lg">
            {selectedFeature.description}
          </p>
          <div className="mt-4 p-3 bg-white rounded-lg border border-orange-200">
            <p className="text-sm text-orange-700">
              <strong>Location:</strong> This feature is located on the front of the camera at position 
              {selectedFeature.position.x}% from left, {selectedFeature.position.y}% from top.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}