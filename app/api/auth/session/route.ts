import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { api } from '../../api';
import { parseSetCookie } from 'cookie';

export async function GET() {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;
  if (accessToken) {
    return NextResponse.json({ success: true });
  }
  if (refreshToken) {
    const response = await api.get('/users/session', {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });
    const setCookie = response.headers['set-cookie'];
    if (setCookie) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];
      for (const cookieString of cookieArray) {
        const parsed = parseSetCookie(cookieString);
        if (parsed.value) {
          cookieStore.set(parsed.name, parsed.value, parsed);
        }
      }
      return NextResponse.json({ success: true });
    }
  }
  return NextResponse.json({ success: false });
}
