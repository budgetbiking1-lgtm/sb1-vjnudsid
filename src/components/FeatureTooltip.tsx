import React from 'react';
import { CameraFeature } from '../types/camera';

interface FeatureTooltipProps {
  feature: CameraFeature;
  isVisible: boolean;
  position: { x: number; y: number };
}

export default function FeatureTooltip({ feature, isVisible, position }: FeatureTooltipProps) {
  if (!isVisible) return null;

  return (
    <div
      className="absolute z-50 bg-gray-900 text-white p-4 rounded-lg shadow-xl max-w-xs transform transition-all duration-200"
      style={{
        left: `${position.x}px`,
        top: `${position.y - 10}px`,
        transform: 'translateX(-50%) translateY(-100%)'
      }}
    >
      <div className="font-semibold text-sm mb-2 text-blue-300">{feature.name}</div>
      <div className="text-sm leading-relaxed">{feature.description}</div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  );
}