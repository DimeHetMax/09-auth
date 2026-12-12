'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { register } from '@/lib/api/clientApi';
import { useAuthStore } from '@/lib/store/authStore';
import { ApiError } from '@/app/api/api';
import { z } from 'zod';
import { AuthSchema } from '@/userSchema';

import css from './SignUpPage.module.css';

const SignUp = () => {
  const router = useRouter();
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const setUser = useAuthStore(state => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    setError('');
    try {
      const formValues = Object.fromEntries(formData);
      const parsed = AuthSchema.safeParse(formValues);
      if (!parsed.success) {
        const errors = z.flattenError(parsed.error).fieldErrors;
        setErrors(errors);
        return;
      }
      setErrors({});
      const response = await register(parsed.data);
      if (response) {
        setUser(response);
        router.push('/profile');
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      const err = error as ApiError;
      setError(err.response?.data?.error ?? err.message ?? 'Oops... some error');
    }
  };

  return (
    <main className={css.mainContent}>
      <h1 className={css.formTitle}>Sign up</h1>
      <form className={css.form} action={handleSubmit}>
        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" className={css.input} required />
          {errors && errors?.email && <p className={css.error}>{errors?.email[0]}</p>}
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" className={css.input} required />
          {errors && errors?.password && <p className={css.error}>{errors?.password[0]}</p>}
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Register
          </button>
        </div>

        {error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
};

export default SignUp;
