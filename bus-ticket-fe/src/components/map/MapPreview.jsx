import React, { useEffect, useState } from 'react';
import { MapPinOff } from 'lucide-react';

// Hydration and SSR safety check
const isClient = typeof window !== 'undefined';

let MapContainer, TileLayer, Marker, Popup, Polyline, useMap, L;

if (isClient) {
  // Lazy import Leaflet on the client side only to prevent SSR/Vite build errors
  const leaflet = await import('leaflet');
  L = leaflet.default || leaflet;
  
  const reactLeaflet = await import('react-leaflet');
  MapContainer = reactLeaflet.MapContainer;
  TileLayer = reactLeaflet.TileLayer;
  Marker = reactLeaflet.Marker;
  Popup = reactLeaflet.Popup;
  Polyline = reactLeaflet.Polyline;
  useMap = reactLeaflet.useMap;
}

// React Leaflet custom view modifier component for centering and fitBounds
const ChangeView = ({ markers }) => {
  if (!isClient || !useMap) return null;
  
  const map = useMap();

  useEffect(() => {
    if (markers && markers.length > 0) {
      const validMarkers = markers.filter(m => m.latitude !== null && m.longitude !== null);
      if (validMarkers.length > 0) {
        const bounds = validMarkers.map(m => [Number(m.latitude), Number(m.longitude)]);
        if (validMarkers.length === 1) {
          map.setView(bounds[0], 15);
        } else {
          map.fitBounds(bounds, { padding: [40, 40] });
        }
      }
    }
  }, [markers, map]);

  return null;
};

// Generates customized, bundle-safe SVG markers matching Quyền Chuyên branding palette
const getMarkerIcon = (type) => {
  if (!isClient || !L) return null;

  let color = '#00468B'; // Primary Blue
  if (type === 'arrival') color = '#FF6B00'; // Gold/Orange
  if (type === 'pickup' || type === 'point') color = '#10B981'; // Emerald Green
  if (type === 'dropoff') color = '#06B6D4'; // Cyan

  const markerHtml = `
    <svg width="28" height="38" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.3));">
      <path d="M12 0C5.37 0 0 5.37 0 12C0 21 12 36 12 36C12 36 24 21 24 12C24 5.37 18.63 0 12 0ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="${color}"/>
    </svg>
  `;

  return L.divIcon({
    html: markerHtml,
    className: 'custom-leaflet-marker-wrapper',
    iconSize: [28, 38],
    iconAnchor: [14, 38],
    popupAnchor: [0, -38]
  });
};

const MapPreview = ({ 
  latitude = null, 
  longitude = null, 
  title = '', 
  address = '', 
  height = '280px', 
  zoom = 15,
  markers = null,
  showPolyline = false
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isClient || !mounted || !MapContainer) {
    return (
      <div 
        style={{ height }} 
        className="w-full bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center animate-pulse"
      >
        <p className="text-xs text-gray-400 font-bold select-none">Đang khởi tạo bản đồ...</p>
      </div>
    );
  }

  // Build uniform list of markers to display
  const activeMarkers = markers 
    ? markers.filter(m => m.latitude !== null && m.longitude !== null && !isNaN(Number(m.latitude)) && !isNaN(Number(m.longitude)))
    : (latitude !== null && longitude !== null && !isNaN(Number(latitude)) && !isNaN(Number(longitude))
        ? [{ latitude, longitude, title, address, type: 'default' }]
        : []);

  // Safe fallback if coordinates are invalid or absent
  if (activeMarkers.length === 0) {
    return (
      <div 
        style={{ height }} 
        className="w-full bg-gray-50 border border-gray-200 rounded-xl flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-300 mb-2.5">
          <MapPinOff className="w-5 h-5" />
        </div>
        <p className="text-sm font-bold text-gray-700">Chưa có tọa độ bản đồ</p>
        <p className="text-[11px] text-gray-400 mt-1 max-w-[200px] leading-relaxed">
          Vui lòng nhập vĩ độ và kinh độ hợp lệ để kích hoạt bản đồ hiển thị.
        </p>
      </div>
    );
  }

  // Establish default center point using first coordinate
  const firstMarker = activeMarkers[0];
  const centerPosition = [Number(firstMarker.latitude), Number(firstMarker.longitude)];

  return (
    <div 
      style={{ height }} 
      className="w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm relative group z-10"
    >
      <MapContainer 
        center={centerPosition} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {activeMarkers.map((markerItem, idx) => {
          const pos = [Number(markerItem.latitude), Number(markerItem.longitude)];
          const icon = getMarkerIcon(markerItem.type);

          return (
            <Marker key={idx} position={pos} icon={icon}>
              {(markerItem.title || markerItem.address) && (
                <Popup>
                  <div className="p-1 select-none leading-normal">
                    {markerItem.title && <h4 className="font-extrabold text-gray-900 text-xs mb-0.5">{markerItem.title}</h4>}
                    {markerItem.address && <p className="text-[10px] text-gray-500 font-semibold">{markerItem.address}</p>}
                  </div>
                </Popup>
              )}
            </Marker>
          );
        })}

        {showPolyline && activeMarkers.length > 1 && Polyline && (
          <Polyline 
            positions={activeMarkers.map(m => [Number(m.latitude), Number(m.longitude)])}
            pathOptions={{ color: '#00468B', weight: 4, opacity: 0.8, dashArray: '10, 6' }}
          />
        )}

        <ChangeView markers={activeMarkers} />
      </MapContainer>
    </div>
  );
};

export default MapPreview;
