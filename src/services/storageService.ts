import AsyncStorage from '@react-native-async-storage/async-storage';
import { ConversionHistory, ExchangeRates } from '../types';

const HISTORY_KEY = '@conversion_history';
const CACHE_KEY = '@rates_cache';

export const saveConversionToHistory = async (conversion: ConversionHistory) => {
  try {
    const existingHistoryStr = await AsyncStorage.getItem(HISTORY_KEY);
    const existingHistory: ConversionHistory[] = existingHistoryStr ? JSON.parse(existingHistoryStr) : [];
    
    // Maintain only last 5
    const newHistory = [conversion, ...existingHistory].slice(0, 5);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return newHistory;
  } catch (error) {
    console.error('Error saving history:', error);
    return [];
  }
};

export const getHistory = async (): Promise<ConversionHistory[]> => {
  try {
    const historyStr = await AsyncStorage.getItem(HISTORY_KEY);
    return historyStr ? JSON.parse(historyStr) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing history:', error);
  }
};

export const cacheRates = async (base: string, rates: ExchangeRates) => {
  try {
    const cache = {
      timestamp: Date.now(),
      base,
      rates,
    };
    await AsyncStorage.setItem(`${CACHE_KEY}_${base}`, JSON.stringify(cache));
  } catch (error) {
    console.error('Error caching rates:', error);
  }
};

export const getCachedRates = async (base: string): Promise<ExchangeRates | null> => {
  try {
    const cacheStr = await AsyncStorage.getItem(`${CACHE_KEY}_${base}`);
    if (cacheStr) {
      const cache = JSON.parse(cacheStr);
      // Let's say cache is valid for 24 hours
      if (Date.now() - cache.timestamp < 24 * 60 * 60 * 1000) {
        return cache.rates;
      }
    }
    return null;
  } catch (error) {
    console.error('Error getting cached rates:', error);
    return null;
  }
};
