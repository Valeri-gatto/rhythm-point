
// const LS_CITY_KEY = "city";
// let listeners: (() => void)[] = [];
// const data = {
//     cityIdx: 0,
//     confirmed: false,
//     needsConfirmation: false,
//     city: cities[0],
// }

// let snapshot = { ...data };
// export const CityStore = {
//     subscribe(listener: () => void) {
//         listeners.push(listener)
//         return () => {
//             listeners = listeners.filter((v) => v == listener)
//         }
//     },
//     getSnapshot() {
//         return snapshot
//     }
// }

// function notify() {
//     snapshot = { ...data };
//     for (const listener of listeners) {
//         listener()
//     }
//     if (data.confirmed) {
//         localStorage.setItem(LS_CITY_KEY, data.city);
//     }
// }


// function normalizeStr(str: string): string {
//     return str.replace(/[^а-яА-Я]/g, "").toLowerCase()
// }

// interface Location {
//     country: string,
//     city: string,
// }

// function wait(ms: number): Promise<void> {
//     return new Promise<void>((resolve) => {
//         setTimeout(resolve, ms);
//     })
// }

// async function requestLocation(): Promise<Location> {
//     await wait(500);
//     return {
//         city: "казань",
//         country: "россия"
//     }
// }

// export function setCurrentCity(city: string, confirm: boolean = false) {
//     city = normalizeStr(city);
//     if (confirm) {
//         if (data.confirmed) {
//             return
//         }
//         const idx = cities.findIndex((val) => {
//             return normalizeStr(val) === city;
//         });
//         if (idx !== -1) {
//             data.cityIdx = idx;
//             data.city = cities[idx];
//         }
//         data.needsConfirmation = true;
//     } else {
//         const idx = cities.findIndex((val) => {
//             return normalizeStr(val) === city;
//         });
//         if (idx !== -1) {
//             data.cityIdx = idx;
//             data.city = cities[idx];
//             data.confirmed = true;
//         } else {
//             data.needsConfirmation = true;
//         }
//     }
//     notify();
// }

// export function confirmationNotNeeded() {
//     data.needsConfirmation = false;
//     notify();
// }
// export function setCurrentCityIdx(idx: number) {
//     if (idx >= 0 && idx < cities.length) {
//         data.cityIdx = idx;
//         data.city = cities[idx];
//     }
//     data.confirmed = true;
//     data.needsConfirmation = false;
//     notify();
// }

// const city = localStorage.getItem(LS_CITY_KEY);
// if (city) {
//     setCurrentCity(city);
// } else {
//     requestLocation().then((loc) => {
//         setCurrentCity(loc.city, true);
//     })
// }