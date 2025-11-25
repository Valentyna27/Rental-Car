'use client';
import { Car } from '@/lib/api';
import CarItem from '@/components/CarItem/CarItem';
import css from './CarList.module.css';

type Props = {
  cars: Car[];
};

const CarList = ({ cars }: Props) => {
  return (
    <ul className={css.carsList}>
      {cars.map(car => (
        <li className={css.carItem} key={car.id}>
          <CarItem item={car} />
        </li>
      ))}
    </ul>
  );
};

export default CarList;
