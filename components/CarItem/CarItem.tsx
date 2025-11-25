'use client';
import { Car } from '@/lib/api';
import Image from 'next/image';
import { Icon } from '@/components/UI/Icons';
import { useEffect } from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getLocation } from '@/utils/getLocation';
import css from './CarItem.module.css';

type Props = {
  item: Car;
};

const CarItem = ({ item }: Props) => {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const { city, country } = getLocation(item.address);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes(item.id));
  }, [item.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      const updated = favorites.filter((id: string) => id !== item.id);
      localStorage.setItem('favorites', JSON.stringify(updated));
    } else {
      favorites.push(item.id);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
    setIsFavorite(!isFavorite);
  };

  const handleReadMore = () => {
    router.push(`/catalog/${item.id}`);
  };

  return (
    <div className={css.itemContent}>
      <div className={css.imageWrapper}>
        <Image
          src={item.img}
          alt={`${item.brand} ${item.model}`}
          width={276}
          height={268}
          className={css.image}
        />
        <button
          onClick={toggleFavorite}
          className={`${css.favoriteBtn} ${
            isFavorite ? css.favoriteActive : ''
          }`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Icon name="like" size={16} className={css.icons} />
        </button>
      </div>
      <div className={css.carInfo}>
        <p className={css.carText}>
          {item.brand} <span className={css.modelColor}>{item.model}</span>,{' '}
          {item.year}
        </p>
        <p>${item.rentalPrice}</p>
      </div>

      <div className={css.companyInfo}>
        <p className={css.rentText}>
          <span>{city}</span>
          <span>{country}</span>
          <span className={css.rentalCompanySpan}>{item.rentalCompany}</span>
        </p>
        <p className={css.rentText}>
          <span className={css.carTypeSpan}>{item.type}</span>
          <span>{item.mileage.toLocaleString()} km</span>
        </p>
      </div>
      <button className={css.button} type="button" onClick={handleReadMore}>
        Read more
      </button>
    </div>
  );
};

export default CarItem;
