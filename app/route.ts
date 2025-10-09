import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { closest_city, defaultCity, getRussianCity } from './data/cities'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    const cityFromCookies = cookieStore.get('city')?.value;
    if (cityFromCookies && getRussianCity(cityFromCookies)) {
        redirect(`/${cityFromCookies}`)
    }
    let closestCity;
    try {
        const ipAddress = request.headers.get("x-forwarded-for")?.split(",", 1)[0].match(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)?.[0] || "5.178.190.26";
        const url = `https://free.freeipapi.com/api/json/${ipAddress}`; // to get specific ip's info
        const res = await (await fetch(url)).json();
        const { latitude: lat, longitude: long } = res;
        closestCity = closest_city([lat, long]);
    } catch {
        closestCity = defaultCity
    }
    redirect(`/${closestCity}`)
}