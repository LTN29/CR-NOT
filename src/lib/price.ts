import { simiPrices, type SimiPrice } from '../content/simi-prices';

/** The SIMI.vn entry for a product page address, e.g. https://simi.vn/sung-massage-crenot-thunder-z6. */
export function getSimiPrice(simiUrl: string): SimiPrice | undefined {
  const alias = simiUrl.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() ?? '';
  return simiPrices[alias];
}

/** 2317000 → "2.317.000₫" (prices are in VND, written the Vietnamese way in every language). */
export function formatVnd(value: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(value)}₫`;
}

/** Discount in whole percent, or 0 when there is no price before discount. */
export function discountPercent(price: SimiPrice): number {
  return price.compareAt ? Math.round((1 - price.price / price.compareAt) * 100) : 0;
}
