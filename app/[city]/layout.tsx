import { notFound } from "next/navigation"
import { getRussianCity } from "@/app/data/cities"

export default async function LayoutCity({
    children,
    params
}: LayoutProps<'/[city]'>) {
    const city = (await params).city;
    if (!getRussianCity(city)) {
        notFound()
    }

    return (
        { children }
    )
}