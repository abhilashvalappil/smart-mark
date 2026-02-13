import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value;
                },
                set(name: string, value: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value,
                        ...options,
                    });
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    });
                    response.cookies.set({
                        name,
                        value,
                        ...options,
                    });
                },
                remove(name: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value: "",
                        ...options,
                    });
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    });
                    response.cookies.set({
                        name,
                        value: "",
                        ...options,
                    });
                },
            },
        }
    );

    const {
        data: { user },
    } = await supabase.auth.getUser();

    const publicRoutes = ["/login", "/signup"];
    const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname);
    const isDashboardRoute = request.nextUrl.pathname.startsWith("/dashboard");

    // If there's no user and the user is trying to access a protected route
    if (!user && isDashboardRoute) {
        const redirectUrl = new URL("/login", request.url);
        // Important: preserve the original URL to redirect back after login
        redirectUrl.searchParams.set("next", request.nextUrl.pathname);
        return NextResponse.redirect(redirectUrl);
    }

    // If there's a user and they're trying to access public auth pages (login/signup)
    if (user && isPublicRoute) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Add cache-control headers to prevent back-button issues with auth state
    response.headers.set("Cache-Control", "no-store, max-age=0, must-revalidate");

    return response;
}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
