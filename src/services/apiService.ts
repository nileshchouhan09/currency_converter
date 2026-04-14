import axios from 'axios';
import { ExchangeRates } from '../types';

const BASE_URL = 'https://open.er-api.com/v6/latest';

export const fetchExchangeRates = async (baseCurrency: string): Promise<ExchangeRates> => {
  try {
    const response = await axios.get(`${BASE_URL}/${baseCurrency}`);
    if (response.data && response.data.rates) {
      return response.data.rates;
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw error;
  }
};
