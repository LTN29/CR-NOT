import { productContent } from '../content/products';

export const config = {
  IMAGE_BASE_URL: 'https://pmcewuonkfurdnkzptsg.supabase.co/storage/v1/object/public/images/crenot'
};

export const getImageUrl = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  if (config.IMAGE_BASE_URL) {
    const cleanPath = path
      .replace(/^\/images\//, '/')
      .replace(/^\/assets\//, '/')
      .replace(/^\/+/, '/');

    return `${config.IMAGE_BASE_URL}${cleanPath}`;
  }

  if (!path.startsWith('/images/')) {
    return `/images${path}`;
  }

  return path;
};


export const SIMI_BASE_URL = 'https://simi.vn';
export const SIMI_PRIVACY_POLICY_URL = 'https://simi.vn/pages/chinh-sach-bao-mat';

export const simiProductUrls: Readonly<Record<string, string | null>> = Object.fromEntries(
  productContent.map((p) => [p.id, p.simiUrl]),
);

export function getSimiProductUrl(productId: string) {
  return simiProductUrls[productId] || SIMI_BASE_URL;
}

export const legalEntity = {
  name: 'CÔNG TY CỔ PHẦN SIMIGO',
  taxId: '0109843713',
  // TODO: populate these from approved company data; do not guess.
  address: null as string | null,
  // Customer care published on SIMI.vn.
  hotline: '0849 427 333' as string | null,
  email: 'support@simigo.vn' as string | null,
} as const;

/** Contact, stores and help pages as published on SIMI.vn. */
export const contact = {
  hotline: '0849 427 333',
  hotlineHref: 'tel:0849427333',
  email: 'support@simigo.vn',
  zaloUrl: 'https://zalo.me/4474186527537256538',
  brandPageUrl: `${SIMI_BASE_URL}/crenot`,
  guidesUrl: `${SIMI_BASE_URL}/blogs/huong-dan-su-dung`,
  returnsUrl: `${SIMI_BASE_URL}/pages/chinh-sach-doi-tra`,
  contactUrl: `${SIMI_BASE_URL}/pages/lien-he`,
  stores: [
    { city: 'store_hanoi', address: '127 Nguyễn Chí Thanh, Láng, Hà Nội' },
    { city: 'store_hcm', address: '347/50 Lê Văn Thọ, Thông Tây Hội, Hồ Chí Minh' },
  ],
} as const;

export const socialLinks = {
  facebook: 'https://www.facebook.com/crenot.vn',
  instagram: 'https://www.instagram.com/crenotvietnam.official/',
  youtube: 'https://www.youtube.com/@crenot.vietnam',
} as const;
