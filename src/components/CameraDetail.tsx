import React, { useState } from 'react';
import { ArrowLeft, Star, Shield, Camera as CameraIcon, Zap } from 'lucide-react';
import { Camera, CameraFeature } from '../types/camera';
import InteractiveDiagram from './InteractiveDiagram';
import FeatureList from './FeatureList';

interface CameraDetailProps {
  camera: Camera;
  onBack: () => void;
}

export default function CameraDetail({ camera, onBack }: CameraDetailProps) {
  const [selectedFeature, setSelectedFeature] = useState<CameraFeature | null>(null);

  const handleFeatureSelect = (feature: CameraFeature) => {
    setSelectedFeature(selectedFeature?.id === feature.id ? null : feature);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200 mr-4 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Search
        </button>
      </div>

      {/* Camera Overview */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-2 rounded-full">
                {camera.type}
              </span>
              <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {camera.releaseYear}
              </span>
              {camera.weatherSealing && (
                <div className="flex items-center text-green-600 bg-green-100 px-3 py-1 rounded-full">
                  <Shield className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Weather Sealed</span>
                </div>
              )}
              {camera.imageStabilization && (
                <div className="flex items-center text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                  <Zap className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Stabilized</span>
                </div>
              )}
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{camera.name}</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{camera.description}</p>
            <div className="text-4xl font-bold text-green-600 mb-8">
              ${camera.price.toLocaleString()}
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
              <div className="grid grid-cols-1 gap-3">
                {camera.keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
            <img
              src={camera.frontImage}
              alt={camera.name}
              className="w-full h-80 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Sensor</h4>
              <p className="text-gray-700 text-lg">{camera.megapixels}MP</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">ISO Range</h4>
              <p className="text-gray-700">{camera.isoRange}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Video</h4>
              <p className="text-gray-700">{camera.videoResolution}</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Lens Mount</h4>
              <p className="text-gray-700">{camera.lensMount}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Weight</h4>
              <p className="text-gray-700">{camera.weight}g</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Dimensions</h4>
              <p className="text-gray-700">{camera.dimensions}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Battery Life</h4>
              <p className="text-gray-700">{camera.batteryLife} shots</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Screen</h4>
              <p className="text-gray-700">{camera.screenSize}" {camera.screenType}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Viewfinder</h4>
              <p className="text-gray-700">{camera.viewfinder}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">AF Points</h4>
              <p className="text-gray-700">{camera.autofocusPoints.toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Burst Speed</h4>
              <p className="text-gray-700">{camera.continuousShootingSpeed} fps</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Storage</h4>
              <p className="text-gray-700">{camera.storageType}</p>
            </div>
          </div>
        </div>

        {/* Connectivity */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">Connectivity</h4>
          <div className="flex flex-wrap gap-2">
            {camera.connectivity.map((conn, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {conn}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Camera Guide */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center mb-8">
          <CameraIcon className="w-8 h-8 mr-3 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Interactive Camera Guide</h2>
        </div>
        <p className="text-gray-600 mb-8 text-lg">
          Explore every feature, button, and control on your camera. Click on features in the list below to see them highlighted on the camera image.
        </p>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <InteractiveDiagram 
            camera={camera} 
            selectedFeature={selectedFeature}
            onFeatureSelect={handleFeatureSelect}
          />
          <FeatureList 
            camera={camera}
            selectedFeature={selectedFeature}
            onFeatureSelect={handleFeatureSelect}
          />
        </div>
      </div>
    </div>
  );
}