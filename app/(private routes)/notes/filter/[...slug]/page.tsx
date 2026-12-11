// import { fetchNotes } from '@/lib/api/clientApi';
import { fetchNotes } from '@/lib/api/serverApi';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import NoteSlugClient from './Notes.client';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? 'All' : slug[0];
  return {
    title: `${tag} Note`,
    description: `${tag} Note`,
    openGraph: {
      title:`${tag} Note`,
      description: `${tag} Note`,
      url: `https://09-authh.vercel.app/notes/filter/${tag}`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: `${tag} Note`,
        },
      ],
      type: 'article',
    },
  };
}

const NotesPage = async ({ params }: Props) => {
  const queryClient = new QueryClient();

  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () => fetchNotes(1, '', tag),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteSlugClient category={tag} />
    </HydrationBoundary>
  );
};

export default NotesPage;
