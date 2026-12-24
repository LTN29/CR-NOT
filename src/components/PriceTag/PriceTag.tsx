import { useLanguage } from '../../contexts/LanguageContext';
import { discountPercent, formatVnd, getSimiPrice } from '../../lib/price';
import styles from './PriceTag.module.css';

/** Price on SIMI.vn: sale price, price before discount, discount and stock. Renders nothing without data. */
export function PriceTag({ simiUrl, size = 'sm', className = '' }: { simiUrl: string; size?: 'sm' | 'lg'; className?: string }) {
  const { t } = useLanguage();
  const price = getSimiPrice(simiUrl);
  if (!price) return null;
  const off = discountPercent(price);
  const from = String(t('product_detail.price_from') ?? '');

  return (
    <div className={`${styles.price} ${size === 'lg' ? styles.lg : ''} ${className}`}>
      <span className={styles.current}>
        {price.priceVaries && from && <span className={styles.from}>{from}</span>}
        {formatVnd(price.price)}
      </span>
      {price.compareAt && <span className={styles.compare}>{formatVnd(price.compareAt)}</span>}
      {off > 0 && <span className={styles.off}>-{off}%</span>}
      {!price.available && <span className={styles.stock}>{t('product_detail.out_of_stock')}</span>}
    </div>
  );
}
