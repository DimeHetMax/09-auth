import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import NotePreviewClient from './NotePreview.client';
// import { getNoteById } from '@/lib/api/api';
import { fetchNoteById } from '@/lib/api/serverApi';

import { Metadata } from 'next';
type Props = {
  params: Promise<{ id: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const note = await fetchNoteById(id)
  return {
    title: `Note: ${note?.title}`,
    description: note?.content.slice(0, 30),
    openGraph:{
      title: `Note: ${note?.title}`,
      description: note?.content.slice(0, 30),
      url:`https://09-authh.vercel.app/notes/${id}`,
        siteName: 'NoteHub',
        images:[
          {
            url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
            width: 1200,
            height: 630,
            alt: `${note.title}`
          }
        ]
    }
  }
}
const NotePreview = async ({ params }: Props) => {
 const queryClient = new QueryClient()

  const { id } = await params;

    await queryClient.prefetchQuery({
      queryKey: ['note', id],
      queryFn: () => fetchNoteById(id),

    });
  return (
   <div>
    <HydrationBoundary state={dehydrate(queryClient)}>
        <NotePreviewClient/>
    </HydrationBoundary>
   </div>
  );
};
export default NotePreview;
