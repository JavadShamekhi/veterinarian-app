import {
  Bell,
  Globe,
  Lock,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch'; // Your fixed Switch component

// ==========================================
// 1. SECURITY SETTINGS (Password)
// ==========================================
const SecuritySettingsCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <ShieldCheck className="size-5 text-primary" />
          امنیت حساب کاربری
        </h3>
      </div>
      <div className="card-body p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
        </div>

        <div className="flex justify-end">
          <Button variant="outline" size="sm" className="gap-2">
            <Lock className="size-4" />
            تغییر رمز عبور
          </Button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. NOTIFICATION SETTINGS
// ==========================================
const NotificationSettingsCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Bell className="size-5 text-orange-500" />
          تنظیمات اعلان‌ها
        </h3>
      </div>
      <div className="card-body p-6 space-y-6">
        {/* SMS */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
              <Smartphone className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                یادآوری پیامکی (SMS)
              </span>
              <span className="text-xs text-gray-500">
                دریافت پیامک یادآوری ۲۴ ساعت قبل از نوبت.
              </span>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <Separator className="bg-gray-100 dark:bg-gray-800" />

        {/* Email */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
              <Mail className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                ایمیل‌های اطلاع‌رسانی
              </span>
              <span className="text-xs text-gray-500">
                دریافت فاکتورها و نتایج آزمایش از طریق ایمیل.
              </span>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <Separator className="bg-gray-100 dark:bg-gray-800" />

        {/* Push */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
              <Bell className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نوتیفیکیشن برنامه
              </span>
              <span className="text-xs text-gray-500">
                هشدار هنگام پاسخ پزشک به تیکت‌ها.
              </span>
            </div>
          </div>
          <Switch defaultChecked />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. GENERAL PREFERENCES
// ==========================================
const GeneralSettingsCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Globe className="size-5 text-blue-600" />
          تنظیمات عمومی
        </h3>
      </div>
      <div className="card-body p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>زبان برنامه</Label>
          <Select defaultValue="fa">
            <SelectTrigger className="w-full text-right">
              <SelectValue placeholder="انتخاب زبان" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fa">فارسی (Persian)</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>واحد پول نمایش داده شده</Label>
          <Select defaultValue="toman">
            <SelectTrigger className="w-full text-right">
              <SelectValue placeholder="انتخاب واحد" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="toman">تومان (Toman)</SelectItem>
              <SelectItem value="rial">ریال (Rial)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>تم برنامه</Label>
          <Select defaultValue="system">
            <SelectTrigger className="w-full text-right">
              <SelectValue placeholder="انتخاب تم" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">روشن (Light)</SelectItem>
              <SelectItem value="dark">تاریک (Dark)</SelectItem>
              <SelectItem value="system">سیستم (System)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. DANGER ZONE
// ==========================================
const DangerZoneCard = () => {
  return (
    <div className="card border border-red-200 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/10">
      <div className="card-body p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-red-600 dark:text-red-400">
            منطقه خطر
          </h3>
          <p className="text-sm text-red-600/70 dark:text-red-400/70">
            خروج از حساب کاربری یا حذف دائمی اکانت.
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-red-200 text-red-600 hover:bg-red-100 hover:text-red-700 gap-2"
          >
            <LogOut className="size-4" />
            خروج
          </Button>
          <Button variant="destructive" className="gap-2">
            <Trash2 className="size-4" />
            حذف حساب
          </Button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE WRAPPER
// ==========================================
export default function ClientSettingsPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          تنظیمات
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت رمز عبور، اعلان‌ها و تنظیمات شخصی.
        </p>
      </div>

      <SecuritySettingsCard />

      <NotificationSettingsCard />

      <GeneralSettingsCard />

      <DangerZoneCard />

      {/* Global Save Button */}
      <div className="flex justify-end pt-4 sticky bottom-4 z-10">
        <Button size="lg" className="gap-2 px-8 shadow-xl">
          <Save className="size-5" />
          ذخیره همه تغییرات
        </Button>
      </div>
    </div>
  );
}
