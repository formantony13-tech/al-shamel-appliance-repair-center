import { RepairWork, CustomerReview, AppSystemSettings, ApplianceForSale } from '../types';
import illustrativeRefrigerator from '../assets/images/illustrative_refrigerator.webp';
import samsungBaromaBefore from '../assets/images/works/samsung-baroma-before.webp';
import samsungBaromaAfter from '../assets/images/works/samsung-baroma-after.webp';
import fridgeBaromaBefore from '../assets/images/works/fridge-baroma-before.webp';
import fridgeBaromaAfter from '../assets/images/works/fridge-baroma-after.webp';
import whitepointWasherAfter from '../assets/images/works/whitepoint-washer-after.webp';
import alaskaFreezerAfter from '../assets/images/works/alaska-freezer-after.webp';

export const INITIAL_SETTINGS: AppSystemSettings = {
  centerName: 'مركز قطب للحل السريع',
  centerSlogan: 'نشرح لك العطل والتكلفة والضمان قبل ما نبدأ.',
  phone1: '201026663706',
  phone1Display: '01026663706',
  phone2: '201010965540',
  phone2Display: '01010965540',
  whatsappNumber: '201026663706',
  locationName: 'محافظة البحيرة',
  yearsExperience: '30',
  operatingHours: 'الزيارات المنزلية يوميًا 8 ص–11 م • تواصل معنا لمعرفة الموعد المتاح',
  googleMapsLink: 'https://www.google.com/maps/search/?api=1&query=Beheira+Governorate%2C+Egypt',
  facebookPage: 'https://www.facebook.com/share/19Jhvhxgr5/',
  facebookGroup: 'https://www.facebook.com/share/g/189yB2ww3f/',
  heroBadge: 'صيانة منزلية في محافظة البحيرة • خبرة 30 سنة',
  heroHeadline: 'جهازك عطلان؟ نبدأ بفحص واضح',
  heroHeadlineHighlight: 'ونشرح لك الحل والتكلفة قبل الإصلاح',
  heroSubheadline: 'صيانة ثلاجات وغسالات وديب فريزر وأجهزة منزلية داخل محافظة البحيرة. تواصل معنا لمعرفة التغطية والموعد المتاح.',
  heroBannerImage: illustrativeRefrigerator,
  warrantyDurationDefault: 'تفاصيل الضمان حسب نوع الإصلاح والقطعة',
  maintenancePriceStart: 'الكشف مجاني عند إتمام الصيانة',
  emergencyNotice: 'الزيارات المنزلية يوميًا من 8 صباحًا إلى 11 مساءً، بعد التأكد من التغطية والموعد المتاح'
};

// أعمال حقيقية موثقة من شغل المركز (قبل وبعد)
export const INITIAL_WORKS: RepairWork[] = [
  {
    id: 'work-samsung-baroma-01',
    title: 'علاج بارومة وتجديد دوكو غسالة سامسونج دايموند',
    category: 'غسالات',
    deviceType: 'غسالة أوتوماتيك',
    brand: 'Samsung Diamond',
    problem: 'صدأ وتآكل شديد (بارومة) في الجزء العلوي وحواف الهيكل المعدني للغسالة.',
    solution: 'إزالة الصدأ ومعالجة الهيكل والسمكرة وإعادة دهان الدوكو بالكامل وتغليف الجهاز جاهز للتسليم.',
    date: '2026',
    image: samsungBaromaAfter,
    beforeImage: samsungBaromaBefore,
    warranty: 'الضمان حسب حالة الهيكل والإصلاح',
    createdAt: '2026-01-10T10:00:00.000Z'
  },
  {
    id: 'work-fridge-baroma-02',
    title: 'تجديد شامل وعلاج بارومة ودهان دوكو لثلاجة',
    category: 'ثلاجات',
    deviceType: 'ثلاجة',
    brand: 'تجديد شامل',
    problem: 'تآكل وصدأ وتقشير واضح في دهان الثلاجة وبين البابين.',
    solution: 'سمكرة الأجزاء المتآكلة ومعالجة البارومة بالكامل وإعادة دهان الثلاجة باللون الفضي وتغليفها للتسليم.',
    date: '2026',
    image: fridgeBaromaAfter,
    beforeImage: fridgeBaromaBefore,
    warranty: 'الضمان حسب نوع الإصلاح',
    createdAt: '2026-01-12T10:00:00.000Z'
  },
  {
    id: 'work-whitepoint-washer-03',
    title: 'صيانة وتجهيز غسالة وايت بوينت أوتوماتيك',
    category: 'غسالات',
    deviceType: 'غسالة أوتوماتيك',
    brand: 'White Point',
    problem: 'فحص وتشغيل وصيانة دورية للغسالة قبل التسليم.',
    solution: 'إتمام الصيانة والفحص الكامل والتأكد من سلامة التشغيل.',
    date: '2026',
    image: whitepointWasherAfter,
    warranty: 'الضمان حسب نوع الإصلاح والقطعة',
    createdAt: '2026-01-15T10:00:00.000Z'
  },
  {
    id: 'work-alaska-freezer-04',
    title: 'صيانة ديب فريزر رأسي ألاسكا',
    category: 'ديب فريزر',
    deviceType: 'ديب فريزر رأسي',
    brand: 'Alaska',
    problem: 'فحص التبريد والتشغيل بعد الشكوى من ضعف الأداء.',
    solution: 'تشخيص العطل وإتمام الصيانة واختبار كفاءة التبريد.',
    date: '2026',
    image: alaskaFreezerAfter,
    warranty: 'الضمان حسب نوع الإصلاح والقطعة',
    createdAt: '2026-01-18T10:00:00.000Z'
  }
];

export const INITIAL_PRODUCTS_FOR_SALE: ApplianceForSale[] = [];

// لا نضع آراء تجريبية أو أسماء افتراضية هنا. الآراء المنشورة تأتي من قاعدة البيانات بعد مراجعتها.
export const INITIAL_REVIEWS: CustomerReview[] = [];
