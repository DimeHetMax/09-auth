import { NextRequest, NextResponse } from 'next/server';
import { api, ApiError } from '../../api';
import { parseSetCookie } from 'cookie';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const response = await api.post('/auth/register', body);
    console.log(response);
    const cookieStore = await cookies();
    const setCookie = response.headers['set-cookie'];

    if (setCookie) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];
      for(const cookieString of cookieArray){
        const parsed = parseSetCookie(cookieString)
        if(parsed.value){
            cookieStore.set(parsed.name, parsed.value, parsed)
        }
      }
      return NextResponse.json(response.data);
    }
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  } catch (error) {
    return NextResponse.json(
      {
        error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
      },
      { status: (error as ApiError).status }
    );
  }
}
