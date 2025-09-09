import React, { useState } from 'react';
import { Camera } from './types/camera';
import { cameras } from './data/cameras';
import CameraSearch from './components/CameraSearch';
import CameraDetail from './components/CameraDetail';

function App() {
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);

  const handleCameraSelect = (camera: Camera) => {
    setSelectedCamera(camera);
  };

  const handleBackToSearch = () => {
    setSelectedCamera(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {selectedCamera ? (
        <CameraDetail camera={selectedCamera} onBack={handleBackToSearch} />
      ) : (
        <CameraSearch cameras={cameras} onCameraSelect={handleCameraSelect} />
      )}
    </div>
  );
}

export default App;