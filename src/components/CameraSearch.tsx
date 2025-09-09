import React, { useState, useMemo } from 'react';
import { Search, Filter, Camera as CameraIcon, Star } from 'lucide-react';
import { Camera } from '../types/camera';

interface CameraSearchProps {
  cameras: Camera[];
  onCameraSelect: (camera: Camera) => void;
}

export default function CameraSearch({ cameras, onCameraSelect }: CameraSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  const brands = useMemo(() => {
    const uniqueBrands = [...new Set(cameras.map(camera => camera.brand))];
    return uniqueBrands.sort();
  }, [cameras]);

  const types = useMemo(() => {
    const uniqueTypes = [...new Set(cameras.map(camera => camera.type))];
    return uniqueTypes.sort();
  }, [cameras]);

  const filteredCameras = useMemo(() => {
    return cameras.filter(camera => {
      const matchesSearch = searchTerm === '' || 
        camera.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        camera.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        camera.model.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBrand = selectedBrand === '' || camera.brand === selectedBrand;
      const matchesType = selectedType === '' || camera.type === selectedType;
      const matchesPrice = camera.price >= priceRange[0] && camera.price <= priceRange[1];

      return matchesSearch && matchesBrand && matchesType && matchesPrice;
    });
  }, [cameras, searchTerm, selectedBrand, selectedType, priceRange]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <CameraIcon className="w-16 h-16 text-blue-600 mr-4" />
          <h1 className="text-5xl font-bold text-gray-900">Camera Explorer</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover comprehensive information about cameras from leading manufacturers. 
          Explore interactive diagrams, detailed specifications, and learn about every feature and control.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by brand, model, or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
            />
          </div>

          {/* Brand Filter */}
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
          >
            <option value="">All Brands</option>
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
          >
            <option value="">All Types</option>
            {types.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Price Range */}
          <div className="flex items-center space-x-3">
            <Filter className="text-gray-400 w-6 h-6 flex-shrink-0" />
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="text-sm text-gray-600 mt-1 text-center">
                $0 - ${priceRange[1].toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-lg text-gray-600">
          Found <span className="font-bold text-blue-600">{filteredCameras.length}</span> cameras
          {searchTerm && ` matching "${searchTerm}"`}
          {selectedBrand && ` from ${selectedBrand}`}
          {selectedType && ` in ${selectedType} category`}
        </p>
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCameras.map(camera => (
          <div
            key={camera.id}
            onClick={() => onCameraSelect(camera)}
            className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-100 group"
          >
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100">
              <img
                src={camera.frontImage}
                alt={camera.name}
                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                  {camera.type}
                </span>
                <span className="text-xs font-medium text-gray-600 bg-white px-3 py-1 rounded-full">
                  {camera.releaseYear}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {camera.name}
                </h3>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                {camera.description}
              </p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-green-600">
                  ${camera.price.toLocaleString()}
                </div>
                <div className="text-lg font-semibold text-gray-700">
                  {camera.megapixels}MP
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {camera.keyFeatures.slice(0, 2).map((feature, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{camera.features.length} interactive features</span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 mr-1" />
                  <span>Professional</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCameras.length === 0 && (
        <div className="text-center py-16">
          <div className="text-gray-300 text-8xl mb-6">📷</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">No cameras found</h3>
          <p className="text-lg text-gray-600 mb-8">
            Try adjusting your search criteria or filters to find the perfect camera
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedBrand('');
              setSelectedType('');
              setPriceRange([0, 10000]);
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}