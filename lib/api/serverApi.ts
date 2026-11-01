import { cookies } from 'next/headers';
import { nextServer } from './api';
import { User } from '@/types/user';
// fetchNotes
// fetchNoteById
// getMe
// checkSession

export const fetchNotes = async (currentPage: number, search: string, tag?: string) => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get('/notes', {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
    params: {
      search,
      tag,
      page: currentPage,
      perPage: 12,
    },
  });
  return data;
};
export const fetchNoteById = async (id: string) => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get(`/notes/${id}`, {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
export const checkServerSession = async () => {
  // Дістаємо поточні cookie
  const cookieStore = await cookies();
  const res = await nextServer.get('/auth/session', {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  // Повертаємо повний респонс, щоб proxy мав доступ до нових cookie
  return res;
};

export const getServerMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get('/users/me', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
