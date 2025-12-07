import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  GraduationCap,
  MapPin,
  Star,
  Stethoscope,
  Video,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ClientVetProfilePage() {
  const { id } = useParams();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* 1. Back Button */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="gap-1 text-gray-500"
        >
          <Link to="/client/vets">
            <ArrowRight className="size-4" /> بازگشت به لیست
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN (Main Info) - Spans 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Hero Card */}
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-body p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="size-32 sm:size-40 rounded-2xl bg-gray-100 shrink-0 border-4 border-white dark:border-gray-900 shadow-sm overflow-hidden">
                <img
                  src="/media/avatars/300-1.png"
                  alt="Doctor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col items-center sm:items-start gap-2 grow">
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-1">
                  <Badge
                    variant="outline"
                    className="border-blue-200 bg-blue-50 text-blue-700"
                  >
                    متخصص داخلی
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-green-200 bg-green-50 text-green-700"
                  >
                    جراح بافت نرم
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 text-center sm:text-right">
                  دکتر رضا کمالی
                </h1>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <MapPin className="size-4" /> تهران، خیابان ولیعصر، نرسیده به
                  ونک
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <div className="flex flex-col items-center sm:items-start">
                    <div className="flex items-center gap-1 text-yellow-500 font-bold text-lg">
                      <Star className="size-5 fill-yellow-500" /> 4.8
                    </div>
                    <span className="text-xs text-gray-400">از ۱۲۴ نظر</span>
                  </div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />
                  <div className="flex flex-col items-center sm:items-start">
                    <span className="font-bold text-lg text-gray-900 dark:text-gray-100">
                      ۱۰+ سال
                    </span>
                    <span className="text-xs text-gray-400">سابقه کار</span>
                  </div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />
                  <div className="flex flex-col items-center sm:items-start">
                    <span className="font-bold text-lg text-gray-900 dark:text-gray-100">
                      ۱۲۰۰+
                    </span>
                    <span className="text-xs text-gray-400">ویزیت موفق</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details Tabs */}
          <Tabs defaultValue="about" className="w-full" dir="rtl">
            <TabsList className="w-full justify-start bg-transparent border-b border-gray-200 dark:border-gray-800 rounded-none p-0 h-auto">
              <TabsTrigger
                value="about"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-3 px-6 text-base"
              >
                درباره پزشک
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-3 px-6 text-base"
              >
                نظرات کاربران
              </TabsTrigger>
              <TabsTrigger
                value="schedule"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-3 px-6 text-base"
              >
                برنامه کاری
              </TabsTrigger>
            </TabsList>

            {/* About Content */}
            <TabsContent
              value="about"
              className="py-6 space-y-6 animate-in fade-in slide-in-from-top-2"
            >
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <GraduationCap className="size-5 text-primary" />
                  بیوگرافی و تحصیلات
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                  دکتر رضا کمالی فارغ‌التحصیل دکترای عمومی دامپزشکی از دانشگاه
                  تهران در سال ۱۳۹۰ و دارای بورد تخصصی جراحی بافت نرم هستند.
                  ایشان با بیش از ۱۰ سال سابقه کار در کلینیک‌های معتبر تهران،
                  تجربه فراوانی در زمینه درمان بیماری‌های داخلی سگ و گربه دارند.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <Award className="size-5 text-primary" />
                  تخصص‌ها و خدمات
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'جراحی عقیم‌سازی',
                    'جراحی بافت نرم',
                    'دندانپزشکی',
                    'چکاپ و واکسیناسیون',
                    'درمان‌های پوستی',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Reviews Content (Simple List) */}
            <TabsContent
              value="reviews"
              className="py-6 space-y-4 animate-in fade-in slide-in-from-top-2"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="card border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/20"
                >
                  <div className="card-body p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <div className="font-bold text-gray-900 dark:text-gray-100">
                          سارا محمدی
                        </div>
                        <div className="flex text-yellow-500">
                          <Star className="size-3 fill-yellow-500" />
                          <Star className="size-3 fill-yellow-500" />
                          <Star className="size-3 fill-yellow-500" />
                          <Star className="size-3 fill-yellow-500" />
                          <Star className="size-3 fill-gray-300" />
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">۲ روز پیش</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      تشخیصشون عالی بود و خیلی با حوصله برخورد کردن. ممنونم از
                      آقای دکتر.
                    </p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                مشاهده همه نظرات
              </Button>
            </TabsContent>

            {/* Schedule Tab */}
            <TabsContent
              value="schedule"
              className="py-6 animate-in fade-in slide-in-from-top-2"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-white dark:bg-gray-900">
                  <span className="text-gray-500 text-xs block mb-1">
                    شنبه تا چهارشنبه
                  </span>
                  <span className="font-bold block">۱۰:۰۰ الی ۲۰:۰۰</span>
                </div>
                <div className="p-4 rounded-xl border bg-white dark:bg-gray-900">
                  <span className="text-gray-500 text-xs block mb-1">
                    پنج‌شنبه
                  </span>
                  <span className="font-bold block">۱۰:۰۰ الی ۱۴:۰۰</span>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* RIGHT COLUMN (Sticky Sidebar: Actions) - Spans 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="card border border-gray-200 dark:border-gray-800 shadow-lg top-24">
            <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">
                درخواست خدمت
              </h3>
            </div>
            <div className="card-body p-6 flex flex-col gap-4">
              {/* Online Visit Option */}
              <div className="flex flex-col gap-3 p-4 rounded-xl border border-blue-100 bg-blue-50/50 dark:bg-blue-900/10 dark:border-blue-900/20">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Video className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900 dark:text-gray-100">
                      ویزیت آنلاین
                    </span>
                    <span className="text-xs text-gray-500">
                      مشاوره تصویری / متنی
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm mt-1">
                  <span className="text-gray-500">اولین نوبت:</span>
                  <span className="font-bold text-green-600">همین الان</span>
                </div>
                <Button
                  className="w-full gap-2 bg-blue-600 hover:bg-blue-700"
                  asChild
                >
                  <Link to="/client/online-visit/new">درخواست مشاوره فوری</Link>
                </Button>
              </div>

              {/* In-Person Option */}
              <div className="flex flex-col gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center">
                    <Stethoscope className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900 dark:text-gray-100">
                      نوبت حضوری
                    </span>
                    <span className="text-xs text-gray-500">مراجعه به مطب</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm mt-1">
                  <span className="text-gray-500">اولین نوبت:</span>
                  <span className="font-bold text-gray-700 dark:text-gray-300">
                    فردا، ۱۶:۳۰
                  </span>
                </div>
                <Button variant="outline" className="w-full gap-2" asChild>
                  <Link to="/client/appointments/new">
                    <Calendar className="size-4" />
                    رزرو نوبت مطب
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Info Widget */}
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-body p-6 space-y-4">
              <h4 className="font-bold text-sm text-gray-500 uppercase">
                اطلاعات تماس
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 text-gray-400" />
                  <span>
                    تهران، خیابان ولیعصر، نرسیده به میدان ونک، کوچه ۱۲، پلاک ۴
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="size-4 text-gray-400" />
                  <span>شنبه تا پنج‌شنبه (۱۰ الی ۲۰)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
