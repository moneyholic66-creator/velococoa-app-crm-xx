/**
 * Formats a number as Indonesian Rupiah (IDR).
 * Example: 35000 -> Rp35.000
 */
export function formatIDR(amount: number): string {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return 'Rp ....';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a date to Indonesian locale.
 */
export function formatIndonesianDate(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(date));
}
