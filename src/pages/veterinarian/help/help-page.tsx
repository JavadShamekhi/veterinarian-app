import {
  BookOpen,
  FileText,
  Headphones,
  HelpCircle,
  Mail,
  Phone,
  PlayCircle,
  Send,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

// Assuming you have this, otherwise see note below

// ==========================================
// 1. TUTORIALS VIEW
// ==========================================
const TutorialsView = () => {
  const tutorials = [
    {
      id: 1,
      title: 'آموزش تعریف وقت‌های خالی و تقویم',
      duration: '۵ دقیقه',
      type: 'video',
      desc: 'چگونه روزهای کاری خود را تنظیم کنید و شیفت‌های صبح و عصر را مشخص نمایید.',
    },
    {
      id: 2,
      title: 'نحوه پاسخگویی به تیکت‌های مشاوره',
      duration: '۳ دقیقه',
      type: 'video',
      desc: 'راهنمای کامل چت با کاربر، ارسال فایل و بستن تیکت‌های مشاوره.',
    },
    {
      id: 3,
      title: 'قوانین و مقررات تسویه حساب',
      duration: 'خواندن ۴ دقیقه',
      type: 'article',
      desc: 'شرایط برداشت وجه از کیف پول و زمان‌بندی واریز به حساب بانکی.',
    },
    {
      id: 4,
      title: 'مدیریت و ویرایش پروفایل عمومی',
      duration: '۲ دقیقه',
      type: 'video',
      desc: 'چگونه عکس پروفایل، بیوگرافی و تخصص‌های خود را ویرایش کنید.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {tutorials.map((item) => (
        <div
          key={item.id}
          className="card border border-gray-200 dark:border-gray-800 hover:shadow-sm transition-shadow group cursor-pointer"
        >
          <div className="card-body p-5 flex flex-col gap-4">
            {/* Thumbnail / Icon */}
            <div className="h-40 w-full rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden">
              {item.type === 'video' ? (
                <>
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
                  <PlayCircle className="size-12 text-gray-400 group-hover:text-primary transition-colors scale-100 group-hover:scale-110 duration-300" />
                </>
              ) : (
                <FileText className="size-12 text-gray-400 group-hover:text-primary transition-colors" />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">{item.desc}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                <span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md">
                  {item.type === 'video' ? 'ویدیو آموزشی' : 'مقاله متنی'}
                </span>
                <span>•</span>
                <span>{item.duration}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ==========================================
// 2. FAQ VIEW
// ==========================================
const FAQView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100">
          سوالات پرتکرار
        </h3>
      </div>
      <div className="card-body p-6">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem
            value="item-1"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              آیا برای ثبت نام باید هزینه پرداخت کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              خیر، ثبت نام برای دامپزشکان کاملاً رایگان است. پلتفرم تنها درصدی
              از هزینه ویزیت‌های انجام شده را به عنوان کارمزد کسر می‌کند.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              چگونه می‌توانم درآمد خود را برداشت کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              شما می‌توانید از طریق منوی «امور مالی»، درخواست تسویه حساب ثبت
              کنید. مبالغ درخواستی طی ۲۴ الی ۴۸ ساعت کاری به شماره شبای ثبت شده
              در پروفایل شما واریز خواهد شد.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              اگر کاربر در زمان نوبت آنلاین نشد چه کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              شما باید تا ۱۵ دقیقه منتظر بمانید. اگر کاربر حاضر نشد، می‌توانید
              وضعیت نوبت را به «عدم حضور کاربر» تغییر دهید. در این صورت هزینه
              ویزیت (با کسر جریمه برای کاربر) به کیف پول شما واریز می‌شود.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border-b-0">
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              چگونه تعرفه خدماتم را تغییر دهم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              از منوی کناری وارد بخش «خدمات و تعرفه‌ها» شوید. در آنجا می‌توانید
              قیمت هر خدمت (ویزیت آنلاین، حضوری و ...) را به دلخواه ویرایش کنید
              و دکمه ذخیره را بزنید.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

// ==========================================
// 3. CONTACT SUPPORT VIEW
// ==========================================
const SupportView = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Contact Info Cards */}
      <div className="lg:col-span-1 flex flex-col gap-4">
        <div className="card border border-gray-200 dark:border-gray-800 bg-blue-50 dark:bg-blue-900/20">
          <div className="card-body p-6 flex flex-col items-center text-center gap-3">
            <div className="size-12 rounded-full bg-white dark:bg-blue-900/50 flex items-center justify-center text-blue-600">
              <Phone className="size-6" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              تماس تلفنی
            </h4>
            <p className="text-sm text-gray-500">
              شنبه تا چهارشنبه (۹ صبح تا ۵ عصر)
            </p>
            <a
              href="tel:02188888888"
              className="text-lg font-mono font-bold text-blue-700 dir-ltr"
            >
              021-88888888
            </a>
          </div>
        </div>

        <div className="card border border-gray-200 dark:border-gray-800 bg-purple-50 dark:bg-purple-900/20">
          <div className="card-body p-6 flex flex-col items-center text-center gap-3">
            <div className="size-12 rounded-full bg-white dark:bg-purple-900/50 flex items-center justify-center text-purple-600">
              <Mail className="size-6" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              ارسال ایمیل
            </h4>
            <p className="text-sm text-gray-500">
              پاسخگویی معمولاً زیر ۲۴ ساعت
            </p>
            <a
              href="mailto:support@vetapp.ir"
              className="text-base font-mono font-bold text-purple-700"
            >
              support@vetapp.ir
            </a>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="lg:col-span-2">
        <div className="card border border-gray-200 dark:border-gray-800 h-full">
          <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
            <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Headphones className="size-5 text-primary" />
              فرم ارتباط با پشتیبانی
            </h3>
          </div>
          <div className="card-body p-6 space-y-5">
            <div className="space-y-2">
              <Label>موضوع پیام</Label>
              <Input placeholder="مثلاً: مشکل در برداشت وجه" />
            </div>

            <div className="space-y-2">
              <Label>انتخاب دپارتمان</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option>پشتیبانی فنی</option>
                <option>امور مالی</option>
                <option>انتقادات و پیشنهادات</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>متن پیام</Label>
              <Textarea
                placeholder="توضیحات کامل مشکل خود را بنویسید..."
                className="min-h-[150px] resize-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button className="gap-2 px-6">
                <Send className="size-4 rtl:-rotate-90" />
                ارسال پیام
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE
// ==========================================
export function VeterinerianHelpPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          راهنما و پشتیبانی
        </h1>
        <p className="text-sm text-gray-500">
          آموزش‌های استفاده از پنل، سوالات متداول و راه‌های ارتباط با ما.
        </p>
      </div>

      <Tabs defaultValue="tutorials" className="w-full">
        <TabsList className="grid w-full md:w-[600px] grid-cols-3 mb-6 bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="tutorials" className="gap-2">
            <BookOpen className="size-4" />
            آموزش‌ها
          </TabsTrigger>
          <TabsTrigger value="faq" className="gap-2">
            <HelpCircle className="size-4" />
            سوالات متداول
          </TabsTrigger>
          <TabsTrigger value="support" className="gap-2">
            <Headphones className="size-4" />
            پشتیبانی
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tutorials">
          <TutorialsView />
        </TabsContent>

        <TabsContent value="faq">
          <FAQView />
        </TabsContent>

        <TabsContent value="support">
          <SupportView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
