import jacket1RootsWomenBlack from '../assets/images/jacket-1-roots-women-black.jpg';
import jacket2RootsMenEspresso from '../assets/images/jacket-2-roots-men-espresso.jpg';
import jacket3TodsNavyHooded from '../assets/images/jacket-3-tods-navy-hooded.jpg';
import jacket4GenevaCharcoal from '../assets/images/jacket-4-geneva-charcoal.jpg';
import jacket5TodsNavyStand from '../assets/images/jacket-5-tods-navy-stand.jpg';
import jacket6TodsTaupeSuede from '../assets/images/jacket-6-tods-taupe-suede.jpg';

import type {
  CollectionFilter,
  FeaturedTab,
  JacketSize,
  Product,
} from '../types/shop';

export type {
  CartItem,
  CollectionFilter,
  FeaturedTab,
  JacketSize,
  PaymentStatus,
  Product,
  SandboxOrder,
} from '../types/shop';

export { formatFaNumber, formatPrice } from '../utils/format';

export const PRODUCTS: Product[] = [
  {
    id: 'AV-01',
    brand: 'ROOTS',
    name: "Roots Women's Grandbay Insulated",
    faName: 'کاپشن پافر زنانه روتس گرندبی مشکی',
    price: 4500000,
    originalPrice: null,
    colorName: 'مشکی مات',
    colorHex: '#1A1918',
    image: jacket1RootsWomenBlack,
    categories: ['women', 'winter', 'puffer', 'casual'],
    featured: ['newest', 'bestseller'],
    specs: 'پلی‌استر ضدآب با عایق حرارتی مصنوعی، کلاه ارگونومیک، زیپ مخفی جلو و جیب‌های مورب.',
    desc: 'طراحی شده با فرم اصلی کلاهدار، دوخت افقی منظم و برش زنانه دقیق مطابق نمونه اصلی.',
    materialTag: 'پلی‌استر ضدآب مات',
  },
  {
    id: 'AV-02',
    brand: 'ROOTS',
    name: "Roots Men's Grandbay Insulated Puffer",
    faName: 'کاپشن پافر مردانه روتس گرندبی قهوه‌ای تیره',
    price: 4500000,
    originalPrice: 5400000,
    colorName: 'قهوه‌ای زغالی',
    colorHex: '#2C221E',
    image: jacket2RootsMenEspresso,
    categories: ['men', 'winter', 'puffer', 'casual'],
    featured: ['sale', 'bestseller'],
    specs: 'لایه بیرونی مقاوم در برابر باد، جیب‌های پاکتی دکمه‌دار، کلاه عایق و بند تنظیم کمر.',
    desc: 'حفظ کامل مدل یقه، نقاب دکمه‌دار روی زیپ و دو جیب بزرگ جلو در رنگ قهوه‌ای تیره.',
    materialTag: 'ضدباد با جیب پاکتی',
  },
  {
    id: 'AV-03',
    brand: "TOD'S",
    name: "Tod's Hooded Down Jacket",
    faName: 'کاپشن پر کلاهدار تادز سرمه‌ای با یقه چرم و پشم',
    price: 4500000,
    originalPrice: null,
    colorName: 'سرمه‌ای نیمه‌شب',
    colorHex: '#1F2A3C',
    image: jacket3TodsNavyHooded,
    categories: ['men', 'winter', 'puffer', 'new'],
    featured: ['newest', 'special'],
    specs: 'نایلون لوکس مات، پر غاز طبیعی، آستر داخلی یقه به رنگ عسلی برنزه و سرآستین کشباف.',
    desc: 'کاپشن شاخص کلکسیون تادز با ترکیب سرمه‌ای عمیق و جزئیات داخلی یقه عسلی.',
    materialTag: 'پر غاز طبیعی و یقه چرم',
  },
  {
    id: 'AV-04',
    brand: 'GENEVA',
    name: 'GENEVA Eco Packable Insulated',
    faName: 'کاپشن سبک و جمع‌شونده ژنو ذغالی',
    price: 4500000,
    originalPrice: 5400000,
    colorName: 'ذغالی دودی',
    colorHex: '#353431',
    image: jacket4GenevaCharcoal,
    categories: ['men', 'women', 'casual', 'puffer'],
    featured: ['sale', 'bestseller'],
    specs: 'الیاف بازیافتی دوستدار محیط زیست، دوخت افقی ظریف، یقه ایستاده و وزن فوق‌سبک.',
    desc: 'مناسب استفاده روزمره و سفر با قابلیت جمع‌شدن و حفظ دقیق خطوط دوخت افقی.',
    materialTag: 'الیاف بازیافتی سبک',
  },
  {
    id: 'AV-05',
    brand: "TOD'S",
    name: "Tod's Down Jacket Water-Repellent",
    faName: 'کاپشن پر ضدآب تادز یقه ایستاده سرمه‌ای',
    price: 4500000,
    originalPrice: null,
    colorName: 'سرمه‌ای عمیق',
    colorHex: '#1C2536',
    image: jacket5TodsNavyStand,
    categories: ['men', 'winter', 'puffer', 'new'],
    featured: ['newest', 'special'],
    specs: 'پارچه فنی ضدآب ایتالیایی، یقه ایستاده بلند، نقاب مخفی زیپ و حجم‌دهی مهندسی‌شده.',
    desc: 'معماری مینیمال بدون کلاه با یقه ایستاده مستحکم و بالشتک‌های پر عریض.',
    materialTag: 'پارچه فنی ضدآب ایتالیایی',
  },
  {
    id: 'AV-06',
    brand: "TOD'S",
    name: "Tod's Down Jacket Silk & Suede",
    faName: 'کاپشن پر ابریشم و جیر تادز بژ گرم',
    price: 4500000,
    originalPrice: null,
    colorName: 'بژ تاوپ گرم',
    colorHex: '#9E8574',
    image: jacket6TodsTaupeSuede,
    categories: ['men', 'women', 'winter', 'suede', 'new'],
    featured: ['newest', 'special'],
    specs: 'ترکیب ابریشم فنی و جیر نرم، یقه ایستاده، سرآستین بافت کشی و عایق پر غاز.',
    desc: 'شاخص‌ترین اثر کلکسیون زمستانی در طیف رنگ بژ گرم با بافت مخملی جیر و ابریشم.',
    materialTag: 'ابریشم فنی و جیر ایتالیایی',
  },
];

export const COLLECTION_FILTERS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'همه کاپشن‌ها' },
  { id: 'men', label: 'مردانه' },
  { id: 'women', label: 'زنانه' },
  { id: 'winter', label: 'زمستانی' },
  { id: 'puffer', label: 'پافر' },
  { id: 'suede', label: 'جیر و چرم' },
  { id: 'casual', label: 'کژوال' },
  { id: 'new', label: 'جدیدترین‌ها' },
];

export const FEATURED_TABS: { id: FeaturedTab; label: string }[] = [
  { id: 'newest', label: 'جدیدترین‌ها' },
  { id: 'bestseller', label: 'پرفروش‌ترین‌ها' },
  { id: 'sale', label: 'تخفیف‌دار' },
  { id: 'special', label: 'ویژه کلکسیون' },
];

export const JACKET_SIZES: JacketSize[] = ['S', 'M', 'L', 'XL'];
