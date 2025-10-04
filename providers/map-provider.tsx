'use client';

import { Libraries, useJsApiLoader, Marker, GoogleMap, Circle } from '@react-google-maps/api';
import { ReactNode, useMemo } from 'react';

export function MapProvider({ children, lat, lng }: { children: ReactNode, lat: number, lng: number }) {
    const { isLoaded: scriptLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
        libraries: ['places'] as Libraries,
        id: "1e699465836b7895",
    });

    const center = useMemo(() => ({ lat: lat, lng: lng }), [lat, lng])

    if (loadError) return <p>Encountered error while loading google maps</p>

    if (!scriptLoaded) return <p>Map Script is loading ...</p>

    return (
        <div style={{ height: "50vh", width: "100%", borderRadius: "30px", overflow: "hidden" }} >
            <GoogleMap center={center} zoom={14}>
                <Marker draggable animation={google.maps.Animation.DROP} position={{ lat: lat, lng: lng }} />
                <Circle options={{ fillColor: "FFFFFF", strokeWeight: 2 }} />
            </GoogleMap>
            {children}
        </ div>)
}