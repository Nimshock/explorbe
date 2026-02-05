    import { useEffect, useRef } from 'react';
    import L from 'leaflet';
    import 'leaflet/dist/leaflet.css';

    import icon from 'leaflet/dist/images/marker-icon.png';
    import iconShadow from 'leaflet/dist/images/marker-shadow.png';

    const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    });

    L.Marker.prototype.options.icon = DefaultIcon;

    interface InteractiveMapProps {
    lat: number;
    lon: number;
    zoom?: number;
    markerTitle?: string;
    className?: string;
    }

    export const InteractiveMap = ({
    lat,
    lon,
    zoom = 13,
    markerTitle = 'Ubicación',
    className = 'h-96 w-full rounded-lg',
    }: InteractiveMapProps) => {
    const mapRef = useRef<L.Map | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;


        if (mapRef.current) return;


        mapRef.current = L.map(containerRef.current).setView([lat, lon], zoom);


        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        }).addTo(mapRef.current);


        const marker = L.marker([lat, lon]).addTo(mapRef.current);
        marker.bindPopup(`<b>${markerTitle}</b>`).openPopup();


        return () => {
        if (mapRef.current) {
            mapRef.current.remove();
            mapRef.current = null;
        }
        };
    }, [lat, lon, zoom, markerTitle]);

    return (
        <div 
        ref={containerRef} 
        className={className}
        style={{ zIndex: 0 }} 
        />
    );
    };