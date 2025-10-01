import backImg from "@/public/img/events/pop.jpg"
import Elvis1 from "@/public/img/history/Elvis1.png"
import Elvis2 from "@/public/img/history/Elvis1.png"
import Jackson1 from "@/public/img/history/Jackson1.png"
import Jackson2 from "@/public/img/history/Jackson2.png"
import Spears1 from "@/public/img/history/Spears1.png"
import Spears2 from "@/public/img/history/Spears2.png"
import Eilish1 from "@/public/img/history/Eilish1.png"
import Eilish2 from "@/public/img/history/Eilish2.png"
import Jackson from "@/public/img/albums/Jackson.jpg"
import Grande from "@/public/img/albums/Grande.jpg"
import Lipa from "@/public/img/albums/Lipa.jpg"
import Madonna from "@/public/img/albums/Madonna.jpg"
import Spears from "@/public/img/albums/Spears.jpg"
import Swift from "@/public/img/albums/Swift.jpg"
import hit1 from "@/public/img/hits/alb1.png"
import hit2 from "@/public/img/hits/alb2.png"
import hit3 from "@/public/img/hits/alb3.png"
import hit4 from "@/public/img/hits/alb4.png"
import hit5 from "@/public/img/hits/alb5.png"
import hit6 from "@/public/img/hits/alb6.png"
import hit7 from "@/public/img/hits/alb7.png"
import hit8 from "@/public/img/hits/alb8.png"
import hit9 from "@/public/img/hits/alb9.png"
import hit10 from "@/public/img/hits/alb10.png"
import micro from "@/public/img/instruments/micro.png"
import drum from "@/public/img/instruments/drum.png"
import record_player from "@/public/img/instruments/record_player.png"
import sax from "@/public/img/instruments/sax.png"
import guitar from "@/public/img/instruments/guitar.png"
import piano from "@/public/img/instruments/piano.png"
import banjo from "@/public/img/instruments/banjo.png"
import dj_console from "@/public/img/instruments/dj_console.png"
import { AllRusEvents, AllRusGenres, GenreButton, GenrePageInfo } from "@/app/type";

export const genres_list = ["pop", "rock", "hiphop", "jazz", "folk", "classical", "blues", "techno"];
export const genres_rus_list: AllRusGenres[] = ["Поп", "Рок", "Хип-хоп", "Джаз", "Фолк", "Классика", "Блюз", "Техно"];
export const events_rus_type: AllRusEvents[] = ["Концерты", "Фестивали", "Премии", "Конкурсы", "Лекции"];

export const genres: GenreButton[] = [
    {
        id: 'pop',
        name: 'Поп',
        img: micro
    }, {
        id: 'rock',
        name: 'Рок',
        img: drum,
    }, {
        id: 'hiphop',
        name: 'Хип-хоп',
        img: record_player,
    }, {
        id: 'jazz',
        name: 'Джаз',
        img: sax,
    }, {
        id: 'blues',
        name: 'Блюз',
        img: guitar,
    }, {
        id: 'classical',
        name: 'Классика',
        img: piano,
    }, {
        id: 'folk',
        name: 'Фолк',
        img: banjo,
    }, {
        id: 'techno',
        name: 'Техно',
        img: dj_console,
    }
]

export const genre_page_info: { [key in 'pop']: GenrePageInfo } = {
    pop: {
        name: 'Поп музыка',
        img: backImg,
        history: [{
            year: 1950,
            header: 'Рождение поп-музыки',
            text: 'Поп-музыка как жанр начала формироваться в 1950-х годах, когда рок-н-ролл и ритм-энд-блюз начали проникать в массовую культуру. Элвис Пресли, с его харизмой и уникальным стилем, стал одной из первых поп-икон',
            img1: Elvis1,
            img2: Elvis2,
        },
        {
            year: 1980,
            header: 'Золотой век попа',
            text: '1980-е годы считаются золотым веком поп-музыки, когда жанр достиг своего пика популярности. Майкл Джексон, прозванный «Королём поп-музыки», выпустил альбом «Thriller», который стал самым продаваемым альбомом всех времён. Его  новаторские видеоклипы и  живые выступления установили для жанра новые стандарты',
            img1: Jackson1,
            img2: Jackson2,
        },
        {
            year: 2000,
            header: 'Эра див',
            text: '2000-е годы были отмечены восходом поп-див и суперзвёзд. Бритни Спирс, с её смелыми выступлениями и запоминающимися хитами, стала символом этого десятилетия. Поп-музыка продолжала эволюционировать, внедряя элементы электронной музыки и хип-хопа',
            img1: Spears1,
            img2: Spears2,
        },
        {
            year: 2020,
            header: 'Влияние медиа',
            text: 'В 2020-е годы социальные медиа и стриминговые сервисы начали играть ключевую роль в продвижении поп-музыки. Билли Айлиш, с её способностью взаимодействовать с фанатами через социальные сети и выпускать успешные альбомы, стала одной из самых влиятельных поп-артисток этого периода',
            img1: Eilish1,
            img2: Eilish2,
        },
        ],
        albums: [{
            cover: Jackson,
            song: "Thriller",
            singer: "Michael Jackson",
        },
        {
            cover: Madonna,
            song: "Like a Virgin",
            singer: "Madonna",
        },
        {
            cover: Spears,
            song: "In the Zone",
            singer: "Britney Spears",
        },
        {
            cover: Swift,
            song: "1989",
            singer: "Taylor Swift",
        },
        {
            cover: Grande,
            song: "Sweetener",
            singer: "Ariana Grande",
        },
        {
            cover: Lipa,
            song: "Future Nostalgia",
            singer: "Dua Lipa",
        },
        ],
        hits: [{
            album: hit1,
            name: 'Lose Control',
            author: 'Teddy Swims',
            time: '3:40',
        },
        {
            album: hit2,
            name: 'Beautiful Things',
            author: 'Benson Boone',
            time: '3:33',
        },
        {
            album: hit3,
            name: 'Greedy',
            author: 'Tate McRae',
            time: '2:56',
        },
        {
            album: hit4,
            name: 'Cruel Summer',
            author: 'Taylor Swift',
            time: '2:40',
        },
        {
            album: hit5,
            name: 'Paint the Town Red',
            author: 'Doja Cat',
            time: '3:51',
        },
        {
            album: hit6,
            name: 'Dance the Night',
            author: 'Dua Lipa',
            time: '3:12',
        },
        {
            album: hit7,
            name: 'Stick Season',
            author: 'Noah Kahan',
            time: '3:40',
        },
        {
            album: hit8,
            name: 'Murder on the Dancefloor',
            author: 'Sophie Ellis-Bextor',
            time: '3:58',
        },
        {
            album: hit9,
            name: "Lovin' on Me",
            author: 'Jack Harlow',
            time: '3:40',
        },
        {
            album: hit10,
            name: 'Vampire',
            author: 'Olivia Rodrigo',
            time: '3:36',
        }]
    }
}