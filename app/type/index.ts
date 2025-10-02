import { StaticImageData } from "next/image"
import { JSX, ReactElement } from "react"

export type EventInfo = {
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
    btnRef: React.RefObject<HTMLButtonElement | null>
}

export type ButtonProps = {
    text: string,
    active: boolean,
    disabled?: boolean,
    onClick: () => void
}

export type FooterStructure = {
    name: string,
    value: ReactElement,
}

export type AllGenres = "pop" | "rock" | "hiphop" | "jazz" | "folk" | "classical" | "blues" | "techno";
export type AllRusGenres = "Поп" | "Рок" | "Хип-хоп" | "Джаз" | "Фолк" | "Классика" | "Блюз" | "Техно";
export type AllRusEvents = "Концерты" | "Фестивали" | "Премии" | "Конкурсы" | "Лекции";
export type PartOfGenres = "pop" | "rock" | "hiphop" | "jazz" | "folk" | "classical";

export type Test = {
    question: string,
    answers: {
        genre: PartOfGenres,
        text: string,
    }[],
};
export type TestResult = {
    genre: string,
    description: string,
}

export type History = {
    year: number,
    header: string,
    text: string,
    img1: StaticImageData,
    img2: StaticImageData,
}

export type GenreHistoryProps = {
    history: History[]
}

export type Popular = {
    cover: StaticImageData,
    song: string,
    singer: string,
}

export type GenreAlbumsProps = {
    albums: Popular[]
}

export type Playlist = {
    album: StaticImageData,
    name: string,
    author: string,
    time: string,
}

export type GenreHitsProps = {
    playlist: Playlist[]
}

export type GenrePageInfo = {
    name: string,
    img: StaticImageData,
    history: History[],
    albums: Popular[],
    hits: Playlist[],
}

export type GenreButton = {
    id: AllGenres,
    name: string,
    img: StaticImageData,
}

export type EventsCarouselProps = {
    genre?: AllGenres,
}

export type CalendarProps = {
    setSelectedDays: (d: [Date, Date]) => void
}