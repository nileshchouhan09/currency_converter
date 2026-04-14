export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'SGD' | 'AED' | 'CNY' | 'CHF' | 'NZD' | 'KRW' | 'HKD' | 'ZAR' | 'RUB' | 'BRL' | 'MXN' | 'TRY' | 'SAR';

export interface ExchangeRates {
  [key: string]: number;
}

export interface ConversionHistory {
  id: string;
  from: Currency;
  to: Currency;
  amount: number;
  result: number;
  timestamp: number;
}

export interface CurrencyData {
  code: Currency;
  name: string;
  symbol: string;
  flag: string;
}
