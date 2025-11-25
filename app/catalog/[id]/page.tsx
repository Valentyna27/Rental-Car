import CarDescription from '@/components/CarDescription/CarDescription';
import { getCarById } from '@/lib/api';

type Props = {
  params: Promise<{ id: string }>;
};

const CarDetails = async ({ params }: Props) => {
  const { id } = await params;
  const car = await getCarById(id);

  return <CarDescription item={car} />;
};

export default CarDetails;
