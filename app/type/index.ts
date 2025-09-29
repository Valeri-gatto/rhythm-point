import { StaticImageData } from "next/image"

export type Info = {
    id: string,
    back_img: StaticImageData,
    genre_name: string,
    genre: AllGenres,
    type: string,
    filter_type: string,
    age: number,
    name: string,
    location: string,
    coordinates: { lat: number, lng: number },
    price: number,
    ts: number
}