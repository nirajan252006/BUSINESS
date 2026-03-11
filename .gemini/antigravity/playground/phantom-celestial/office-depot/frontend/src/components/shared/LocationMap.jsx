import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon missing in react-leaflet when bundled
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Padmanabhanagar, Bangalore coordinates
const center = [12.9150, 77.5501];
const RADIUS_METERS = 3000; // 3km radius for illustration

const LocationMap = ({ isSellerView = false }) => {
  return (
    <div style={{ height: isSellerView ? '300px' : '200px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.1)' }}>
      <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%', zIndex: 1 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {isSellerView ? (
           <Marker position={center}>
             <Popup>
               <strong>Your Store Location</strong><br />
               #372, Padmanabhanagar, Bangalore<br />
               <em>(Drag to reposition if needed)</em>
             </Popup>
           </Marker>
        ) : (
          <>
             <Marker position={center}>
               <Popup>
                 <strong>Tech Haven (S001)</strong><br />
                 Address: #372, Padmanabhanagar<br />
                 Phone: 8088979706
               </Popup>
             </Marker>
             {/* Show a radius circle for buyer searches out of interest */}
             <Circle center={center} pathOptions={{ fillColor: '#64ffda', color: '#0a192f' }} radius={RADIUS_METERS} />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default LocationMap;
