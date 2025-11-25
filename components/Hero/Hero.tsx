'use client';
import { useRouter } from 'next/navigation';
import css from './Hero.module.css';

const Hero = () => {
  const router = useRouter();
  return (
    <section className={css.hero}>
      <div className={css.content}>
        <h1 className={css.title}>Find your perfect rental car</h1>
        <p className={css.text}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <button className={css.button} onClick={() => router.push('/catalog')}>
          View Catalog
        </button>
      </div>
    </section>
  );
};

export default Hero;
