import { StaticImageData } from "next/image"
import { JSX } from "react"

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

export type TagsProps = {
    activePath: string
}

export type NavBarProps = {
    tags: JSX.Element,
    locationBtn: JSX.Element,
    subHeaderMenus: JSX.Element
}

export type ConfirmCityMenuProps = {
    city: string,
    change: () => void,
    confirm: () => void
}

export type SelectCityMenuProps = {
    city: string,
    setSelected: (n: number | null) => void,
    btnRef: React.RefObject<HTMLButtonElement>
}

export type ButtonProps = {
    text: string,
    active: boolean,
    disabled?: boolean,
    onClick: () => void
}