import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  Edit,
  FileText,
  History,
  Stethoscope,
  Syringe,
  Trash2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ClientPetDetailPage() {
  const { id } = useParams();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* 1. Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/client/pets">
              <ArrowRight className="size-5 text-gray-500" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              پرونده پزشکی جسی
              <Badge
                variant="outline"
                className="border-green-200 text-green-700 bg-green-50"
              >
                فعال
              </Badge>
            </h1>
            <span className="text-xs text-gray-500">ID: #{id || '101'}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Edit className="size-4" />
            ویرایش
          </Button>

          {/* Archive Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 gap-2"
              >
                <Trash2 className="size-4" />
                آرشیو
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>آیا مطمئن هستید؟</DialogTitle>
                <DialogDescription>
                  با آرشیو کردن، این پت از لیست فعال شما حذف می‌شود اما سوابق آن
                  باقی می‌ماند.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">انصراف</Button>
                </DialogClose>
                <Button variant="destructive">بله، آرشیو شود</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 2. Sidebar: General Info */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-body p-6 flex flex-col items-center text-center gap-4">
              <div className="size-28 rounded-3xl bg-orange-100 flex items-center justify-center text-4xl shadow-inner text-orange-600">
                🐕
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  جسی
                </h2>
                <span className="text-sm text-gray-500">سگ • گلدن رتریور</span>
              </div>

              <Separator className="my-2" />

              <div className="w-full grid grid-cols-2 gap-4 text-sm">
                <div className="flex flex-col items-start gap-1 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <span className="text-xs text-gray-400">سن</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">
                    ۳ سال
                  </span>
                </div>
                <div className="flex flex-col items-start gap-1 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <span className="text-xs text-gray-400">جنسیت</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">
                    نر (عقیم)
                  </span>
                </div>
                <div className="flex flex-col items-start gap-1 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <span className="text-xs text-gray-400">وزن</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">
                    ۲۸ kg
                  </span>
                </div>
                <div className="flex flex-col items-start gap-1 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <span className="text-xs text-gray-400">شماره میکروچیپ</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200 font-mono">
                    9821...441
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Main Content: Tabs */}
        <div className="lg:col-span-8">
          <Tabs defaultValue="medical" className="w-full" dir="rtl">
            <TabsList className="w-full justify-start bg-gray-100 dark:bg-gray-800 p-1 mb-6">
              <TabsTrigger
                value="medical"
                className="gap-2 flex-1 md:flex-none"
              >
                <FileText className="size-4" /> اطلاعات پزشکی
              </TabsTrigger>
              <TabsTrigger
                value="vaccine"
                className="gap-2 flex-1 md:flex-none"
              >
                <Syringe className="size-4" /> واکسیناسیون
              </TabsTrigger>
              <TabsTrigger value="visits" className="gap-2 flex-1 md:flex-none">
                <History className="size-4" /> تاریخچه ویزیت
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: Medical Info */}
            <TabsContent value="medical" className="flex flex-col gap-6">
              {/* Alerts Card */}
              <div className="card border-l-4 border-l-red-500 bg-red-50 dark:bg-red-900/10 border-y border-r border-gray-200 dark:border-gray-800">
                <div className="card-body p-5 flex gap-4">
                  <AlertCircle className="size-6 text-red-600 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-red-700 dark:text-red-400">
                      موارد حساس و آلرژی
                    </h3>
                    <ul className="list-disc list-inside text-sm text-red-600/80 dark:text-red-300 space-y-1 mt-1">
                      <li>حساسیت شدید به پنی‌سیلین</li>
                      <li>حساسیت فصلی (گرده گل) در بهار</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* History Card */}
              <div className="card border border-gray-200 dark:border-gray-800">
                <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                  <h3 className="card-title font-bold text-gray-900 dark:text-gray-100">
                    بیماری‌های زمینه‌ای و سوابق جراحی
                  </h3>
                </div>
                <div className="card-body p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 size-2 rounded-full bg-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 dark:text-gray-200">
                        جراحی عقیم‌سازی
                      </span>
                      <span className="text-xs text-gray-500">
                        دی ۱۴۰۱ - دکتر کمالی (موفقیت‌آمیز)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 size-2 rounded-full bg-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 dark:text-gray-200">
                        مشکل خفیف مفصل ران (Hip Dysplasia)
                      </span>
                      <span className="text-xs text-gray-500">
                        تحت کنترل با مکمل گلوکزامین
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: Vaccinations */}
            <TabsContent value="vaccine">
              <div className="card border border-gray-200 dark:border-gray-800">
                <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                  <h3 className="card-title font-bold">جدول واکسیناسیون</h3>
                  <Button size="sm" variant="outline" className="text-xs h-8">
                    افزودن دستی
                  </Button>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table w-full align-middle">
                      <thead className="bg-gray-50 dark:bg-gray-900/50 text-xs text-gray-500">
                        <tr>
                          <th className="px-6 py-3 text-start">نام واکسن</th>
                          <th className="px-6 py-3 text-center">تاریخ تزریق</th>
                          <th className="px-6 py-3 text-center">یادآور بعدی</th>
                          <th className="px-6 py-3 text-end">وضعیت</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        <tr>
                          <td className="px-6 py-4 font-bold text-gray-800 dark:text-gray-200">
                            هاری (Rabies)
                          </td>
                          <td className="px-6 py-4 text-center text-sm text-gray-500">
                            ۱۰ خرداد ۱۴۰۳
                          </td>
                          <td className="px-6 py-4 text-center text-sm font-bold text-primary">
                            ۱۰ خرداد ۱۴۰۴
                          </td>
                          <td className="px-6 py-4 text-end">
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none shadow-none">
                              تکمیل شده
                            </Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 font-bold text-gray-800 dark:text-gray-200">
                            چندگانه (DHPP)
                          </td>
                          <td className="px-6 py-4 text-center text-sm text-gray-500">
                            ۱۵ اردیبهشت ۱۴۰۳
                          </td>
                          <td className="px-6 py-4 text-center text-sm font-bold text-primary">
                            ۱۵ اردیبهشت ۱۴۰۴
                          </td>
                          <td className="px-6 py-4 text-end">
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none shadow-none">
                              تکمیل شده
                            </Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: Visit History */}
            <TabsContent value="visits">
              <div className="flex flex-col gap-4">
                {/* Item 1 */}
                <div className="card border border-gray-200 dark:border-gray-800 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                      <Stethoscope className="size-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-gray-900 dark:text-gray-100">
                        ویزیت آنلاین (مشکل گوارشی)
                      </span>
                      <span className="text-xs text-gray-500">
                        دکتر رضا کمالی
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex flex-col items-end gap-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" /> ۱۰ مهر ۱۴۰۳
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" /> ۱۶:۳۰
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      نسخه
                    </Button>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="card border border-gray-200 dark:border-gray-800 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Stethoscope className="size-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-gray-900 dark:text-gray-100">
                        چکاپ حضوری سالانه
                      </span>
                      <span className="text-xs text-gray-500">
                        کلینیک دامپزشکی مهر
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex flex-col items-end gap-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" /> ۱۵ خرداد ۱۴۰۳
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" /> ۱۰:۰۰
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      فاکتور
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
