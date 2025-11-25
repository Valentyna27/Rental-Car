'use client';

import css from './Header.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <Link className={css.logo} href="/" aria-label="Home">
        <Image
          src="/images/logo.png"
          alt="RentalCar Logo"
          width={120}
          height={26}
          priority
        />
      </Link>

      <nav className={css.navigation} aria-label="Main Navigation">
        <Link
          className={`${css.navLink} ${pathname === '/' ? css.active : ''}`}
          href="/"
        >
          Home
        </Link>

        <Link
          className={`${css.navLink} ${
            pathname.startsWith('/catalog') ? css.active : ''
          }`}
          href="/catalog"
        >
          Catalog
        </Link>
      </nav>
    </header>
  );
};

export default Header;
