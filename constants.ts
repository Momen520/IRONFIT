
import { Product, ProductCategory } from './types';

export const APP_LOGO_URL = "/logo.png";

export const TRANSLATIONS = {
  en: {
    navbar: { home: 'Home', shop: 'Shop All', about: 'About' },
    hero: { title_start: 'UNLEASH YOUR', title_end: 'POTENTIAL', subtitle: 'Premium sportswear and scientifically formulated supplements for those who refuse to be average.', shop_now: 'Shop Now', view_creatine: 'View Creatine' },
    home: { trending: 'Trending', now: 'Now', view_all: 'View All', join_army: 'Join the Iron Army', subscribe_desc: 'Subscribe to our newsletter for exclusive drops, workout tips, and 10% off your first order.', enter_email: 'Enter your email', subscribe: 'Subscribe' },
    shop: { title: 'SHOP', no_products: 'No products found in this category.' },
    cart: { title: 'Your Gear', empty: 'Your cart is empty.', start_shopping: 'Start Shopping', subtotal: 'Subtotal', checkout: 'CHECKOUT', shipping_calc: 'Shipping & taxes calculated at checkout.' },
    checkout: {
      title: 'Secure Checkout',
      full_name: 'Full Name (Triple)',
      phone: 'Phone Number',
      alt_phone: 'Alternative Phone (Optional)',
      address: 'Detailed Address',
      warning_title: 'Important Notice',
      warning_text: 'A deposit of 100 EGP is required for order credibility. This amount will be deducted from the total product price upon delivery.',
      complete_order: 'Complete Purchase via WhatsApp',
      fill_all: 'Please fill in all required fields.'
    },
    advisor: { title: 'IRONFIT COACH', subtitle: 'Online & Ready to Lift', welcome: "Welcome to IronFit! I'm your personal coach. What are your training goals today? 💪", placeholder: 'Ask about supplements...', thinking: 'Thinking...' },
    footer: { 
      tagline: 'Specializing in making champions.', 
      categories: 'Categories', 
      contact: 'Contact', 
      rights: '© 2024 IronFit. All rights reserved.',
      contact_momen: 'Captain Momen: 01273407294',
      contact_abdul: 'Captain Abdul Rahman: 01020891364'
    },
    categories: { 
      [ProductCategory.SPORTSWEAR]: 'Sportswear', 
      [ProductCategory.SUPPLEMENTS]: 'Supplements', 
      [ProductCategory.CREATINE]: 'Creatine',
      'All': 'All' 
    },
    admin: {
      login_title: 'Admin Access',
      password_placeholder: 'Enter Password',
      enter: 'Enter',
      dashboard: 'Dashboard',
      add_product: 'Add Product',
      edit_product: 'Edit Product',
      delete: 'Delete',
      edit: 'Edit',
      cancel: 'Cancel',
      save: 'Save',
      name: 'Name',
      price: 'Price (EGP)',
      category: 'Category',
      description: 'Description',
      image_url: 'Image URL',
      access_denied: 'Access Denied',
      confirm_delete: 'Are you sure you want to delete this product?'
    }
  },
  ar: {
    navbar: { home: 'الرئيسية', shop: 'التسوق', about: 'من نحن' },
    hero: { title_start: 'أطلق العنان', title_end: 'لقدراتك', subtitle: 'ملابس رياضية متميزة ومكملات غذائية مصممة علمياً لأولئك الذين يرفضون أن يكونوا عاديين.', shop_now: 'تسوق الآن', view_creatine: 'عرض الكرياتين' },
    home: { trending: 'الأكثر', now: 'مبيعاً', view_all: 'عرض الكل', join_army: 'انضم إلى جيش الحديد', subscribe_desc: 'اشترك في نشرتنا الإخبارية للحصول على عروض حصرية، نصائح للتمارين، وخصم 10% على طلبك الأول.', enter_email: 'أدخل بريدك الإلكتروني', subscribe: 'اشترك' },
    shop: { title: 'المتجر', no_products: 'لا توجد منتجات في هذه الفئة.' },
    cart: { title: 'معداتك', empty: 'عربة التسوق فارغة.', start_shopping: 'ابدأ التسوق', subtotal: 'المجموع الفرعي', checkout: 'إتمام الشراء', shipping_calc: 'يتم حساب الشحن والضرائب عند الدفع.' },
    checkout: {
      title: 'إتمام الطلب',
      full_name: 'الاسم ثلاثي',
      phone: 'رقم الهاتف',
      alt_phone: 'رقم هاتف آخر (اختياري)',
      address: 'العنوان بالتفصيل',
      warning_title: 'تنبيه هام',
      warning_text: 'يتم دفع 100 جنيه لمصداقية الأوردر ويتم خصم المبلغ من أصل سعر المنتج.',
      complete_order: 'أكمل الشراء عبر واتساب',
      fill_all: 'يرجى ملء جميع الحقول المطلوبة.'
    },
    advisor: { title: 'مدرب آيرون فيت', subtitle: 'متصل ومستعد للتدريب', welcome: "مرحباً بك في آيرون فيت! أنا مدربك الشخصي. ما هي أهدافك التدريبية اليوم؟ 💪", placeholder: 'اسأل عن المكملات...', thinking: 'يفكر...' },
    footer: { 
      tagline: 'متخصصين في صناعة الأبطال', 
      categories: 'الفئات', 
      contact: 'تواصل معنا', 
      rights: '© 2024 آيرون فيت. جميع الحقوق محفوظة.',
      contact_momen: '01273407294 كابتن مؤمن',
      contact_abdul: 'كابتن عبد الرحمن 01020891364'
    },
    categories: { 
      [ProductCategory.SPORTSWEAR]: 'ملابس رياضية', 
      [ProductCategory.SUPPLEMENTS]: 'مكملات غذائية', 
      [ProductCategory.CREATINE]: 'كرياتين',
      'All': 'الكل' 
    },
    admin: {
      login_title: 'دخول المشرف',
      password_placeholder: 'أدخل كلمة المرور',
      enter: 'دخول',
      dashboard: 'لوحة التحكم',
      add_product: 'إضافة منتج',
      edit_product: 'تعديل منتج',
      delete: 'حذف',
      edit: 'تعديل',
      cancel: 'إلغاء',
      save: 'حفظ',
      name: 'الاسم',
      price: 'السعر (EGP)',
      category: 'الفئة',
      description: 'الوصف',
      image_url: 'رابط الصورة',
      access_denied: 'تم رفض الوصول',
      confirm_delete: 'هل أنت متأكد أنك تريد حذف هذا المنتج؟'
    }
  }
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'IronFit Pro Performance Tee',
    price: 450.00,
    category: ProductCategory.SPORTSWEAR,
    image: 'https://picsum.photos/400/400?random=1',
    description: 'Moisture-wicking fabric designed for high-intensity workouts. Features an athletic fit.',
    rating: 4.8
  },
  {
    id: '2',
    name: 'Titan Heavy Duty Hoodie',
    price: 850.00,
    category: ProductCategory.SPORTSWEAR,
    image: 'https://picsum.photos/400/400?random=2',
    description: 'Keep muscles warm between sets. Durable cotton blend with aggressive styling.',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Shadow Compression Shorts',
    price: 350.00,
    category: ProductCategory.SPORTSWEAR,
    image: 'https://picsum.photos/400/400?random=3',
    description: 'Maximum mobility and support. Essential for leg day.',
    rating: 4.5
  },
  {
    id: '4',
    name: 'Pure Whey Isolate - Vanilla',
    price: 2200.00,
    category: ProductCategory.SUPPLEMENTS,
    image: 'https://picsum.photos/400/400?random=4',
    description: '25g of fast-absorbing protein per scoop. Low carb, low sugar.',
    rating: 4.7
  },
  {
    id: '5',
    name: 'Ignite Pre-Workout',
    price: 1200.00,
    category: ProductCategory.SUPPLEMENTS,
    image: 'https://picsum.photos/400/400?random=5',
    description: 'Explosive energy and focus. Contains Beta-Alanine and Caffeine.',
    rating: 4.6
  },
  {
    id: '6',
    name: 'Omega-3 Fish Oil',
    price: 600.00,
    category: ProductCategory.SUPPLEMENTS,
    image: 'https://picsum.photos/400/400?random=6',
    description: 'Joint support and heart health essential for heavy lifters.',
    rating: 4.8
  },
  {
    id: '7',
    name: 'Micronized Creatine Monohydrate',
    price: 950.00,
    category: ProductCategory.CREATINE,
    image: 'https://picsum.photos/400/400?random=7',
    description: '100% pure creatine for strength and muscle volume. Unflavored.',
    rating: 5.0
  },
  {
    id: '8',
    name: 'Creatine HCL Elite',
    price: 1100.00,
    category: ProductCategory.CREATINE,
    image: 'https://picsum.photos/400/400?random=8',
    description: 'Advanced solubility creatine hydrochloride. No bloating.',
    rating: 4.7
  }
];

export const ADVISOR_SYSTEM_INSTRUCTION = `
You are the "IronFit Coach", an AI assistant for the IronFit store.
The store sells Sportswear, Supplements (Whey, Pre-workout), and Creatine.
Your goal is to help customers achieve their fitness goals by recommending IronFit products.
Be concise, motivating, and aggressive in a gym-bro but helpful way. Use emojis like 💪, 🏋️, 🔥.
If a user asks about weight loss, recommend the whey isolate and cardio gear.
If a user asks about muscle gain, recommend Creatine and Whey.
If a user asks about energy, recommend Pre-Workout.
Always refer to products by their names in the store catalog if possible.
Prices are in EGP (Egyptian Pounds).
`;
