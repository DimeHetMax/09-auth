import Link from 'next/link';
import css from './ProfilePage.module.css';
import { getServerMe } from '@/lib/api/serverApi';
import Image from 'next/image';
import { Metadata } from 'next';

// export const metadata: Metadata = {
//   title: 'User Profile',
//   description: 'User Profile',
// };

export async function generateMetadata(): Promise<Metadata> {
  const user = await getServerMe();
  return {
    title: `Profile: ${user.username}`,
    description: "User profile",
    openGraph: {
      title: `Profile: ${user.username}`,
      description: "User profile",
      url: `https://09-authh.vercel.app/profile`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: `${user.avatar}`,
        },
      ],
    },
  };
}

const Profile = async() => {
    const user = await getServerMe();
  if (!user) {
    return <p>Профиль недоступен или ещё загружается.</p>;
  }
  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <div className={css.header}>
          <h1 className={css.formTitle}>Profile Page</h1>
          <Link href="/profile/edit" className={css.editProfileButton}>
            Edit Profile
          </Link>
        </div>
        <div className={css.avatarWrapper}>
          <Image
            src={user?.avatar}
            alt={user?.username}
            width={120}
            height={120}
            className={css.avatar}
          />
        </div>
        <div className={css.profileInfo}>
          <p>Username: {user?.username}</p>
          <p>Email:{user?.email}</p>
        </div>
      </div>
    </main>
  );
};
export default Profile;
