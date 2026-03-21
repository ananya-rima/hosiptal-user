"use client";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import L from "leaflet";

// Leaflet default icon fix
const customIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ChangeMapView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] !== 0) {
      map.flyTo(center, 13, { animate: true });
    }
  }, [center, map]);
  return null;
}

export default function UserMap({ userLoc, centers }: any) {
  // Backend theke centers.data asche, tai seta extract korlam
  const centersList = Array.isArray(centers?.data) ? centers.data : [];

  const mapCenter: [number, number] = userLoc?.lat ? [userLoc.lat, userLoc.lng] : [22.5726, 88.3639];

  return (
    <div style={{ height: "100%", width: "100%", background: "#111" }}>
      <MapContainer 
        center={mapCenter} 
        zoom={13} 
        style={{ height: "100%", width: "100%" }}
      >
        {/* Voyager style tile use korchi, eta dark dashboard-e bhalo lage ar load-o fast hoy */}
        <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
        
        <ChangeMapView center={mapCenter} />
        
        <Marker position={mapCenter} icon={customIcon}>
          <Popup>You are here</Popup>
        </Marker>

        {centersList.map((center: any) => {
          // location.coordinates[lng, lat] format handle kora
          const lat = center.location?.coordinates?.[1] || center.lat;
          const lng = center.location?.coordinates?.[0] || center.lng;

          if (!lat || !lng) return null;

          return (
            <Marker key={center._id} position={[lat, lng]} icon={customIcon}>
              <Popup>
                <div className="text-black">
                  <h4 className="font-bold">{center.name}</h4>
                  <p className="text-xs">{center.address}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}