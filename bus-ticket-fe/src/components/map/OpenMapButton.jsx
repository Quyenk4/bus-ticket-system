import React from 'react';
import { Navigation } from 'lucide-react';

const OpenMapButton = ({ markers = [], disabled = null, text = null }) => {
  // Filter valid markers
  const validMarkers = (markers || []).filter(m => 
    m.latitude !== null && 
    m.longitude !== null && 
    m.latitude !== '' && 
    m.longitude !== '' && 
    !isNaN(Number(m.latitude)) && 
    !isNaN(Number(m.longitude))
  );

  const hasCoordinates = validMarkers.length > 0;

  const handleOpenGoogleMaps = () => {
    if (!hasCoordinates) return;
    
    let url = '';
    if (validMarkers.length === 1) {
      // Single point
      url = `https://www.google.com/maps/search/?api=1&query=${Number(validMarkers[0].latitude)},${Number(validMarkers[0].longitude)}`;
    } else {
      // Route with multiple points
      const origin = `${Number(validMarkers[0].latitude)},${Number(validMarkers[0].longitude)}`;
      const destination = `${Number(validMarkers[validMarkers.length - 1].latitude)},${Number(validMarkers[validMarkers.length - 1].longitude)}`;
      let waypoints = '';
      if (validMarkers.length > 2) {
        const intermediate = validMarkers.slice(1, -1);
        waypoints = `&waypoints=${intermediate.map(wp => `${Number(wp.latitude)},${Number(wp.longitude)}`).join('|')}`;
      }
      url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints}`;
    }
    
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isBtnDisabled = disabled !== null ? disabled : !hasCoordinates;
  const showActiveState = !isBtnDisabled;

  return (
    <button
      onClick={handleOpenGoogleMaps}
      disabled={isBtnDisabled}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-extrabold rounded-xl border transition-all select-none whitespace-nowrap shadow-sm
        ${showActiveState 
          ? 'bg-white border-primary text-primary hover:bg-primary-light hover:shadow-md cursor-pointer' 
          : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed shadow-none'}
      `}
      title={showActiveState ? "Mở vị trí/lộ trình trên Google Maps chỉ đường" : "Chưa có tọa độ bản đồ để mở"}
    >
      <Navigation className={`w-4 h-4 ${showActiveState ? 'animate-pulse' : ''}`} />
      <span>{text !== null ? text : (hasCoordinates ? "Mở Google Maps" : "Chưa có tọa độ")}</span>
    </button>
  );
};

export default OpenMapButton;

