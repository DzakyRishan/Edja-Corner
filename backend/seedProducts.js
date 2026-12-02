require('dotenv').config({ quiet: true });
const sequelize = require('./src/config/database');
const Category = require('./src/models/Category');
const Product = require('./src/models/Product');

sequelize.options.logging = false;

const EXISTING_UPDATES = [
  {
    id: 1,
    product_name: 'Indomie Mi Goreng Jumbo 129g',
    price: 4200,
    harga_beli: 3400,
    image: '/images/products/indomie-goreng.jpg',
    description: 'Mi instan goreng porsi jumbo lengkap dengan bumbu gurih khas Indomie.',
  },
  {
    id: 2,
    product_name: 'Telur Ayam Negeri Segar 1kg',
    price: 28000,
    harga_beli: 24000,
    image: '/images/products/telur-1kg.jpg',
    description: 'Telur ayam negeri segar pilihan per kilogram (±16 butir).',
  },
  {
    id: 3,
    product_name: 'Tropical Minyak Goreng Pouch 2L',
    price: 36000,
    harga_beli: 31500,
    image: '/images/products/minyak-goreng.jpg',
    description: 'Minyak goreng kelapa sawit 2x penyaringan kemasan pouch 2 liter.',
  },
  {
    id: 4,
    product_name: 'Sania Beras Premium 5kg',
    price: 72000,
    harga_beli: 64000,
    image: '/images/products/beras-5kg.jpg',
    description: 'Beras pulen premium teknologi Jepang kemasan karung 5 kilogram.',
  },
  {
    id: 5,
    product_name: 'Gulaku Gula Tebu Premium 1kg',
    price: 17500,
    harga_beli: 15000,
    image: '/images/products/gula-pasir.jpg',
    description: 'Gula pasir tebu murni berkualitas bersih kemasan 1 kilogram.',
  },
  {
    id: 6,
    product_name: 'TOP Coffee Cappuccino Sachet 25g',
    price: 2500,
    harga_beli: 1800,
    image: '/images/products/kopi-sachet.jpg',
    description: 'Kopi instan cappuccino dengan taburan crunchy choco malt.',
  },
  {
    id: 7,
    product_name: 'Tehbotol Sosro Kotak 250ml',
    price: 4500,
    harga_beli: 3400,
    image: '/images/products/teh-botol.jpg',
    description: 'Minuman teh melati segar siap minum kemasan kotak 250ml.',
  },
  {
    id: 8,
    product_name: 'Sari Roti Tawar Jumbo',
    price: 18500,
    harga_beli: 15000,
    image: '/images/products/roti-tawar.jpg',
    description: 'Roti tawar lembut bernutrisi dengan sumber vitamin & mineral kemasan jumbo.',
  },
  {
    id: 9,
    product_name: 'Ultra Milk Full Cream 1L',
    price: 19500,
    harga_beli: 16500,
    image: '/images/products/susu-uht.jpg',
    description: 'Susu cair segar UHT Full Cream 1000ml tinggi kalsium.',
  },
];

const NEW_PRODUCTS = [
  {
    product_name: 'Sari Roti Sandwich Cokelat 49g',
    category: 'Makanan',
    price: 6000,
    harga_beli: 4800,
    stock: 45,
    minimum_stock: 10,
    image: '/images/products/sari-roti-coklat.jpg',
    description: 'Roti lapis lembut tanpa kulit dengan isian pasta cokelat lezat.',
  },
  {
    product_name: 'Indomie Rasa Soto Spesial 75g',
    category: 'Makanan',
    price: 3500,
    harga_beli: 2800,
    stock: 100,
    minimum_stock: 15,
    image: '/images/products/indomie-soto-spesial.jpg',
    description: 'Mi instan kuah rasa soto spesial lengkap dengan ekstra koya gurih.',
  },
  {
    product_name: 'Nutella Hazelnut Spread 350g',
    category: 'Makanan',
    price: 58000,
    harga_beli: 49000,
    stock: 20,
    minimum_stock: 5,
    image: '/images/products/nutella-spread.jpg',
    description: 'Selai kacang hazel dengan cokelat lezat untuk olesan roti dan camilan.',
  },
  {
    product_name: 'Pocari Sweat Isotonik 500ml',
    category: 'Minuman',
    price: 8000,
    harga_beli: 6300,
    stock: 75,
    minimum_stock: 12,
    image: '/images/products/pocari-sweat-500ml.jpg',
    description: 'Minuman isotonik pengganti ion tubuh yang hilang saat beraktivitas.',
  },
  {
    product_name: 'Coca-Cola Zero Sugar 1L',
    category: 'Minuman',
    price: 10500,
    harga_beli: 8200,
    stock: 60,
    minimum_stock: 10,
    image: '/images/products/coca-cola-zero-1l.jpg',
    description: 'Minuman berkarbonasi menyegarkan bebas gula kemasan botol 1 liter.',
  },
  {
    product_name: 'Nescafé Gold Stick Sachet',
    category: 'Minuman',
    price: 4500,
    harga_beli: 3400,
    stock: 90,
    minimum_stock: 15,
    image: '/images/products/nescafe-gold-sachet.jpg',
    description: 'Kopi instan premium dengan aroma kaya dan rasa lembut.',
  },
  {
    product_name: 'Bango Kecap Manis Pouch 520ml',
    category: 'Sembako',
    price: 24500,
    harga_beli: 20500,
    stock: 50,
    minimum_stock: 10,
    image: '/images/products/kecap-bango-520ml.jpg',
    description: 'Kecap manis dari kedelai hitam Malika pilihan kemasan refill 520ml.',
  },
  {
    product_name: 'Sunlight Jeruk Nipis 100 Pouch 650ml',
    category: 'Kebutuhan Rumah',
    price: 16500,
    harga_beli: 13500,
    stock: 55,
    minimum_stock: 10,
    image: '/images/products/sunlight-jeruk-nipis.jpg',
    description: 'Cairan pencuci piring ekstrak jeruk nipis asli pengangkat lemak membandel.',
  },
];

async function run() {
  await sequelize.authenticate();

  const wantedCategories = [
    { name: 'Makanan', desc: 'Makanan instan, roti, & camilan' },
    { name: 'Sembako', desc: 'Kebutuhan pokok dapur harian' },
    { name: 'Minuman', desc: 'Minuman kemasan & kopi instan' },
    { name: 'Perawatan Diri', desc: 'Shampoo, sabun, pasta gigi, dan perawatan tubuh' },
    { name: 'Kebutuhan Rumah', desc: 'Sabun cuci piring, deterjen, dan kebersihan rumah' },
  ];

  const catMap = {};
  for (const c of wantedCategories) {
    let row = await Category.findOne({ where: { category_name: c.name } });
    if (!row) {
      row = await Category.create({ category_name: c.name, description: c.desc });
      console.log(`+ Kategori dibuat: ${c.name}`);
    }
    catMap[c.name] = row.category_id;
  }

  for (const u of EXISTING_UPDATES) {
    const p = await Product.findByPk(u.id);
    if (p) {
      await p.update({
        product_name: u.product_name,
        price: u.price,
        harga_beli: u.harga_beli,
        image: u.image,
        description: u.description,
      });
      console.log(`~ Diperbarui #${u.id}: ${u.product_name}`);
    }
  }

  for (const np of NEW_PRODUCTS) {
    const existing = await Product.findOne({ where: { product_name: np.product_name } });
    const payload = {
      product_name: np.product_name,
      price: np.price,
      harga_beli: np.harga_beli,
      stock: np.stock,
      minimum_stock: np.minimum_stock,
      category_id: catMap[np.category] || null,
      image: np.image,
      description: np.description,
    };
    if (existing) {
      await existing.update(payload);
      console.log(`= Sudah ada (diupdate): ${np.product_name}`);
    } else {
      await Product.create(payload);
      console.log(`+ Ditambahkan: ${np.product_name}`);
    }
  }

  const total = await Product.count();
  console.log(`Selesai! Total produk di database: ${total}`);
  process.exit(0);
}

run().catch((err) => {
  console.error('Gagal seed produk:', err);
  process.exit(1);
});
