import { Car } from '@/lib/api';
import Image from 'next/image';
import { Icon } from '@/components/UI/Icons';
import { getLocation } from '@/utils/getLocation';
import css from '@/components/CarDescription/CarDescription.module.css';

type Props = {
  item: Car;
};

const CarDescription = ({ item }: Props) => {
  const { city, country } = getLocation(item.address);
  return (
    <div className={css.contentWrapper}>
      <div>
        <Image
          src={item.img}
          alt={`${item.brand} ${item.model}`}
          width={640}
          height={512}
          className={css.image}
        />
        <form className={css.form}>
          <p className={css.formBlackText}>Book your car now</p>
          <p className={css.formGrayText}>
            Stay connected! We are always ready to help you.
          </p>
          <label htmlFor="name">
            <input
              className={css.input}
              type="text"
              name="name"
              id="name"
              placeholder="Name"
            />
          </label>
          <label htmlFor="email">
            <input
              className={css.input}
              type="email"
              name="email"
              id="email"
              placeholder="Email"
            />
          </label>
          <label htmlFor="booking_date">
            <input
              className={css.input}
              type="text"
              name="booking_date"
              id="booking_date"
              placeholder="Booking Date"
            />
          </label>
          <label htmlFor="comment">
            <textarea
              className={css.textArea}
              name="comment"
              id="comment"
              placeholder="Comment"
            />
          </label>
          <button className={css.button} type="submit">
            Send
          </button>
        </form>
      </div>

      <div className={css.aboutCarWrapper}>
        <div className={css.card}>
          <h1 className={css.mainTitle}>
            {item.brand} {item.model}, {item.year}
          </h1>
          <div className={css.row}>
            <div className={css.location}>
              <Icon className={css.icons} name="location" size={16} />
              <p>
                {city}, {country}
              </p>
            </div>
            <p className={css.mileage}>Mileage: {item.mileage} km</p>
          </div>
          <p className={css.price}>${item.rentalPrice}</p>
          <p className={css.description}>{item.description}</p>
        </div>

        <div className={css.infoWrapper}>
          <div>
            <h2 className={css.subTitle}>Rental Conditions: </h2>
            <ul className={css.conditionsList}>
              {item.rentalConditions.map((condition, index) => (
                <li key={index} className={css.conditionItem}>
                  <Icon className={css.icons} name="check" size={16} />
                  <p className={css.text}>{condition}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={css.subTitle}>Car Specifications:</h2>
            <ul className={css.specificationsList}>
              <li>
                <Icon className={css.icons} name="calendar" size={16} />
                <p>Year: {item.year}</p>
              </li>
              <li>
                <Icon className={css.icons} name="car" size={16} />
                <p>Type: {item.type}</p>
              </li>
              <li>
                <Icon className={css.icons} name="pump" size={16} />
                <p>Fuel Consumption: {item.fuelConsumption}</p>
              </li>
              <li>
                <Icon className={css.icons} name="gear" size={16} />
                <p>Engine Size: {item.engineSize}</p>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={css.subTitle}>Accessories and functionalities:</h2>
            <ul className={css.accessoriesList}>
              {item.accessories.map((accessory, index) => (
                <li key={index} className={css.conditionItem}>
                  <Icon className={css.icons} name="check" size={16} />
                  <p className={css.text}>{accessory}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDescription;
