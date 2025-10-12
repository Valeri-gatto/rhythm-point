'use client'

import { AdvancedMarker, APIProvider, Map, useApiLoadingStatus, APILoadingStatus } from '@vis.gl/react-google-maps'
import { ReactNode, useEffect, useState } from 'react'
import styles from "@/app/cities/[city]/events/aboutEvent.module.css"


function FallbackMap({ lat, lng, loc }: { lat: number, lng: number, loc: string }) {
    const status = useApiLoadingStatus();
    const [mapError, setMapError] = useState(false);
    const position = { lat: lat, lng: lng };
    useEffect(() => {
        if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
            setMapError(true);
        }
        return;
    }, [status]);

    return (
        mapError ?
            <iframe
                style={{ border: 0, width: "100%", height: "100%" }}
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/search?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&zoom=15&q=${loc}&center=${lat},${lng}&language=ru&region=ru`}
                allowFullScreen>
            </iframe>
            :
            <Map defaultCenter={position} defaultZoom={15} colorScheme='DARK' mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID!} style={{ width: "100%", height: "100%" }}>
                <AdvancedMarker position={position} />
            </Map>
    );
}

export function MapProvider({ children, lat, lng, loc }: { children: ReactNode, lat: number, lng: number, loc: string }) {
    return (
        <div className={`${styles["address-container"]} flex-column gap-s`}>
            <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!} onError={(f) => { console.log("fffff", f); }}>
                <FallbackMap lat={lat} lng={lng} loc={loc}></FallbackMap>
            </APIProvider>
            {children}
        </div>)
}