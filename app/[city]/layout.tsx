'use client'

import { notFound, useParams } from "next/navigation"
import { setCookie } from "cookies-next"
import { getRussianCity } from "@/app/data/cities"

export default function LayoutCity({
    children
}: LayoutProps<'/[city]'>) {
    const city = useParams<{ city: string }>().city;
    if (!getRussianCity(city)) {
        notFound()
    }
    setCookie('city', city, {
        path: "/",
        maxAge: 365 * 24 * 60 * 60,
    });

    return children
}