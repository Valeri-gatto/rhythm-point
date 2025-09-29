'use client';

import { useState, useEffect } from 'react';

export function useWindowSize() {
    const [windowSize, setWindowSize] = useState<"Mobile" | "Tablet" | "PC" | undefined>(undefined);

    useEffect(() => {
        function handleResize() {
            if (window.innerWidth <= 425) {
                setWindowSize("Mobile");
            } else if (window.innerWidth <= 1130) {
                setWindowSize("Tablet");
            } else {
                setWindowSize("PC");
            }
        }

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowSize
}