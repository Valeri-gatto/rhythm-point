import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getRussianCity } from './data/cities'
import { NextRequest } from 'next/server'
import requestIp from 'request-ip'

export async function GET(request: NextRequest) {
    /*
    Если в куки есть выбранный город - идем туды
    Если нет - определяем по ip, идем туды, предлагаем проверить
    */
    const cookieStore = await cookies();
    const cityFromCookies = cookieStore.get('city')?.value;
    if (cityFromCookies && getRussianCity(cityFromCookies)) {
        redirect(`/${cityFromCookies}`)
    }

    const ipAddress = request.headers.get("x-forwarded-for")?.split(",", 1)[0].match(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)?.[0] || "178.19.241.1";
    // if (!ipAddress) {
    //     redirect(`/${cityFromCookies}`)
    // }
    const url = `https://free.freeipapi.com/api/json/${ipAddress}`; // to get specific ip's info

    const res = await (await fetch(url)).json();
    return Response.json(res)

}

