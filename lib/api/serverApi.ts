// import { nextServer } from "./api";

// export const fetchNotes = async (
//   currentPage: number,
//   search: string,
//   tag?: string
// ): Promise<FetchNotesResponse> => {
//   const response = await nextServer.get<FetchNotesResponse>("/notes", {
//     params: {
//       search,
//       tag,
//       page: currentPage,
//       perPage: 12,
//     },
//   });
//   return response.data;
// };
// export const fetchNoteById = async(id:string):Promise<Note>=>{
//   const response = await nextServer.get<Note>(`/notes/${id}`);
//   return response.data;
// }

// export const getMe = async ()=>{}
// export const updateMe = async ()=>{}
// fetchNotes
// fetchNoteById
// getMe
// checkSession