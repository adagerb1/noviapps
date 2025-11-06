const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
});

export const formatCurrency = (value: number, currency = 'COP') =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'COP' ? 0 : 2
  }).format(value);

export const formatCurrencyCOP = (value: number) => currencyFormatter.format(value);

export const formatDate = (value: string | number | Date) =>
  new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium'
  }).format(new Date(value));

export const formatTime = (value: string | number | Date) =>
  new Intl.DateTimeFormat('es-CO', {
    timeStyle: 'short'
  }).format(new Date(value));

export const formatDateTime = (value: string | number | Date) =>
  new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));

export const formatPercentage = (value: number, fractionDigits = 0) =>
  `${value.toFixed(fractionDigits)}%`;
