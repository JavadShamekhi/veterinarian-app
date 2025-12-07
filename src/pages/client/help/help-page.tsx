import {
  BookOpen,
  Calendar,
  FileText,
  Headphones,
  HelpCircle,
  Mail,
  Phone,
  PlayCircle,
  Send,
  Video,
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

// ==========================================
// 1. GUIDES & TUTORIALS
// ==========================================
const TutorialsView = () => {
  const guides = [
    {
      id: 1,
      title: 'راهنمای رزرو نوبت حضوری',
      duration: '۳ دقیقه',
      type: 'video',
      icon: Calendar,
      desc: 'چگونه بهترین دامپزشک را پیدا کنید و برای مراجعه به مطب نوبت بگیرید.',
    },
    {
      id: 2,
      title: 'آموزش ویزیت آنلاین و تماس تصویری',
      duration: '۵ دقیقه',
      type: 'video',
      icon: Video,
      desc: 'نحوه اتصال به اتاق گفتگو، ارسال عکس برای پزشک و برقراری تماس تصویری.',
    },
    {
      id: 3,
      title: 'قوانین لغو نوبت و استرداد وجه',
      duration: 'خواندن ۲ دقیقه',
      type: 'article',
      icon: FileText,
      desc: 'شرایط کنسلی نوبت و نحوه بازگشت هزینه به کیف پول شما.',
    },
    {
      id: 4,
      title: 'افزودن پروفایل برای پت جدید',
      duration: '۲ دقیقه',
      type: 'video',
      icon: PlayCircle,
      desc: 'چگونه اطلاعات پزشکی و سوابق واکسیناسیون پت خود را ثبت کنید.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {guides.map((item) => (
        <div
          key={item.id}
          className="card border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all group cursor-pointer"
        >
          <div className="card-body p-5 flex flex-col gap-4">
            {/* Visual Header */}
            <div className="h-40 w-full rounded-xl bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center relative overflow-hidden">
              <item.icon className="size-16 text-blue-200 dark:text-blue-800 group-hover:scale-110 transition-transform duration-500 absolute -bottom-4 -right-4 opacity-50" />

              <div className="z-10 bg-white dark:bg-gray-800 p-3 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                {item.type === 'video' ? (
                  <PlayCircle className="size-8 text-primary" />
                ) : (
                  <FileText className="size-8 text-primary" />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400 font-medium">
                <span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md">
                  {item.type === 'video' ? 'ویدیو آموزشی' : 'مطلب آموزشی'}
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
// 2. FAQ (PET OWNERS)
// ==========================================
const FAQView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100">
          سوالات متداول کاربران
        </h3>
      </div>
      <div className="card-body p-6">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem
            value="item-1"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              چگونه می‌توانم نوبت خود را لغو کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              وارد بخش «نوبت‌های من» شوید. روی دکمه سه نقطه کنار نوبت کلیک کرده
              و گزینه «لغو نوبت» را انتخاب کنید. اگر تا ۲۴ ساعت قبل از نوبت لغو
              کنید، هزینه کامل به کیف پول شما بازگردانده می‌شود.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              ویزیت آنلاین چگونه انجام می‌شود؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              پس از ثبت درخواست، یک اتاق چت برای شما و پزشک باز می‌شود. شما
              می‌توانید متن، عکس و ویدیو ارسال کنید. در صورت نیاز، پزشک یا شما
              می‌توانید دکمه «تماس تصویری» را فشار دهید.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              اگر پزشک آنلاین نشد چه کار کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              اگر پزشک تا ۱۵ دقیقه پس از زمان مقرر پاسخ نداد، می‌توانید با
              پشتیبانی تماس بگیرید یا درخواست لغو دهید. مبلغ پرداختی بدون کسر
              جریمه به شما عودت داده می‌شود.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border-b-0">
            <AccordionTrigger className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-200 py-4 hover:no-underline hover:text-primary">
              چگونه کیف پولم را شارژ کنم؟
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-500 leading-7 pb-4">
              به منوی «کیف پول» بروید و دکمه «افزایش موجودی» را بزنید. سپس مبلغ
              را وارد کرده و از طریق درگاه بانکی پرداخت را انجام دهید.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

// ==========================================
// 3. CONTACT SUPPORT
// ==========================================
const SupportView = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Contact Info */}
      <div className="lg:col-span-1 flex flex-col gap-4">
        <div className="card border border-gray-200 dark:border-gray-800 bg-green-50 dark:bg-green-900/20">
          <div className="card-body p-6 flex flex-col items-center text-center gap-3">
            <div className="size-12 rounded-full bg-white dark:bg-green-900/50 flex items-center justify-center text-green-600">
              <Phone className="size-6" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              مرکز تماس
            </h4>
            <p className="text-sm text-gray-500">پاسخگویی ۸ صبح تا ۱۲ شب</p>
            <a
              href="tel:02188888888"
              className="text-lg font-mono font-bold text-green-700 dir-ltr"
            >
              021-88888888
            </a>
          </div>
        </div>

        <div className="card border border-gray-200 dark:border-gray-800 bg-orange-50 dark:bg-orange-900/20">
          <div className="card-body p-6 flex flex-col items-center text-center gap-3">
            <div className="size-12 rounded-full bg-white dark:bg-orange-900/50 flex items-center justify-center text-orange-600">
              <Mail className="size-6" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              پشتیبانی ایمیلی
            </h4>
            <p className="text-sm text-gray-500">بررسی مشکلات فنی و مالی</p>
            <a
              href="mailto:help@vetapp.ir"
              className="text-base font-mono font-bold text-orange-700"
            >
              help@vetapp.ir
            </a>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="lg:col-span-2">
        <div className="card border border-gray-200 dark:border-gray-800 h-full">
          <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
            <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Headphones className="size-5 text-primary" />
              ارسال پیام به پشتیبانی
            </h3>
          </div>
          <div className="card-body p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label>نام کامل</Label>
                <Input
                  defaultValue="علی رضایی"
                  readOnly
                  className="bg-gray-50 dark:bg-gray-900"
                />
              </div>
              <div className="space-y-2">
                <Label>شماره تماس</Label>
                <Input
                  defaultValue="0912..."
                  readOnly
                  className="bg-gray-50 dark:bg-gray-900 font-mono text-left"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>موضوع درخواست</Label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-right">
                <option>مشکل در پرداخت / کیف پول</option>
                <option>شکایت از دامپزشک</option>
                <option>مشکل فنی در اپلیکیشن</option>
                <option>سوالات عمومی</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>توضیحات</Label>
              <Textarea
                placeholder="لطفاً جزئیات مشکل خود را بنویسید..."
                className="min-h-[120px] resize-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button className="gap-2 px-6">
                <Send className="size-4 rtl:-rotate-90" />
                ثبت تیکت پشتیبانی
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
export default function ClientHelpPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          مرکز راهنما
        </h1>
        <p className="text-sm text-gray-500">
          آموزش‌های استفاده از خدمات، پاسخ به سوالات متداول و ارتباط با ما.
        </p>
      </div>

      {/* Tabs with dir="rtl" to align tabs correctly */}
      <Tabs defaultValue="tutorials" className="w-full" dir="rtl">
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
