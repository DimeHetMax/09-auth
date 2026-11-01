import { NextResponse, NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { api, ApiError } from '../../api';

export async function GET() {
  const cookieStore = await cookies();
  try {
    const response = await api.get('/users/me', {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      {
        error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
      },
      { status: (error as ApiError).status }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const cookieStore = await cookies();
  const body = await req.json();
  try {
    const response = await api.patch('/users/me', {
      headers: {
        Cookie: cookieStore.toString(),
      },
      body,
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      {
        error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
      },
      { status: (error as ApiError).status }
    );
  }
}
