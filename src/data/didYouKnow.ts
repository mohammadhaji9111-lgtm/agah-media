export interface DidYouKnowTip {
  id: number;
  category: 'سواد رسانه‌ای' | 'امنیت موبایل' | 'حریم خصوصی' | 'گفت‌وگوی خانوادگی';
  text: string;
}

export const DID_YOU_KNOW_TIPS: readonly DidYouKnowTip[] = [
  {
    id: 1,
    category: 'سواد رسانه‌ای',
    text: 'یک عکس واقعی هم ممکن است با توضیح اشتباه منتشر شود. تاریخ و منبع اولیه عکس را بررسی کنید.',
  },
  {
    id: 2,
    category: 'حریم خصوصی',
    text: 'قبل از انتشار عکس خانوادگی، از کسانی که در تصویر هستند اجازه بگیرید.',
  },
  {
    id: 3,
    category: 'امنیت موبایل',
    text: 'نام آشنا روی یک پیام، هویت فرستنده را تضمین نمی‌کند. درخواست غیرمنتظره را از راه دیگری بررسی کنید.',
  },
  {
    id: 4,
    category: 'سواد رسانه‌ای',
    text: 'تیترهای بسیار هیجانی و فوری معمولاً برای کاهش تمرکز و بازنشر سریع طراحی می‌شوند؛ پیش از ارسال مکث کنید.',
  },
  {
    id: 5,
    category: 'امنیت موبایل',
    text: 'برای هر حساب کاربری رمز عبور یکتا و دست‌کم ۱۲ کاراکتری انتخاب کنید و رمزها را در چت پیام‌رسان‌ها ذخیره نکنید.',
  },
  {
    id: 6,
    category: 'گفت‌وگوی خانوادگی',
    text: 'تعیین زمان استفاده از گوشی با گفت‌وگو و توافق مشترک با نوجوان، بسیار پایدارتر از دستور یک‌طرفه است.',
  },
  {
    id: 7,
    category: 'حریم خصوصی',
    text: 'در عکس‌های روزمره مراقب پس‌زمینه باشید؛ پلاک خودرو، نمای درِ منزل یا کارت شناسایی نباید در تصویر باشد.',
  },
  {
    id: 8,
    category: 'سواد رسانه‌ای',
    text: 'وجود عدد و جزئیات فراوان در یک خبر به‌تنهایی نشانهٔ صحت آن نیست؛ اعتبار منبع را بررسی کنید.',
  },
  {
    id: 9,
    category: 'امنیت موبایل',
    text: 'هرگز کدهای تأیید پیامکی یا رمزهای یک‌بارمصرف را حتی برای آشنایان در فضای مجازی بازگو نکنید.',
  },
  {
    id: 10,
    category: 'گفت‌وگوی خانوادگی',
    text: 'به‌جای سرزنش نوجوان دربارهٔ استفاده از گوشی، فعالیت‌های جذاب خانوادگی و گفت‌وگوی صمیمی را جایگزین کنید.',
  },
  {
    id: 11,
    category: 'حریم خصوصی',
    text: 'اشتراک‌گذاری پیوستهٔ موقعیت مکانی یا مسیرهای روزانه می‌تواند الگوی رفت‌وآمد خانواده را آشکار کند.',
  },
  {
    id: 12,
    category: 'سواد رسانه‌ای',
    text: 'تکرار یک ادعا در چند کانال هم‌زمان، الزاماً به معنای وجود چند منبع مستقل نیست؛ منبع اصلی را بیابید.',
  },
  {
    id: 13,
    category: 'امنیت موبایل',
    text: 'برنامه‌ها و فایل‌ها را فقط از فروشگاه‌ها و منابع معتبر نصب کنید و دسترسی‌های غیرضروری را ببندید.',
  },
  {
    id: 14,
    category: 'حریم خصوصی',
    text: 'اطلاعات شغلی، نشانی محل کار و برنامهٔ سفر خانواده را در گفت‌وگوهای عمومی آنلاین منتشر نکنید.',
  },
  {
    id: 15,
    category: 'گفت‌وگوی خانوادگی',
    text: 'گوشی خودتان در جمع خانوادگی نخستین الگوی فرزندتان است؛ ساعات بدون گوشی را با هم تجربه کنید.',
  },
  {
    id: 16,
    category: 'سواد رسانه‌ای',
    text: 'برجسته‌سازی پیوستهٔ حاشیه‌ها می‌تواند توجه مخاطب را از موضوع اصلی منحرف کند؛ تیترها را با خبر کامل بسنجید.',
  },
  {
    id: 17,
    category: 'امنیت موبایل',
    text: 'پیش از وارد کردن اطلاعات در لینک‌های ارسالی پیام‌رسان‌ها، نشانی دقیق دامنه را کلمه به کلمه بررسی کنید.',
  },
  {
    id: 18,
    category: 'گفت‌وگوی خانوادگی',
    text: 'وقتی نوجوان احساس کند قصد درک کردن او را دارید، دربارهٔ تهدیدهای آنلاین راحت‌تر با شما مشورت می‌کند.',
  },
  {
    id: 19,
    category: 'حریم خصوصی',
    text: 'با چت‌بات‌ها و ابزارهای هوش مصنوعی، رمز عبور، اطلاعات بانکی و مدارک محرمانه به اشتراک نگذارید.',
  },
  {
    id: 20,
    category: 'سواد رسانه‌ای',
    text: 'اگر پیامی احساس خشم یا ترس شدید ایجاد کرد، احتمالاً برای واکنش شتاب‌زده طراحی شده است؛ پیش از بازنشر تحقیق کنید.',
  },
  {
    id: 21,
    category: 'امنیت موبایل',
    text: 'فعال‌سازی ورود دومرحله‌ای روی پیام‌رسان‌ها و ایمیل، جلوی بخش بزرگی از نفوذهای ناخواسته را می‌گیرد.',
  },
  {
    id: 22,
    category: 'حریم خصوصی',
    text: 'اگر پیام تهدیدآمیز یا حاوی اطلاعات شخصی دریافت کردید، آن را حذف نکنید و برای پیگیری امن نگه دارید.',
  },
];

const QUEUE_KEY = 'agah_dyk_queue_v1';
const LAST_TIP_KEY = 'agah_dyk_last_id_v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function shuffleIds(ids: number[], avoidFirstId?: number | null): number[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr;
}

export function drawNextDidYouKnowTip(storage?: StorageLike | null): DidYouKnowTip {
  const allIds = DID_YOU_KNOW_TIPS.map((t) => t.id);

  if (!storage) {
    const randomIndex = Math.floor(Math.random() * DID_YOU_KNOW_TIPS.length);
    return DID_YOU_KNOW_TIPS[randomIndex];
  }

  let queue: number[] = [];
  let lastId: number | null = null;

  try {
    const rawQueue = storage.getItem(QUEUE_KEY);
    if (rawQueue) {
      const parsed = JSON.parse(rawQueue);
      if (Array.isArray(parsed)) {
        queue = parsed.filter((id) => typeof id === 'number' && allIds.includes(id));
      }
    }
    const rawLast = storage.getItem(LAST_TIP_KEY);
    if (rawLast) {
      const parsedLast = Number(rawLast);
      if (Number.isInteger(parsedLast)) {
        lastId = parsedLast;
      }
    }
  } catch {
    queue = [];
  }

  if (queue.length === 0) {
    queue = shuffleIds(allIds, lastId);
  }

  const nextId = queue.shift() ?? allIds[0];

  try {
    storage.setItem(QUEUE_KEY, JSON.stringify(queue));
    storage.setItem(LAST_TIP_KEY, String(nextId));
  } catch {
    // Ignore storage quota / private mode errors
  }

  return DID_YOU_KNOW_TIPS.find((t) => t.id === nextId) ?? DID_YOU_KNOW_TIPS[0];
}
