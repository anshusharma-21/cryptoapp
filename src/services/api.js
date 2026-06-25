const BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchMarkets = async () => {
  const res = await fetch(`${BASE_URL}/coins/markets?vs_currency=usd`);
  if (!res.ok) throw new Error('Failed to fetch top cryptocurrencies');
  return res.json();
};

export const fetchCoinDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/coins/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch details for ${id}`);
  return res.json();
};