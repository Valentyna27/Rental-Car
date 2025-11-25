'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import css from './not-found.module.css';

const NotFound = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push('/'), 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className={css.wrapper}>
      <h1 className={css.titleOne}>404</h1>
      <h2 className={css.titleTwo}>Oops! Page not found</h2>
      <p className={css.text}>
        You will be redirected to the homepage in <span>3</span> seconds...
      </p>
    </div>
  );
};

export default NotFound;
