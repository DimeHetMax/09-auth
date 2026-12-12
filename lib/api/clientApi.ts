import { nextServer } from './api';
import type { Note, CreateNewNote } from '@/types/note';
import type { User } from '@/types/user';
import type { RegisterInput } from '@/userSchema';
interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export const fetchNotes = async (
  currentPage: number,
  search: string,
  tag?: string
): Promise<FetchNotesResponse> => {
  const response = await nextServer.get<FetchNotesResponse>('/notes', {
    params: {
      search,
      tag,
      page: currentPage,
      perPage: 12,
    },
  });
  return response.data;
};
export const fetchNoteById = async (id: string): Promise<Note> => {
  const response = await nextServer.get<Note>(`/notes/${id}`);
  return response.data;
};
export const createNote = async (body: CreateNewNote): Promise<Note> => {
  const response = await nextServer.post<Note>('/notes', body);
  return response.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const response = await nextServer.delete<Note>(`/notes/${id}`);
  return response.data;
};

export type RegisterRequest = RegisterInput;
export const register = async (data: RegisterRequest) => {
  const res = await nextServer.post<User>('/auth/register', data);
  return res.data;
};
export type LoginRequest = {
  email: string;
  password: string;
};
export const login = async (data: LoginRequest) => {
  const res = await nextServer.post<User>('/auth/login', data);
  return res.data;
};
export const logout = async (): Promise<void> => {
    await nextServer.post('/auth/logout')
};

export type CheckSessionRequest = {
  success: boolean;
};
export const checkSession = async () => {
  const res = await nextServer.get<CheckSessionRequest>('/auth/session');
  return res.data.success;
};
export const getMe = async () => {
  const { data } = await nextServer.get<User>('/users/me');
  return data;
};
export const updateMe = async (body: Partial<User>):Promise<User> => {
   const { data } = await nextServer.patch<User>('/users/me', body);
  return data;
};
