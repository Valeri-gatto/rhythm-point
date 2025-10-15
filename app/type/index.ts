import { StaticImageData } from "next/image";
import { JSX, ReactElement, ReactNode } from "react";
import { Value } from "react-phone-number-input";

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
    activePath: string,
    city: string
}

export type NavBarProps = {
    tags: JSX.Element,
    locationBtn: JSX.Element,
    subHeaderMenus: JSX.Element,
    showBurgerMenu: boolean,
    setShowBurgerMenu: (b: boolean) => void,
}

export type ConfirmCityMenuProps = {
    city: string,
    change: () => void,
    confirm: () => void
}

export type SelectCityMenuProps = {
    city: string,
    setSelected: (s: string | null) => void,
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
export type Sectors = "rear_sector" | "lateral_sector" | "central_sector" | "front_sector";

export type Test = {
    question: string,
    answers: {
        genre: PartOfGenres,
        text: string,
    }[],
}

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
    city: string
}

export type CalendarProps = {
    setSelectedDays: (d: [Date, Date]) => void
}

export type PurchaseProviderProps = {
    children: ReactNode,
    eventName: EventInfo,
}

export interface SignUpFormState {
    name: string;
    surname: string;
    phone: Value | undefined;
    email: string;
    tosAgreed: boolean;
}

export interface SignUpFormStateWithValidity extends SignUpFormState {
    validity: {
        name: boolean,
        surname: boolean,
        phone: boolean,
        email: boolean,
    }
}

export type PurchaseInformation = {
    signUpInfo: SignUpFormStateWithValidity,
    step: number,
    canProceed: boolean[],
    seats: string[],
    totalPrice: number,
    emailCode: string,
    eventName: EventInfo,
    card: string,
}

export type Actions = {
    type: "seatClicked",
    seat: string,
    price: number,
} | {
    type: "nextStep" | "prevStep" | "restart",
} | {
    type: "addContactInfo",
    info: SignUpFormState,
} | {
    type: "addEmailCode",
    code: string,
} | {
    type: "addCard",
    card: string,
}

export type Seat = {
    seat_number: number,
    row: number,
    sector: Sectors,
    isOccupied: boolean,
}

export type SeatsInitialData = {
    seats: {
        [key in string]: Seat
    },
    sectors: SectorsData,
}

export type SectorsPrice = {
    price: number,
    color: string,
}

export type SectorsData = {
    [key in Sectors]: SectorsPrice
}

export type SeatProps = {
    sector: SectorsPrice,
    seat: Seat,
    isSelected: boolean,
    onSeatClick: () => void
}

export type LatLong = [number, number];

export type CitiesProps = {
    rus: string,
    coords: LatLong
}

export type EventCardProps = {
    city: string,
    info: EventInfo,
}

export type UIState = "inactive" | "active" | "disabled";
export type DataState = "editing" | "validating" | "invalid" | "valid";
export type EmailCode = string[];
