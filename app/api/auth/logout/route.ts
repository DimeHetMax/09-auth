import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { api } from '../../api';
import { isAxiosError } from 'axios';

export async function POST() {
  const cookieStore = await cookies();
  try {
    await api.post('/auth/logout', null, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });
  } catch (error) {
    const status = isAxiosError(error) ? (error.response?.status ?? 500) : 500;
    return NextResponse.json({ error: 'Failed to log out' }, { status });
  }
  cookieStore.delete('accessToken');
  cookieStore.delete('refreshToken');
  return NextResponse.json({ message: 'Logged out successfully' });
}
