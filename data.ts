import { Product, Testimonial, FAQItem, QuizQuestion } from './types';

// Shared Assets
const HERO_IMAGE = "https://drive.google.com/uc?export=view&id=1ZfERp5UbhIEqkksLSvzvN3D9cFN6bGOC";
const PROD_YUM_BOUJEE = "https://drive.google.com/uc?export=view&id=1pEaTejP8Cqk2mXCXfa7ICQ5Xb_F3sY7B";
const PROD_JENNIFER = "https://drive.google.com/uc?export=view&id=18oibnSZjNVLLj5S0qfQK75xyJVoyNe0f";
const TESTIMONIAL_DM = "https://drive.google.com/uc?export=view&id=1JXh17K4GtAhKAzfVLQRxkf9Qp8qNtGTP";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Bon Bon",
    notes: "وانیل، کارامل، پرتقال",
    image: HERO_IMAGE, // Fallback to brand card style
    price: "۱,۹۵۰,۰۰۰ تومان"
  },
  {
    id: 2,
    name: "Miss Laverne",
    notes: "گل یاس، مشک سفید",
    image: HERO_IMAGE, // Fallback to brand card style
    price: "۱,۸۵۰,۰۰۰ تومان"
  },
  {
    id: 3,
    name: "Yum Boujee",
    notes: "مارشمالو، وانیل، نارگیل",
    image: PROD_YUM_BOUJEE,
    price: "۲,۱۰۰,۰۰۰ تومان"
  },
  {
    id: 4,
    name: "Jennifer Still",
    notes: "گل رز، عنبر، صندل",
    image: PROD_JENNIFER,
    price: "۱,۹۰۰,۰۰۰ تومان"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    user: "Fateme.Hosseini",
    comment: "وای متین جان این یام‌بوژی معجزه‌ست! 🍬 دو روزه زدم به مانتوم هنوز بوش میاد. اصلاً فکر نمی‌کردم انقدر نزدیک باشه به اورجینال.",
    image: PROD_YUM_BOUJEE
  },
  {
    id: 2,
    user: "Sara_Pv",
    comment: "عطر جنیفر استیل امضای جدید منه. 😍 هر جا میرم اسم عطرمو می‌پرسن. نسبت به قیمتش کیفیتش باورنکردنیه. مشتری ثابت شدم دیگه.",
    image: PROD_JENNIFER
  },
  {
    id: 3,
    user: "Mahsa.Art",
    comment: "بسته‌بندی رو ببینید آخه! 🎁 من فکر می‌کردم فقط تبلیغه ولی واقعاً غلظتش روغنیه و می‌مونه. مرسی که انقدر وقت میذارید برای پاسخگویی.",
    image: TESTIMONIAL_DM
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "تشابه بوی عطرهای شما تا چه حد به نمونه اورجینال نزدیکه؟",
    answer: "تا ۹۰٪ تطابق نت‌ها و رایحه با نمونه اورجینال رعایت شده. البته در برخی موارد بیشتر از ۹۰٪ هم رسیده!"
  },
  {
    question: "چجوری اینترنتی بدون بو کردن عطر انتخاب کنیم؟",
    answer: "ما در ویدیوها سعی کردیم با تمام توان حس و حال و رایحه عطر رو به شما منتقل کنیم. همچنین می‌تونید سلیقتون رو برای ما ارسال کنید تا از مشاوره رایگان ما استفاده کنید."
  },
  {
    question: "آیا ماندگاری عطرها تضمین شده است؟",
    answer: "بله، به دلیل غلظت ۸۰٪ (Extrait de Parfum)، ماندگاری عطرهای اِترن در بسیاری از موارد حتی از نمونه‌های اورجینال هم بالاتر است."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "استایل و پوشش روزمره شما بیشتر شبیه کدام گزینه است؟",
    options: ["رسمی و کلاسیک (کت و شلوار / مانتو رسمی)", "کژوال و راحت (جین و تیشرت)", "شیک و مدرن (ترندی و به‌روز)", "هنری و خاص (متفاوت از دیگران)"]
  },
  {
    id: 2,
    question: "دوست دارید عطر شما چه حسی را به دیگران منتقل کند؟",
    options: ["آرامش و تمیزی", "گرما و صمیمیت", "قدرت و اعتماد به‌نفس", "رمزآلودگی و جذابیت"]
  },
  {
    id: 3,
    question: "میزان پخش بو و رد بوی عطر (Sillage) چقدر برایتان مهم است؟",
    options: ["ملایم و شخصی (فقط خودم حس کنم)", "متوسط و باکلاس (اطرافیان نزدیک)", "بمب پخش بو (همه متوجه شوند)"]
  },
  {
    id: 4,
    question: "به کدام گروه بویایی بیشتر علاقه‌مندید؟",
    options: ["خنک و دریایی / مرکباتی", "گلی و پودری (زنانه و لطیف)", "چوبی و ادویه‌ای (تلخ و سنگین)", "وانیلی و خوراکی (گرم و شیرین)"]
  },
  {
    id: 5,
    question: "بیشتر در چه زمان‌هایی از عطر استفاده می‌کنید؟",
    options: ["استفاده روزانه (سرکار / دانشگاه)", "قرار‌های عاشقانه و مهمانی", "مجالس رسمی و مهم", "باشگاه و فعالیت ورزشی"]
  },
  {
    id: 6,
    question: "چقدر اهل ریسک کردن در انتخاب رایحه هستید؟",
    options: ["اصلاً، رایحه‌های همه‌پسند را دوست دارم", "کمی، دنبال یک امضای شخصی هستم", "زیاد، رایحه‌های نیش و خاص را می‌پسندم"]
  },
  {
    id: 7,
    question: "کدام نت بویایی معمولاً باعث سردرد شما می‌شود؟",
    options: ["روایح گلی تند (مثل مریم یا رز غلیظ)", "روایح دودی و چرمی سنگین", "روایح خیلی شیرین و آبنباتی", "هیچکدام / نمی‌دانم"]
  },
  {
    id: 8,
    question: "هدف نهایی شما از خرید این عطر چیست؟",
    options: ["یک عطر دم‌دستی برای مصرف بالا", "یک عطر امضا برای تمام فصول", "یک عطر لوکس برای موقعیت‌های خاص"]
  }
];