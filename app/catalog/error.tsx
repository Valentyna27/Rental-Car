'use client';
import Link from 'next/link';
import css from './error.module.css';

const Error = () => {
  return (
    <div className={css.wrapper}>
      <h1 className={css.title}>Oops!</h1>
      <p className={css.text}>Something went wrong!</p>
      <Link href="/" className={css.homePageLink}>
        Go home
      </Link>
    </div>
  );
};

export default Error;
