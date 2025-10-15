import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";
import { closest_city, defaultCity, getRussianCity } from "@/app/data/cities";
import { notFound } from "next/navigation";

import { getClientIp } from "request-ip";

const URLCity = /\/cities\/([a-zA-Z\-]+)/;
const CookieParams = {
    path: "/",
    maxAge: 365 * 24 * 60 * 60,
};

const HEADERS = [
    "x-client-ip",
    "x-forwarded-for",
    "x-real-ip",
    "x-cluster-client-ip",
    "x-forwarded",
    "forwarded-for",
    "forwarded",
]

export async function middleware(request: NextRequest): Promise<NextResponse> {
    let cityFromCookies = request.cookies.get("city")?.value?.trim()?.toLowerCase();
    const cityFromUrl = request.nextUrl.pathname.match(URLCity)?.[1]?.toLowerCase();
    if (cityFromUrl) {
        if (!getRussianCity(cityFromUrl)) {
            notFound()
        }
        if (cityFromCookies !== cityFromUrl) {
            request.cookies.set("city", cityFromUrl);
            request.cookies.set("cityConfirmed", "0");
            const resp = NextResponse.next();
            resp.cookies.set("city", cityFromUrl, CookieParams)
            resp.cookies.set("cityConfirmed", "0", CookieParams)
            return resp;
        }
        return NextResponse.next();
    }
    if (!cityFromCookies || !getRussianCity(cityFromCookies)) {
        // detect from ip
        try {
            let ipAddress: string | undefined;
            if (process.env.NODE_ENV === "production") {
                ipAddress = getClientIp({
                    headers: Object.fromEntries(HEADERS.map((hdr) => [hdr, request.headers.get(hdr) || undefined]))
                }) ?? undefined;
            } else {
                ipAddress = process.env.DEFAULT_IP;
            }
            if (!ipAddress) {
                console.log("ip detect failed")
                throw new Error()
            }
            const url = `https://free.freeipapi.com/api/json/${ipAddress}`;
            const res = await (await fetch(url)).json();
            const { latitude: lat, longitude: long } = res;
            cityFromCookies = closest_city([lat, long]);
        } catch {
            cityFromCookies = defaultCity
        }
        request.cookies.set("city", cityFromCookies);
        request.cookies.set("cityConfirmed", "0");
        let resp;
        if (request.nextUrl.pathname.match(/^(\/?|\/cities\/?)$/)) {
            resp = NextResponse.redirect(new URL(`/cities/${cityFromCookies}`, request.url))
        } else {
            resp = NextResponse.next();
        }
        resp.cookies.set("city", cityFromCookies, CookieParams)
        resp.cookies.set("cityConfirmed", "0", CookieParams)
        return resp;
    }

    if (request.nextUrl.pathname.match(/^(\/?|\/cities\/?)$/)) {
        return NextResponse.redirect(new URL(`/cities/${cityFromCookies}`, request.url))
    }
    return NextResponse.next();
}

export const config: MiddlewareConfig = {
    matcher: ['/((?!api|_next|images|static).*)', '/']
}