const PRODUCT_FILES = {
  'indomie-goreng': '/images/products/indomie-goreng.jpg',
  'indomie-soto-spesial': '/images/products/indomie-soto-spesial.jpg',
  'telur-1kg': '/images/products/telur-1kg.jpg',
  'minyak-goreng': '/images/products/minyak-goreng.jpg',
  'beras-5kg': '/images/products/beras-5kg.jpg',
  'gula-pasir': '/images/products/gula-pasir.jpg',
  'kecap-bango-520ml': '/images/products/kecap-bango-520ml.jpg',
  'kopi-sachet': '/images/products/kopi-sachet.jpg',
  'nescafe-gold-sachet': '/images/products/nescafe-gold-sachet.jpg',
  'teh-botol': '/images/products/teh-botol.jpg',
  'pocari-sweat-500ml': '/images/products/pocari-sweat-500ml.jpg',
  'coca-cola-zero-1l': '/images/products/coca-cola-zero-1l.jpg',
  'roti-tawar': '/images/products/roti-tawar.jpg',
  'sari-roti-coklat': '/images/products/sari-roti-coklat.jpg',
  'nutella-spread': '/images/products/nutella-spread.jpg',
  'susu-uht': '/images/products/susu-uht.jpg',
  'sunlight-jeruk-nipis': '/images/products/sunlight-jeruk-nipis.jpg',
};

const KEYWORD_RULES = [
  { test: /indomie.*soto|soto\s*spesial/i, file: 'indomie-soto-spesial' },
  { test: /indomie|mie\s*instan|mi\s*goreng|mie\s*goreng/i, file: 'indomie-goreng' },
  { test: /telur|egg/i, file: 'telur-1kg' },
  { test: /minyak|tropical/i, file: 'minyak-goreng' },
  { test: /beras|sania/i, file: 'beras-5kg' },
  { test: /gula|gulaku/i, file: 'gula-pasir' },
  { test: /bango|kecap/i, file: 'kecap-bango-520ml' },
  { test: /nescafe/i, file: 'nescafe-gold-sachet' },
  { test: /kopi|coffee|cappuccino/i, file: 'kopi-sachet' },
  { test: /pocari/i, file: 'pocari-sweat-500ml' },
  { test: /coca[\s-]*cola/i, file: 'coca-cola-zero-1l' },
  { test: /teh|tea|teh\s*botol|sosro/i, file: 'teh-botol' },
  { test: /sandwich.*cok(e)?lat|sari\s*roti.*cok(e)?lat/i, file: 'sari-roti-coklat' },
  { test: /roti|bread/i, file: 'roti-tawar' },
  { test: /nutella/i, file: 'nutella-spread' },
  { test: /susu|milk|uht|ultra\s*milk/i, file: 'susu-uht' },
  { test: /sunlight|sabun\s*cuci\s*piring/i, file: 'sunlight-jeruk-nipis' },
];

const CATEGORY_FALLBACK = {
  Makanan: 'indomie-goreng',
  Sembako: 'beras-5kg',
  Minuman: 'teh-botol',
  'Peralatan Rumah': 'minyak-goreng',
};

export function slugFromProductName(name) {
  return String(name || 'produk')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function resolveFileKey(name, product) {
  if (product?.image) {
    const img = String(product.image).trim();
    if (img.startsWith('/') || img.startsWith('http')) return null;
    const slug = img.replace(/^images\/products\//, '').replace(/\.[a-z]+$/i, '');
    if (PRODUCT_FILES[slug] || PRODUCT_FILES[slugFromProductName(img)]) return slug;
  }

  const slug = slugFromProductName(name);
  if (PRODUCT_FILES[slug]) return slug;

  const n = String(name || '');
  for (const rule of KEYWORD_RULES) {
    if (rule.test.test(n)) return rule.file;
  }

  const cat = product?.category;
  if (cat && CATEGORY_FALLBACK[cat]) return CATEGORY_FALLBACK[cat];

  return null;
}

/** Origin backend untuk file upload (/uploads/*).
 * Produksi: VITE_API_URL = https://<backend>/api -> origin https://<backend>.
 * Dev / tanpa env: kosong, sehingga path tetap relatif dan diproxy Vite. */
function backendOrigin() {
  const base = import.meta.env.VITE_API_URL;
  if (!base) return '';
  try {
    return new URL(base).origin;
  } catch {
    return base.replace(/\/api\/?$/, '');
  }
}

/** URL gambar produk — upload backend, path statis, atau fallback */
export function productImgUrl(name, size = 400, product = null) {
  if (product?.image) {
    const img = String(product.image).trim();
    if (!img) {
      /* fall through */
    } else if (img.startsWith('http://') || img.startsWith('https://')) {
      return img;
    } else if (img.startsWith('/uploads/')) {
      return `${backendOrigin()}${img}`;
    } else if (img.startsWith('/')) {
      return img;
    } else if (img.startsWith('uploads/')) {
      return `${backendOrigin()}/${img}`;
    } else if (img.startsWith('images/')) {
      return `/${img}`;
    } else if (/^\d{10,}-/.test(img)) {
      return `${backendOrigin()}/uploads/products/${img}`;
    }
    /* nama file lama di DB (mis. chitato.jpg) — pakai fallback kata kunci / placeholder */
  }

  const key = resolveFileKey(name, product);
  if (key && PRODUCT_FILES[key]) return PRODUCT_FILES[key];

  return placeholderImg(name, size);
}

/** Placeholder lokal (SVG data URL) — tidak bergantung layanan eksternal. */
export function placeholderImg(text = 'Produk', size = 400, bg = '#e2e8f0', fg = '#475569') {
  const label = String(text || 'Produk')
    .slice(0, 20)
    .replace(/[<>&"']/g, '');
  const fontSize = Math.max(10, Math.round(size / (label.length > 3 ? 10 : 2.6)));
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
    `<rect width="100%" height="100%" fill="${bg}"/>` +
    `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" ` +
    `font-family="Inter,Arial,sans-serif" font-weight="700" font-size="${fontSize}" fill="${fg}">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const PAYMENT_OPTIONS = [
  { id: 'cod', label: 'COD', desc: 'Bayar di tempat saat barang sampai', icon: 'fa-money-bill-wave' },
  { id: 'qris', label: 'QRIS', desc: 'Scan QR saat pesanan dikonfirmasi', icon: 'fa-qrcode' },
  { id: 'transfer', label: 'Transfer Bank', desc: 'Transfer ke rekening toko', icon: 'fa-university' },
];

export function paymentLabel(method) {
  const m = PAYMENT_OPTIONS.find((p) => p.id === method);
  return m ? m.label : method || '—';
}

/** Baca file gambar sebagai data URL untuk upload */
export function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('File harus berupa gambar.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Gagal membaca file.'));
    reader.readAsDataURL(file);
  });
}
