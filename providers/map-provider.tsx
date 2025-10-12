'use client'

import { Libraries, useJsApiLoader, Marker, GoogleMap, Circle } from '@react-google-maps/api'
import { ReactNode, useMemo } from 'react'
import styles from "@/app/cities/[city]/events/aboutEvent.module.css"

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
        <div className={`${styles["address-container"]} flex-column gap-s`}>
            <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} center={center} zoom={15}>
                <Marker position={{ lat: lat, lng: lng }} />
                <Circle options={{ fillColor: "FFFFFF", strokeWeight: 2 }} />
            </GoogleMap>
            {children}
        </ div>)
}