import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only run for /admin routes (exclude /setup-admin)
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next();
  }

  // Create Supabase client with request cookies
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Cookies are set on the response below
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If on login page and already authenticated → redirect to dashboard
  if (pathname === '/admin/login' && user) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // If on protected admin route and NOT authenticated → redirect to login
  if (pathname !== '/admin/login' && !user) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  // Create response and forward any auth cookie updates
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Copy updated cookies to response
  const updatedCookies = request.cookies.getAll();
  updatedCookies.forEach((cookie) => {
    response.cookies.set(cookie.name, cookie.value);
  });

  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
