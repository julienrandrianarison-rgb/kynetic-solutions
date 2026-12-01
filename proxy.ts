import { NextResponse, type NextRequest } from 'next/server'

/**
 * Force le HTTPS en production : toute requête arrivée en http:// est redirigée (301) vers https://.
 * Fonctionne derrière un proxy ou un load balancer grâce à l'en-tête x-forwarded-proto.
 * Aucune redirection en développement ni sur localhost.
 */
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== 'production') return NextResponse.next()

  const host = request.headers.get('host') ?? request.nextUrl.host
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)
  const proto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()

  if (!isLocal && proto === 'http') {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    url.host = host
    url.port = ''
    return NextResponse.redirect(url, 301)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png).*)'],
}
