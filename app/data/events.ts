import { EventInfo } from "@/app/type"
import Ev1 from "@/public/img/events/event1.png"
import Ev2 from "@/public/img/events/event2.png"
import Ev3 from "@/public/img/events/event3.2.png"
import Ev4 from "@/public/img/events/event4.png"
import Ev5 from "@/public/img/events/event5.png"
import Ev6 from "@/public/img/events/event6.png"
import Ev7 from "@/public/img/events/event7.png"
import Ev8 from "@/public/img/events/event8.png"
import Ev9 from "@/public/img/events/event9.png"

function getTs(skipDays: number, hour: number, minute = 0) {
    const d = new Date(new Date().getTime() + skipDays * 24 * 60 * 60 * 1000);
    d.setHours(hour, minute, 0, 0);
    return d.getTime() / 1000;
}

export const events: EventInfo[] = [
    {
        id: "melnitsa",
        back_img: Ev1,
        genre_name: "Рок",
        genre: "rock",
        type: "Концерт",
        filter_type: "Концерты",
        age: 16,
        name: "Мельница",
        location: "Зелёный театр ВДНХ",
        coordinates: { lat: 55.83179584564184, lng: 37.61743526826409 },
        price: 2000,
        ts: getTs(5, 20, 30),
    },
    {
        id: "boulevard-depo",
        back_img: Ev2,
        genre_name: "Хип-хоп",
        genre: "hiphop",
        type: "Концерт",
        filter_type: "Концерты",
        age: 18,
        name: "Boulevard Depo",
        location: "Live Arena",
        coordinates: { lat: 55.70382797179468, lng: 37.35180647010796 },
        price: 1100,
        ts: getTs(2, 22, 0),
    },
    {
        id: "polina-gagarina",
        back_img: Ev3,
        genre_name: "Поп",
        genre: "pop",
        type: "Фестиваль",
        filter_type: "Фестивали",
        age: 16,
        name: "Полина Гагарина",
        location: "Crocus City Hall",
        coordinates: { lat: 55.82607268792083, lng: 37.39000627011608 },
        price: 1500,
        ts: getTs(8, 20, 0),
    },
    {
        id: "ivan-bessonov",
        back_img: Ev4,
        genre_name: "Классика",
        genre: "classical",
        type: "Концерт",
        filter_type: "Концерты",
        age: 16,
        name: "Иван Бессонов",
        location: "Джаз-клуб Игоря Бутмана",
        coordinates: { lat: 55.743215480487166, lng: 37.65329812593026 },
        price: 2000,
        ts: getTs(11, 19, 30),
    },
    {
        id: "eva-polna",
        back_img: Ev5,
        genre_name: "Поп",
        genre: "pop",
        type: "Концерт",
        filter_type: "Концерты",
        age: 16,
        name: "Ева Польна",
        location: "VK Stadium",
        coordinates: { lat: 55.807942987985484, lng: 37.51192711244278 },
        price: 1700,
        ts: getTs(15, 18, 45),
    },
    {
        id: "zivert",
        back_img: Ev6,
        genre_name: "Поп",
        genre: "pop",
        type: "Концерт",
        filter_type: "Концерты",
        age: 18,
        name: "Zivert",
        location: "Лужники",
        coordinates: { lat: 55.7154803821232, lng: 37.553133629638666 },
        price: 2200,
        ts: getTs(16, 20, 20),
    },
    {
        id: "mary-gu",
        back_img: Ev7,
        genre_name: "Поп",
        genre: "pop",
        type: "Фестиваль",
        filter_type: "Фестивали",
        age: 16,
        name: "Mary Gu",
        location: "Live Arena",
        coordinates: { lat: 55.70382797179468, lng: 37.35180647010796 },
        price: 1500,
        ts: getTs(18, 18, 0),
    },
    {
        id: "igor-butman",
        back_img: Ev8,
        genre_name: "Джаз",
        genre: "jazz",
        type: "Концерт",
        filter_type: "Концерты",
        age: 16,
        name: "Игорь Бутман",
        location: "Джаз-клуб Игоря Бутмана",
        coordinates: { lat: 55.743215480487166, lng: 37.65329812593026 },
        price: 3600,
        ts: getTs(20, 19, 0),
    },
    {
        id: "dima-bilan",
        back_img: Ev9,
        genre_name: "Поп",
        genre: "pop",
        type: "Фестиваль",
        filter_type: "Фестивали",
        age: 18,
        name: "Дима Билан",
        location: "Crocus City Hall",
        coordinates: { lat: 55.82607268792083, lng: 37.39000627011608 },
        price: 2700,
        ts: getTs(22, 20, 40),
    }
]