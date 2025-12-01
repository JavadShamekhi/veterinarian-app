import {
  ArrowRight,
  FileText,
  Info,
  Paperclip,
  Send,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

export const VeterinarianTicketDetailPage = () => {
  const { id } = useParams();

  return (
    // 👇 MAIN WRAPPER: Centered, Wider, and fixed height for Chat UI
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto px-4 lg:px-5 h-[calc(100vh-110px)]">
      {/* Header Section */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/veterinarian/tickets">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <ArrowRight className="size-6 text-gray-600 dark:text-gray-300" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
              مشکل گوارشی سگ
              <span className="badge badge-lg badge-light-warning px-3 py-1.5 text-sm">
                در حال رسیدگی
              </span>
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-500">تیکت #{id}</span>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <span className="text-sm text-gray-500">
                ایجاد شده در ۱۰ مهر ۱۴۰۳
              </span>
            </div>
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="gap-2 h-11 px-5 border-red-200 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 dark:border-red-900"
          >
            <XCircle className="size-5" />
            بستن تیکت
          </Button>
          <Button className="gap-2 h-11 px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm">
            <Stethoscope className="size-5" />
            صدور نسخه / آزمایش
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 grow overflow-hidden pb-4">
        {/* LEFT COLUMN: Sidebar Info (Takes 4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-1">
          <div className="card shadow-sm border border-gray-200 dark:border-gray-800 h-full">
            {/* Owner & Pet Header */}
            <div className="card-body p-8 flex flex-col items-center text-center border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20">
              <div className="size-24 rounded-full bg-white dark:bg-gray-800 border-4 border-gray-100 dark:border-gray-700 mb-4 flex items-center justify-center text-4xl shadow-sm">
                🐕
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                جسی
              </h3>
              <span className="text-base text-gray-500 mt-1">
                مالک: علی رضایی
              </span>
            </div>

            {/* Info Body */}
            <div className="card-body p-8">
              <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2 text-lg">
                <Info className="size-5 text-primary" />
                اطلاعات بیمار
              </h4>

              <div className="space-y-5">
                <div className="flex justify-between items-center text-base">
                  <span className="text-gray-500">گونه / نژاد:</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-md">
                    سگ / گلدن رتریور
                  </span>
                </div>
                <div className="flex justify-between items-center text-base">
                  <span className="text-gray-500">سن:</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    ۳ سال و ۲ ماه
                  </span>
                </div>
                <div className="flex justify-between items-center text-base">
                  <span className="text-gray-500">وزن:</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    ۲۸ کیلوگرم
                  </span>
                </div>
                <div className="flex justify-between items-center text-base">
                  <span className="text-gray-500">جنسیت:</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    نر (عقیم شده)
                  </span>
                </div>
              </div>

              <Separator className="my-8 bg-gray-100 dark:bg-gray-700" />

              {/* Medical History */}
              <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2 text-lg">
                <FileText className="size-5 text-primary" />
                سوابق پزشکی
              </h4>
              <div className="bg-orange-50 dark:bg-orange-500/10 rounded-xl p-4 border border-orange-100 dark:border-orange-500/20">
                <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-2 marker:text-orange-400">
                  <li>حساسیت فصلی (بهار ۱۴۰۲)</li>
                  <li>جراحی عقیم‌سازی (دی ۱۴۰۱)</li>
                  <li>واکسیناسیون کامل (خرداد ۱۴۰۳)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Chat (Takes 8 columns) */}
        <div className="lg:col-span-8 flex flex-col card shadow-sm border border-gray-200 dark:border-gray-800 h-full overflow-hidden">
          {/* Messages Area */}
          <div className="card-body p-6 lg:p-8 grow overflow-y-auto bg-gray-50/80 dark:bg-gray-900/40 space-y-8 scroll-smooth">
            {/* Message 1 (User) */}
            <div className="flex gap-5">
              <div className="size-12 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 shadow-sm" />
              <div className="flex flex-col gap-2 max-w-[85%]">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-base text-gray-900 dark:text-gray-100">
                    علی رضایی
                  </span>
                  <span className="text-xs text-gray-400">۱۰:۳۰ صبح</span>
                </div>
                <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl rounded-tr-none shadow-sm text-base text-gray-700 dark:text-gray-300 leading-7 border border-gray-100 dark:border-gray-700">
                  سلام آقای دکتر، سگ من از دیشب غذا نخورده و دوبار استفراغ کرده.
                  رنگ استفراغ زرد بود. خیلی بی‌حاله. چیکار باید بکنم؟
                </div>
              </div>
            </div>

            {/* Message 2 (Vet) */}
            <div className="flex flex-row-reverse gap-5">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/20">
                <Stethoscope className="size-6 text-primary" />
              </div>
              <div className="flex flex-col gap-2 items-end max-w-[85%]">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">۱۰:۳۵ صبح</span>
                  <span className="font-bold text-base text-gray-900 dark:text-gray-100">
                    شما
                  </span>
                </div>
                <div className="bg-primary text-primary-foreground p-5 rounded-3xl rounded-tl-none shadow-md text-base leading-7">
                  سلام. آیا اسهال هم داره؟ دمای بدنش رو چک کردید؟ لطفاً اگر عکس
                  یا ویدیویی از حالت تهوع یا مدفوعش دارید بفرستید.
                </div>
              </div>
            </div>

            {/* Message 3 (User with Image) */}
            <div className="flex gap-5">
              <div className="size-12 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 shadow-sm" />
              <div className="flex flex-col gap-2 max-w-[85%]">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-base text-gray-900 dark:text-gray-100">
                    علی رضایی
                  </span>
                  <span className="text-xs text-gray-400">۱۰:۴۰ صبح</span>
                </div>
                <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl rounded-tr-none shadow-sm text-base text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-700">
                  اسهال نداره ولی تب داره انگار. این عکسشه:
                  <div className="mt-4 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="bg-gray-100 dark:bg-gray-900 h-48 flex items-center justify-center text-gray-400 text-sm">
                      [ محل نمایش تصویر پیوست شده ]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="relative shadow-sm">
              <Textarea
                placeholder="پاسخ خود را بنویسید..."
                className="min-h-[100px] text-base resize-none pe-14 pt-4 ps-4 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 focus-visible:ring-1 focus-visible:ring-primary rounded-xl"
              />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 text-gray-400 hover:text-gray-600 hover:bg-gray-200/50"
                >
                  <Paperclip className="size-5" />
                </Button>
                <Button
                  size="icon"
                  className="size-9 bg-primary hover:bg-primary/90 shadow-sm"
                >
                  <Send className="size-4 rtl:-rotate-90" />{' '}
                  {/* Rotated Send Icon for RTL */}
                </Button>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <span className="text-xs text-gray-400 font-medium self-center ms-1">
                ارسال سریع:
              </span>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-8 rounded-full border-gray-300 dark:border-gray-700"
              >
                درخواست عکس
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-8 rounded-full border-gray-300 dark:border-gray-700"
              >
                درخواست آزمایش
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-8 rounded-full border-gray-300 dark:border-gray-700"
              >
                ارجاع به کلینیک
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
