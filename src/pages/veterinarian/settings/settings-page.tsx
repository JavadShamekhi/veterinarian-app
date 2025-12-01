import { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Globe,
  Lock,
  Mail,
  Power,
  Save,
  ShieldCheck,
  Smartphone,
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
import { Switch } from '@/components/ui/switch';

// ==========================================
// 1. AVAILABILITY STATUS (Top Priority)
// ==========================================
const AvailabilityCard = () => {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <div
      className={`card border transition-all ${isOnline ? 'border-green-200 bg-green-50 dark:bg-green-900/10 dark:border-green-900' : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900'}`}
    >
      <div className="card-body p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className={`size-14 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOnline ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : 'bg-gray-200 text-gray-400 dark:bg-gray-800'}`}
          >
            <Power className="size-7" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              وضعیت مشاوره فوری:{' '}
              {isOnline ? (
                <span className="text-green-600">آنلاین</span>
              ) : (
                <span className="text-gray-500">آفلاین</span>
              )}
            </h3>
            <p className="text-sm text-gray-500">
              {isOnline
                ? 'شما در لیست پزشکان آنلاین نمایش داده می‌شوید و کاربران می‌توانند درخواست فوری ارسال کنند.'
                : 'شما در حال حاضر برای مشاوره فوری در دسترس نیستید.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`text-sm font-bold ${!isOnline ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400'}`}
          >
            آفلاین
          </span>
          <Switch
            checked={isOnline}
            onCheckedChange={setIsOnline}
            className="data-[state=checked]:bg-green-500"
            size="lg"
          />
          <span
            className={`text-sm font-bold ${isOnline ? 'text-green-600' : 'text-gray-400'}`}
          >
            آنلاین
          </span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. ACCOUNT SETTINGS
// ==========================================
const AccountSettingsCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <ShieldCheck className="size-5 text-primary" />
          امنیت و اطلاعات ورود
        </h3>
      </div>
      <div className="card-body p-6 grid gap-6">
        {/* Contact Info Change */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>شماره موبایل</Label>
            <div className="relative">
              <Smartphone className="absolute right-3 top-3 size-4 text-gray-400" />
              <Input
                defaultValue="09123456789"
                className="pr-10 text-right font-mono"
              />
              <div className="absolute left-3 top-2.5">
                <span className="flex items-center gap-1 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                  <CheckCircle2 className="size-3" /> تایید شده
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>ایمیل</Label>
            <div className="relative">
              <Mail className="absolute right-3 top-3 size-4 text-gray-400" />
              <Input
                defaultValue="vet@example.com"
                className="pr-10 text-right font-mono"
              />
            </div>
          </div>
        </div>

        <Separator className="bg-gray-100 dark:bg-gray-800" />

        {/* Password Change */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm text-gray-800 dark:text-gray-200">
            تغییر رمز عبور
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>رمز عبور فعلی</Label>
              <Input
                type="password"
                placeholder="********"
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label>رمز عبور جدید</Label>
              <Input
                type="password"
                placeholder="********"
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label>تکرار رمز جدید</Label>
              <Input
                type="password"
                placeholder="********"
                className="font-mono"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" size="sm" className="gap-2">
              <Lock className="size-3" />
              بروزرسانی رمز عبور
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. NOTIFICATION SETTINGS
// ==========================================
const NotificationSettingsCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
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
                پیامک (SMS)
              </span>
              <span className="text-xs text-gray-500">
                دریافت پیامک هنگام رزرو نوبت جدید.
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
                ایمیل
              </span>
              <span className="text-xs text-gray-500">
                ارسال صورتحساب‌های مالی و خبرنامه.
              </span>
            </div>
          </div>
          <Switch />
        </div>

        <Separator className="bg-gray-100 dark:bg-gray-800" />

        {/* Push Notification */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
              <Bell className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نوتیفیکیشن پنل
              </span>
              <span className="text-xs text-gray-500">
                هشدار صوتی هنگام دریافت تیکت مشاوره فوری.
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
// 4. PREFERENCES (Language/Currency)
// ==========================================
const PreferencesCard = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <Globe className="size-5 text-blue-600" />
          تنظیمات عمومی
        </h3>
      </div>
      <div className="card-body p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>زبان پنل</Label>
          <Select defaultValue="fa">
            <SelectTrigger className="w-full text-right">
              <SelectValue placeholder="انتخاب زبان" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fa">فارسی (Persian)</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>واحد پول</Label>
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
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE WRAPPER
// ==========================================
export function VeterinarianSettingsPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          تنظیمات حساب کاربری
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت امنیت، روش‌های اطلاع‌رسانی و تنظیمات شخصی.
        </p>
      </div>

      {/* 1. Availability (Most Important) */}
      <AvailabilityCard />

      {/* 2. Account & Security */}
      <AccountSettingsCard />

      {/* 3. Notifications */}
      <NotificationSettingsCard />

      {/* 4. Preferences */}
      <PreferencesCard />

      {/* Global Save Button */}
      <div className="flex justify-end pt-4">
        <Button size="lg" className="gap-2 px-8">
          <Save className="size-5" />
          ذخیره همه تغییرات
        </Button>
      </div>
    </div>
  );
}
