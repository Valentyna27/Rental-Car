type IconName =
  | 'calendar'
  | 'car'
  | 'check'
  | 'pump'
  | 'gear'
  | 'location'
  | 'up'
  | 'down'
  | 'like';

type Props = {
  name: IconName;
  size?: number;
  className?: string;
};

export const Icon = ({ name, size = 16, className = '' }: Props) => {
  return (
    <svg width={size} height={size} className={className}>
      <use href={`/icons/icons.svg#${name}`} />
    </svg>
  );
};
