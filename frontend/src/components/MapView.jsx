import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Create magnitude-based marker icon colors
const getColor = mag => {
  if (mag >= 5) return 'red';
  if (mag >= 3) return 'orange';
  if (mag >= 1) return 'yellowgreen';
  return 'green';
};

const createIcon = mag => L.divIcon({
  html: `<div style="
    background-color: ${getColor(mag)};
    width: 24px; height: 24px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: white; font-weight: bold;
    border: 2px solid darkgray;
  ">${mag.toFixed(1)}</div>`,
  className: '', // clear default styles
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function MapView({ earthquakes }) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="h-[90vh] w-full"
      style={{ minHeight: '500px' }}
      scrollWheelZoom={true}
      doubleClickZoom
      fadeAnimation
      zoomAnimation
      
    >
      <TileLayer
        attribution="&copy; USGS & OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {earthquakes
        .filter(
          eq =>
            Array.isArray(eq.coordinates) &&
            eq.coordinates.length >= 2 &&
            typeof eq.coordinates[0] === 'number' &&
            typeof eq.coordinates[1] === 'number'
        )
        .map(eq => (
          <Marker
            key={eq.usgsId}
            position={[eq.coordinates[1], eq.coordinates[0]]}
            icon={createIcon(eq.mag)}
          >
            <Popup>
              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{eq.place}</h3>
                <span>
                  Magnitude:
                  <strong className="ml-1">{eq.mag.toFixed(1)}</strong>
                </span>
                <span>Time: {new Date(eq.time).toLocaleString()}</span>
                <a
                  href={`https://earthquake.usgs.gov/earthquakes/eventpage/${eq.usgsId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  More info
                </a>
              </div>
            </Popup>
            <Tooltip direction="top" offset={[0, -12]} opacity={0.9}>
              {eq.mag.toFixed(1)}
            </Tooltip>
          </Marker>
        ))}
    </MapContainer>
  );
}
