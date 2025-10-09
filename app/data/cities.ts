export const cities: { [key in string]: string } = {
    "moscow": "Москва",
    "st-petersburg": "Санкт-Петербург",
    "astrahan": "Астрахань",
    "belgorod": "Белгород",
    "volgograd": "Волгоград",
    "voronezh": "Воронеж",
    "ekaterinburg": "Екатеринбург",
    "kazan": "Казань",
    "kaliningrad": "Калининград",
    "krasnodar": "Краснодар",
    "nizhnij-novgorod": "Нижний Новгород",
    "omsk": "Омск",
    "perm": "Пермь",
    "sochi": "Сочи",
    "saratov": "Саратов",
    "tyumen": "Тюмень",
    "ufa": "Уфа",
}

export function getRussianCity(city: string) {
    return cities[city.trim().toLowerCase()];
}