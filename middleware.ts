import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const BASIC_AUTH_USER = '1201'
const BASIC_AUTH_PASS = '2312'

export function middleware(req: NextRequest) {
  const authHeader = req.headers.get('authorization')

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ')
    if (scheme === 'Basic') {
      const decoded = atob(encoded)
      const [user, pass] = decoded.split(':')

      if (user === BASIC_AUTH_USER && pass === BASIC_AUTH_PASS) {
        return NextResponse.next()
      }
    }
  }

  const response = new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' },
  })

  return response
}

export const config = {
  matcher: ['/', '/(.*)'], // protege todas las rutas
}

