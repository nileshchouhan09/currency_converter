import { useState, useCallback, useEffect } from 'react';
import { Currency, ExchangeRates, ConversionHistory } from '../types';
import { fetchExchangeRates } from '../services/apiService';
import { cacheRates, getCachedRates, saveConversionToHistory, getHistory, clearHistory as clearStorageHistory } from '../services/storageService';

export const useCurrencyConverter = () => {
  const [amount, setAmount] = useState<string>('');
  const [fromCurrency, setFromCurrency] = useState<Currency>('INR');
  const [toCurrency, setToCurrency] = useState<Currency>('USD');
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const h = await getHistory();
    setHistory(h);
  };

  const getRates = useCallback(async (base: Currency) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExchangeRates(base);
      setRates(data);
      await cacheRates(base, data);
    } catch (err) {
      const cached = await getCachedRates(base);
      if (cached) {
        setRates(cached);
        setError('Using offline rates. Please check your connection.');
      } else {
        setError('Failed to fetch current exchange rates.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const convert = async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }

    setLoading(true);
    try {
      // Refresh rates if not available or base changed
      let currentRates = rates;
      if (!currentRates) {
        currentRates = await fetchExchangeRates(fromCurrency);
        setRates(currentRates);
        await cacheRates(fromCurrency, currentRates);
      }

      const rate = currentRates[toCurrency];
      if (rate) {
        const converted = Number(amount) * rate;
        setResult(converted);
        
        const newHistoryItem: ConversionHistory = {
          id: Date.now().toString(),
          from: fromCurrency,
          to: toCurrency,
          amount: Number(amount),
          result: converted,
          timestamp: Date.now(),
        };
        
        const h = await saveConversionToHistory(newHistoryItem);
        setHistory(h);
        setError(null);
      } else {
        setError('Conversion rate not found for selected currency.');
      }
    } catch (err) {
      setError('Conversion failed. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
    setRates(null); // Force refresh rates for new fromCurrency
  };

  const clearHistory = async () => {
    await clearStorageHistory();
    setHistory([]);
  };

  return {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    loading,
    error,
    result,
    history,
    convert,
    swap,
    clearHistory,
    retry: () => getRates(fromCurrency),
  };
};
