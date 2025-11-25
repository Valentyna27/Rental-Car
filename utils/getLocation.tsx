export const getLocation = (address: string) => {
  const parts = address.split(',').map(p => p.trim());
  const country = parts[parts.length - 1];
  const city = parts[parts.length - 2];
  return { city, country };
};
