/**
 * Utilitários de formatação de moeda compartilhados
 * entre TrendingPackages, PackageModal e outros componentes.
 */

export const CURRENCY_LOCALES: Record<string, string> = {
  BRL: 'pt-BR', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB',
  ARS: 'es-AR', CLP: 'es-CL', COP: 'es-CO', MXN: 'es-MX',
  JPY: 'ja-JP', CNY: 'zh-CN', AUD: 'en-AU', CAD: 'en-CA',
  CHF: 'de-CH', AED: 'ar-AE', ZAR: 'en-ZA', INR: 'en-IN',
  KRW: 'ko-KR', SGD: 'en-SG', HKD: 'zh-HK', NZD: 'en-NZ',
  NOK: 'nb-NO', SEK: 'sv-SE', DKK: 'da-DK', PLN: 'pl-PL',
};

export const CURRENCY_SYMBOLS: Record<string, string> = {
  BRL: 'R$', USD: '$', EUR: '€', GBP: '£',
  ARS: '$', CLP: '$', COP: '$', MXN: '$',
  PYG: '₲', UYU: '$U', PEN: 'S/', BOB: 'Bs',
  VES: 'Bs.S', JPY: '¥', CNY: '¥', AUD: 'A$',
  CAD: 'C$', CHF: 'Fr', AED: 'د.إ', QAR: '﷼',
  SAR: '﷼', ZAR: 'R', INR: '₹', KRW: '₩',
  SGD: 'S$', HKD: 'HK$', NZD: 'NZ$', NOK: 'kr',
  SEK: 'kr', DKK: 'kr', PLN: 'zł',
};

export function getCurrencySymbol(code: string): string {
  return CURRENCY_SYMBOLS[code] ?? code;
}

export function formatDisplayPrice(rawPrice: string, currencyCode: string): string {
  const digits = rawPrice.replace(/\D/g, '');
  if (!digits) return rawPrice;
  const num = parseInt(digits, 10);
  const locale = CURRENCY_LOCALES[currencyCode] || 'pt-BR';
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(num);
}

export const ON_REQUEST_LABEL = 'Sob Consulta';

/** Converte "1.234,56" / "300" em número; null se não houver valor numérico. */
export function parsePriceValue(raw: unknown): number | null {
  if (raw === undefined || raw === null) return null;
  const val = parseFloat(String(raw).replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, ''));
  return isNaN(val) ? null : val;
}

/** Categoria marcada como "Sob Consulta" — ou sem valor (vazio / 0,00). */
export function isCategoryOnRequest(cat: any): boolean {
  if (cat?.onRequest) return true;
  const val = parsePriceValue(cat?.price);
  return val === null || val <= 0;
}

function parseCategories(pkg: any): any[] {
  let cats: any[] = [];
  try { cats = JSON.parse(pkg?.roomCategories || '[]'); } catch {}
  return Array.isArray(cats) ? cats : [];
}

const formatBRNumber = (n: number) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

/** Menor preço com valor; null quando todos estão "Sob Consulta". */
function getLowestPriceValue(pkg: any): number | null {
  const cats = parseCategories(pkg);
  if (cats.length > 0) {
    let minPrice = Infinity;
    cats.forEach(c => {
      if (isCategoryOnRequest(c)) return;
      const val = parsePriceValue(c.price)!;
      if (val < minPrice) minPrice = val;
    });
    return minPrice === Infinity ? null : minPrice;
  }
  const legacy = parsePriceValue(pkg?.price);
  return legacy === null || legacy <= 0 ? null : legacy;
}

/** true quando o pacote não tem nenhum preço a exibir. */
export function isPackageOnRequest(pkg: any): boolean {
  return getLowestPriceValue(pkg) === null;
}

export function getAdminDisplayPrice(pkg: any): string {
  if (isPackageOnRequest(pkg)) return ON_REQUEST_LABEL;
  return `A partir de: ${getLowestPriceAmount(pkg)}`;
}

export function getLowestPriceAmount(pkg: any): string {
  const min = getLowestPriceValue(pkg);
  if (min === null) return ON_REQUEST_LABEL;
  const curr = pkg.currency || 'BRL';
  if (parseCategories(pkg).length > 0) return `${getCurrencySymbol(curr)} ${formatBRNumber(min)}`;
  return `${getCurrencySymbol(curr)} ${formatDisplayPrice(pkg.price || '0', curr)}`;
}
