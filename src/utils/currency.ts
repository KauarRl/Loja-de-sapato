export const parseCurrencyToNumber = (price: string | number): number => {
  if (typeof price === 'number') {
    return price;
  }

  const cleanValue = price
    .replace(/[^\d,.-]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');

  const value = Number(cleanValue);
  return Number.isNaN(value) ? 0 : value;
};

export const formatCurrency = (
  price: string | number,
  locale = 'pt-BR',
  currency = 'BRL',
): string => {
  const value = parseCurrencyToNumber(price);
  return value.toLocaleString(locale, {
    style: 'currency',
    currency,
  });
};
