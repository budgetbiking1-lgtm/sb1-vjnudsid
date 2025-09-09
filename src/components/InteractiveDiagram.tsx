import React, { useState } from 'react';
import { Camera, CameraFeature } from '../types/camera';

interface InteractiveDiagramProps {
  camera: Camera;
  selectedFeature: CameraFeature | null;
  onFeatureSelect: (feature: CameraFeature) => void;
}

export default function InteractiveDiagram({ camera, selectedFeature, onFeatureSelect }: InteractiveDiagramProps) {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  const features = camera.features.filter(feature => feature.side === 'front');

  return (
    <div className="relative">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Camera Overview</h3>
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl border border-gray-200">
        <img
          src={camera.frontImage}
          alt={`${camera.name} front view`}
          className="w-full h-96 object-cover"
        />
        
        {/* Feature Hotspots */}
        {features.map(feature => {
          const isSelected = selectedFeature?.id === feature.id;
          const isHovered = hoveredFeature === feature.id;
          
          return (
            <button
              key={feature.id}
              className={`absolute w-8 h-8 border-4 border-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-125 ${
                isSelected 
                  ? 'bg-orange-500 animate-pulse scale-125 shadow-orange-300' 
                  : isHovered
                  ? 'bg-blue-600 scale-110'
                  : 'bg-blue-500 hover:bg-blue-600'
              }`}
              style={{
                left: `${feature.position.x}%`,
                top: `${feature.position.y}%`,
                boxShadow: isSelected ? '0 0 20px rgba(249, 115, 22, 0.6)' : undefined
              }}
              onClick={() => onFeatureSelect(feature)}
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <span className="sr-only">{feature.name}</span>
              {isSelected && (
                <div className="absolute inset-0 rounded-full bg-orange-500 animate-ping"></div>
              )}
            </button>
          );
        })}

        {/* Feature Connection Lines */}
        {features.map(feature => {
          const isSelected = selectedFeature?.id === feature.id;
          
          return (
            <div
              key={`line-${feature.id}`}
              className="absolute pointer-events-none"
              style={{
                left: `${feature.position.x}%`,
                top: `${feature.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className={`w-12 h-0.5 origin-left transform rotate-45 shadow-sm transition-all duration-300 ${
                isSelected ? 'bg-orange-500' : 'bg-blue-500'
              }`}></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}