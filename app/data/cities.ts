import { CitiesProps, LatLong } from "@/app/type";

export const defaultCity = "moscow";

export const cities: { [key in string]: CitiesProps } = {
    "moscow": {
        rus: "Москва",
        coords: [55.755825, 37.617298],
    },
    "st-petersburg": {
        rus: "Санкт-Петербург",
        coords: [59.934280, 30.335098],
    },
    "astrahan": {
        rus: "Астрахань",
        coords: [46.347141, 48.026459],
    },
    "belgorod": {
        rus: "Белгород",
        coords: [50.599712, 36.598263],
    },
    "volgograd": {
        rus: "Волгоград",
        coords: [48.708050, 44.513302],
    },
    "voronezh": {
        rus: "Воронеж",
        coords: [51.654664, 39.194059],
    },
    "ekaterinburg": {
        rus: "Екатеринбург",
        coords: [56.839104, 60.60825],
    },
    "kazan": {
        rus: "Казань",
        coords: [55.7823547, 49.1242266],
    },
    "kaliningrad": {
        rus: "Калининград",
        coords: [54.710128, 20.5105838],
    },
    "krasnodar": {
        rus: "Краснодар",
        coords: [45.0351532, 38.9772396],
    },
    "nizhnij-novgorod": {
        rus: "Нижний Новгород",
        coords: [56.3368009, 43.9636748],
    },
    "omsk": {
        rus: "Омск",
        coords: [54.991375, 73.371529],
    },
    "perm": {
        rus: "Пермь",
        coords: [58.0108531, 56.2318528],
    },
    "sochi": {
        rus: "Сочи",
        coords: [43.5854823, 39.723109],
    },
    "saratov": {
        rus: "Саратов",
        coords: [51.530018, 46.034683],
    },
    "tyumen": {
        rus: "Тюмень",
        coords: [57.153534, 65.542274],
    },
    "ufa": {
        rus: "Уфа",
        coords: [54.7261409, 55.947499],
    },
}

export function closest_city(user_coords: LatLong): string {
    let [closest_city, min_dist] = [defaultCity, 500];
    for (const [city, { coords }] of Object.entries(cities)) {
        const d = distance(user_coords, coords);
        if (d < min_dist) {
            min_dist = d;
            closest_city = city;
        }
    }
    return closest_city;
}

const LatLongToRad = Math.PI / 180;
const EarthR = 6371; // earth radius in km
// Distance between 2 points in km
function distance(p1: LatLong, p2: LatLong): number {
    const phi_1 = p1[0] * LatLongToRad;
    const phi_2 = p2[0] * LatLongToRad;
    const delta_phi = (p2[0] - p1[0]) * LatLongToRad;
    const delta_lambda = (p2[1] - p1[1]) * LatLongToRad;

    const a = Math.sin(delta_phi / 2) * Math.sin(delta_phi / 2) +
        Math.cos(phi_1) * Math.cos(phi_2) *
        Math.sin(delta_lambda / 2) * Math.sin(delta_lambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return EarthR * c;
}

export function getRussianCity(city: string) {
    return cities[city.trim().toLowerCase()].rus;
}

function key(city: string) {
    if (city === "moscow") {
        return "АААА";
    } else if (city === "st-petersburg") {
        return "АААБ";
    } else {
        return cities[city].rus;
    }
}

export const sortedCities = Object.keys(cities).sort((a, b) => key(a).localeCompare(key(b)));