'use client';

import CarList from '@/components/CarList/CarList';
import { Icon } from '@/components/UI/Icons';
import { useState, useEffect, useRef } from 'react';
import { getCars } from '@/lib/api';
import css from './page.module.css';

const LIMIT = 12;

// Ключі для localStorage
const STORAGE_KEY = 'car-filters-v1';

const Cars = () => {
  const [allCars, setAllCars] = useState<any[]>([]);
  const [displayedCars, setDisplayedCars] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  // Завантажуємо збережені фільтри з localStorage
  const loadSavedFilters = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { brand, price, from, to } = JSON.parse(saved);
        return {
          brand: brand || '',
          price: price || '',
          from: from || '',
          to: to || '',
        };
      }
    } catch (e) {
      console.error('Failed to load filters from storage');
    }
    return { brand: '', price: '', from: '', to: '' };
  };

  const [brand, setBrand] = useState(loadSavedFilters().brand);
  const [price, setPrice] = useState(loadSavedFilters().price);
  const [mileageFrom, setMileageFrom] = useState(loadSavedFilters().from);
  const [mileageTo, setMileageTo] = useState(loadSavedFilters().to);

  // Рефы для читання актуальних значень
  const brandRef = useRef<HTMLSelectElement>(null);
  const priceRef = useRef<HTMLSelectElement>(null);
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);

  // Зберігаємо фільтри в localStorage при зміні
  useEffect(() => {
    const filters = { brand, price, from: mileageFrom, to: mileageTo };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [brand, price, mileageFrom, mileageTo]);

  const loadCars = async (pageNumber: number) => {
    if (loading || !hasMore) return;

    try {
      setLoading(true);
      const data = await getCars(pageNumber);

      if (!data.cars || data.cars.length === 0) {
        setHasMore(false);
        return;
      }

      if (data.cars.length < LIMIT) {
        setHasMore(false);
      }

      const newCars = data.cars.filter(
        (car: any) => !allCars.some(existing => existing.id === car.id)
      );

      setAllCars(prev => [...prev, ...newCars]);

      // Якщо немає активних фільтрів — додаємо до відображення
      if (!brand && !price && !mileageFrom && !mileageTo) {
        setDisplayedCars(prev => [...prev, ...newCars]);
      }
    } catch (error) {
      console.error('Error loading cars:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars(page);
  }, [page]);

  // При першому завантаженні — застосовуємо збережені фільтри
  useEffect(() => {
    if (allCars.length > 0 && (brand || price || mileageFrom || mileageTo)) {
      const filtered = allCars.filter(car => {
        if (brand && car.make !== brand && car.brand !== brand) return false;
        if (price) {
          const carPrice = parseInt(
            (car.rentalPrice || '').replace(/\D/g, ''),
            10
          );
          const filterPrice = parseInt(price.replace(/\D/g, ''), 10);
          if (carPrice !== filterPrice) return false;
        }
        if (mileageFrom && car.mileage < Number(mileageFrom)) return false;
        if (mileageTo && car.mileage > Number(mileageTo)) return false;
        return true;
      });
      setDisplayedCars(filtered);
    }
  }, [allCars.length]); // Тільки один раз після завантаження першої порції

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const currentBrand = brandRef.current?.value || '';
    const currentPrice = priceRef.current?.value || '';
    const currentFrom = fromRef.current?.value || '';
    const currentTo = toRef.current?.value || '';

    setBrand(currentBrand);
    setPrice(currentPrice);
    setMileageFrom(currentFrom);
    setMileageTo(currentTo);

    const filtered = allCars.filter(car => {
      if (
        currentBrand &&
        car.make !== currentBrand &&
        car.brand !== currentBrand
      )
        return false;
      if (currentPrice) {
        const carPrice = parseInt(
          (car.rentalPrice || '').replace(/\D/g, ''),
          10
        );
        const filterPrice = parseInt(currentPrice.replace(/\D/g, ''), 10);
        if (carPrice !== filterPrice) return false;
      }
      if (currentFrom && car.mileage < Number(currentFrom)) return false;
      if (currentTo && car.mileage > Number(currentTo)) return false;
      return true;
    });

    setDisplayedCars(filtered);
  };

  return (
    <section className={css.catalogSection}>
      <form className={css.form} onSubmit={handleSearch}>
        <label htmlFor="brand" className={css.label}>
          Car brand
          <div className={css.selectWrapper}>
            <select
              ref={brandRef}
              className={css.selectBrand}
              name="brand"
              id="brand"
              defaultValue={brand}
            >
              <option value="" disabled hidden>
                Choose a brand
              </option>
              {Array.from(new Set(allCars.map(car => car.make || car.brand)))
                .sort()
                .map(b => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
            </select>
            <Icon className={css.icons} name="down" size={16} />
          </div>
        </label>

        <label htmlFor="price" className={css.label}>
          Price / 1 hour
          <div className={css.selectWrapper}>
            <select
              ref={priceRef}
              className={css.selectPrice}
              name="price"
              id="price"
              defaultValue={price}
            >
              <option value="" disabled hidden>
                Choose a price
              </option>
              {Array.from(new Set(allCars.map(car => car.rentalPrice)))
                .filter(Boolean)
                .sort(
                  (a, b) =>
                    parseInt(a.replace(/\D/g, '')) -
                    parseInt(b.replace(/\D/g, ''))
                )
                .map(p => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
            </select>
            <Icon className={css.icons} name="down" size={16} />
          </div>
        </label>

        <label className={css.label}>
          Car mileage / km
          <div className={css.inputMileage}>
            <input
              ref={fromRef}
              className={css.mileageFrom}
              type="text"
              name="km_from"
              placeholder="From"
              defaultValue={mileageFrom}
            />
            <input
              ref={toRef}
              className={css.mileageTo}
              type="text"
              name="km_to"
              placeholder="To"
              defaultValue={mileageTo}
            />
          </div>
        </label>

        <button className={css.button} type="submit">
          Search
        </button>
      </form>

      {displayedCars.length > 0 ? (
        <CarList cars={displayedCars} />
      ) : (
        <p style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>
          {allCars.length === 0 ? 'Loading cars...' : 'No cars found'}
        </p>
      )}

      {hasMore && displayedCars.length === allCars.length && (
        <button
          className={css.loadMore}
          type="button"
          onClick={handleLoadMore}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Load more'}
        </button>
      )}
    </section>
  );
};

export default Cars;
