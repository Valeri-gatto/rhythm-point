import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";
import { closest_city, defaultCity, getRussianCity } from "./app/data/cities";
import { notFound } from "next/navigation";

const URLCity = /\/cities\/([a-zA-Z\-]+)/;
const CookieParams = {
    path: "/",
    maxAge: 365 * 24 * 60 * 60,
};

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
            const ipAddress = request.headers.get("x-forwarded-for")?.split(",", 1)[0].match(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)?.[0] || "5.178.190.26";
            const url = `https://free.freeipapi.com/api/json/${ipAddress}`; // to get specific ip's info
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
    // matcher: ["/", "/cities/:path*", "/genres/:path*"]
    matcher: ['/((?!api|_next|images|static).*)', '/']
}