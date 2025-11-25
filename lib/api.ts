import axios from 'axios';

export type Car = {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: string;
  engineSize: string;
  accessories: string[];
  functionalities: string[];
  rentalPrice: string;
  rentalCompany: string;
  address: string;
  rentalConditions: string[];
  mileage: number;
};

export type CarListResponse = {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
};

axios.defaults.baseURL = 'https://car-rental-api.goit.global';

export const getCars = async (page: number = 1): Promise<CarListResponse> => {
  const res = await axios.get<CarListResponse>('/cars', {
    params: { page, limit: 12 },
  });
  return res.data;
};

export const getCarById = async (id: string): Promise<Car> => {
  const res = await axios.get<Car>(`/cars/${id}`);
  return res.data;
};
