import { useState } from 'react';
import {
  Briefcase,
  Camera,
  Edit2,
  Home,
  Lock,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// ==========================================
// 1. PERSONAL INFO TAB
// ==========================================
const PersonalInfoView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <User className="size-5 text-primary" />
          اطلاعات هویتی
        </h3>
      </div>
      <div className="card-body p-6 flex flex-col gap-8">
        {/* Avatar */}
        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer">
            <div className="size-24 rounded-full border-4 border-white dark:border-gray-900 shadow-sm overflow-hidden bg-gray-100">
              <img
                src="/media/avatars/300-1.png"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
              <Camera className="size-6" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              تصویر پروفایل
            </h4>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs">
                تغییر عکس
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-xs text-red-500 hover:text-red-600"
              >
                حذف
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>نام</Label>
            <Input defaultValue="علی" className="text-right" />
          </div>
          <div className="space-y-2">
            <Label>نام خانوادگی</Label>
            <Input defaultValue="رضایی" className="text-right" />
          </div>
          <div className="space-y-2">
            <Label>شماره موبایل</Label>
            <div className="relative">
              <Phone className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                defaultValue="09121112233"
                className="pr-10 font-mono text-left"
                disabled
              />
              <Badge
                variant="outline"
                className="absolute left-3 top-2.5 bg-green-50 text-green-700 border-green-200"
              >
                تایید شده
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <Label>ایمیل</Label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                defaultValue="ali.rezaei@example.com"
                className="pr-10 font-mono text-left"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button className="gap-2">
            <Save className="size-4" />
            ذخیره تغییرات
          </Button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. ADDRESSES TAB
// ==========================================
const AddressesView = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-gray-900 dark:text-gray-100">
            آدرس‌های ذخیره شده
          </h3>
          <p className="text-sm text-gray-500">
            جهت ویزیت حضوری در محل یا دریافت محصولات.
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Plus className="size-4" />
          افزودن آدرس جدید
        </Button>
      </div>

      {/* Address List */}
      <div className="grid grid-cols-1 gap-4">
        {/* Item 1 */}
        <div className="card border border-gray-200 dark:border-gray-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center shrink-0">
              <Home className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900 dark:text-gray-100">
                  منزل
                </span>
                <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-100">
                  پیش‌فرض
                </Badge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                تهران، سعادت آباد، میدان کاج، خیابان سرو شرقی، پلاک ۱۰، واحد ۴
              </p>
              <span className="text-xs text-gray-400 font-mono mt-1">
                کد پستی: ۱۹۹۸۷۵۴۳۲۱
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-gray-400 hover:text-primary"
            >
              <Edit2 className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-gray-400 hover:text-red-500"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>

        {/* Item 2 */}
        <div className="card border border-gray-200 dark:border-gray-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 opacity-80 hover:opacity-100 transition-opacity">
          <div className="flex items-start gap-4">
            <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center shrink-0">
              <Briefcase className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-gray-900 dark:text-gray-100">
                محل کار
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                تهران، خیابان ولیعصر، برج فناوری، طبقه ۵
              </p>
              <span className="text-xs text-gray-400 font-mono mt-1">
                کد پستی: ۱۵۴۳۲۱۱۱۱۱
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-gray-400 hover:text-primary"
            >
              <Edit2 className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-gray-400 hover:text-red-500"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. SECURITY & PRIVACY TAB
// ==========================================
const SecurityView = () => {
  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Password Section */}
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Lock className="size-5 text-orange-500" />
            تغییر رمز عبور
          </h3>
        </div>
        <div className="card-body p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label>رمز عبور فعلی</Label>
            <Input
              type="password"
              placeholder="********"
              className="font-mono text-left"
            />
          </div>
          <div className="space-y-2">
            <Label>رمز عبور جدید</Label>
            <Input
              type="password"
              placeholder="********"
              className="font-mono text-left"
            />
          </div>
          <div className="space-y-2">
            <Label>تکرار رمز جدید</Label>
            <Input
              type="password"
              placeholder="********"
              className="font-mono text-left"
            />
          </div>
          <div className="md:col-span-3 flex justify-end">
            <Button variant="outline" size="sm">
              بروزرسانی رمز
            </Button>
          </div>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Shield className="size-5 text-blue-600" />
            حریم خصوصی
          </h3>
        </div>
        <div className="card-body p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                اشتراک‌گذاری پرونده پزشکی
              </span>
              <span className="text-xs text-gray-500">
                اجازه دسترسی دامپزشکان به سوابق پزشکی پت‌های من.
              </span>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نمایش شماره تماس به دامپزشک
              </span>
              <span className="text-xs text-gray-500">
                نمایش شماره موبایل هنگام رزرو نوبت برای تماس ضروری.
              </span>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                دریافت خبرنامه
              </span>
              <span className="text-xs text-gray-500">
                ارسال مقالات آموزشی و تخفیف‌ها به ایمیل.
              </span>
            </div>
            <Switch />
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE
// ==========================================
export default function ClientProfilePage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          پروفایل کاربری
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت اطلاعات شخصی، آدرس‌ها و تنظیمات امنیتی.
        </p>
      </div>

      <Tabs defaultValue="info" className="w-full" dir="rtl">
        <TabsList className="grid w-full md:w-[600px] grid-cols-3 mb-6 bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="info" className="gap-2">
            <User className="size-4" /> اطلاعات کاربری
          </TabsTrigger>
          <TabsTrigger value="address" className="gap-2">
            <MapPin className="size-4" /> آدرس‌ها
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="size-4" /> امنیت و حریم خصوصی
          </TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <PersonalInfoView />
        </TabsContent>

        <TabsContent value="address">
          <AddressesView />
        </TabsContent>

        <TabsContent value="security">
          <SecurityView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
