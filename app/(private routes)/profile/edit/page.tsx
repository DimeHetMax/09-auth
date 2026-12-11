'use client';
import css from './EditProfilePage.module.css';
import { useQuery, keepPreviousData, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMe, updateMe } from '@/lib/api/clientApi';
import Image from 'next/image';
import { useAuthStore } from '@/lib/store/authStore';
import { useRouter } from 'next/navigation';
const EditProfilePage = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore(state => state.setUser);
  const {
    data: user,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['profile'],
    queryFn: () => getMe(),
    placeholderData: keepPreviousData,
  });
  const { mutate } = useMutation({
    mutationFn: updateMe,
    onSuccess: updatedUser => {
      setUser(updatedUser);
      router.push('/profile');
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
  const onCancel = () => {
    router.push('/profile');
  };
  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const username = String(formData.get('username') ?? '').trim();
    if (!username) return;
    mutate({ username });
  };
  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>
        {!isPending && !isError && user && (
          <div>
            <Image
              src={user?.avatar}
              alt={user?.username}
              width={120}
              height={120}
              className={css.avatar}
            />

            <form className={css.profileInfo} onSubmit={onSubmit}>
              <div className={css.usernameWrapper}>
                <label htmlFor="username">Username: {user.username}</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  className={css.input}
                  defaultValue={user.username}
                  required
                />
              </div>

              <p>Email: {user.email}</p>

              <div className={css.actions}>
                <button type="submit" className={css.saveButton}>
                  Save
                </button>
                <button type="button" className={css.cancelButton} onClick={() => onCancel()}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
};

export default EditProfilePage;
