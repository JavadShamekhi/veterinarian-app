import {
  Award,
  Briefcase,
  Camera,
  Eye,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Save,
  UploadCloud,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

// ==========================================
// 1. PERSONAL INFO TAB
// ==========================================
const PersonalInfoView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <User className="size-5 text-primary" />
          اطلاعات هویتی و تماس
        </h3>
      </div>
      <div className="card-body p-6 flex flex-col gap-8">
        {/* Avatar Section */}
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="size-24 rounded-full bg-gray-100 dark:bg-gray-800 border-4 border-white dark:border-gray-900 shadow-sm flex items-center justify-center overflow-hidden">
              <img
                src="/media/avatars/300-2.png"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-md hover:bg-primary/90 transition-all">
              <Camera className="size-4" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              تصویر پروفایل
            </h4>
            <p className="text-xs text-gray-500">
              فرمت‌های مجاز: png, jpg, jpeg. حداکثر ۲ مگابایت.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>نام</Label>
            <Input defaultValue="دکتر رضا" />
          </div>
          <div className="space-y-2">
            <Label>نام خانوادگی</Label>
            <Input defaultValue="کمالی" />
          </div>
          <div className="space-y-2">
            <Label>شماره نظام دامپزشکی</Label>
            <Input
              defaultValue="987654321"
              className="bg-gray-50 dark:bg-gray-900"
            />
            <p className="text-[10px] text-gray-500">
              این شماره جهت تایید هویت شما استفاده می‌شود.
            </p>
          </div>
          <div className="space-y-2">
            <Label>کد ملی</Label>
            <Input defaultValue="0012345678" />
          </div>

          {/* Phone Input: Icon on Right (Start), Text padding on Right */}
          <div className="space-y-2">
            <Label>شماره تماس (همراه)</Label>
            <div className="relative">
              {/* In RTL, right-3 puts icon at the Start */}
              <Phone className="absolute right-3 top-3 size-4 text-gray-400" />
              {/* pr-10 adds padding to the Right to avoid overlap */}
              <Input defaultValue="09123456789" className="pr-10 font-mono" />
            </div>
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <Label>آدرس ایمیل</Label>
            <div className="relative">
              <Mail className="absolute right-3 top-3 size-4 text-gray-400" />
              <Input
                defaultValue="dr.kamali@example.com"
                className="pr-10 font-mono"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="card-footer p-6 pt-0 flex justify-center">
        <Button className="gap-2">
          <Save className="size-4" /> ذخیره اطلاعات
        </Button>
      </div>
    </div>
  );
};

// ==========================================
// 2. PROFESSIONAL INFO TAB
// ==========================================
const ProfessionalInfoView = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
            <Briefcase className="size-5 text-blue-600" />
            تخصص‌ها و سوابق
          </h3>
        </div>
        <div className="card-body p-6 space-y-6">
          {/* Specialties */}
          <div className="space-y-3">
            <Label>تخصص‌ها (حیوانات تحت پوشش)</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="badge badge-primary px-3 py-1.5 gap-2 rounded-md">
                سگ <button className="hover:text-white/80">×</button>
              </span>
              <span className="badge badge-primary px-3 py-1.5 gap-2 rounded-md">
                گربه <button className="hover:text-white/80">×</button>
              </span>
              <span className="badge badge-primary px-3 py-1.5 gap-2 rounded-md">
                پرندگان زینتی <button className="hover:text-white/80">×</button>
              </span>
            </div>
            <Input placeholder="تخصص جدید را تایپ کنید و اینتر بزنید..." />
          </div>

          {/* Bio / Experience */}
          <div className="space-y-2">
            <Label>بیوگرافی و سوابق کاری</Label>
            <Textarea
              className="min-h-[120px] resize-none"
              placeholder="درباره سوابق تحصیلی، دانشگاه محل تحصیل و تجربیات خود بنویسید..."
              defaultValue="فارغ‌التحصیل دانشگاه تهران با ۱۰ سال سابقه کار در زمینه حیوانات خانگی..."
            />
          </div>
        </div>
      </div>

      {/* Certificates Upload */}
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
            <Award className="size-5 text-orange-500" />
            مدارک و گواهی‌ها
          </h3>
        </div>
        <div className="card-body p-6">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer group">
            <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <UploadCloud className="size-6" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              آپلود مدارک
            </h4>
            <p className="text-sm text-gray-500 mt-1 mb-4">
              تصویر پروانه نظام دامپزشکی یا گواهی‌های تخصصی خود را اینجا رها
              کنید.
            </p>
            <Button variant="outline" size="sm">
              انتخاب فایل
            </Button>
          </div>

          {/* Uploaded Files List */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
              <div className="flex items-center gap-3">
                <FileText className="size-5 text-gray-400" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-200 dir-ltr">
                    License_Doc_1403.pdf
                  </span>
                  <span className="text-xs text-gray-500">
                    2.4 MB • آپلود شده
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                حذف
              </Button>
            </div>
          </div>
        </div>
        <div className="card-footer p-6 pt-0 flex justify-center">
          <Button className="gap-2">
            <Save className="size-4" /> ذخیره سوابق
          </Button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. WORKPLACE INFO TAB
// ==========================================
const WorkplaceInfoView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <MapPin className="size-5 text-red-500" />
          اطلاعات مطب / کلینیک
        </h3>
      </div>
      <div className="card-body p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>نام کلینیک / بیمارستان</Label>
            <Input defaultValue="کلینیک دامپزشکی مهر" />
          </div>
          <div className="space-y-2">
            <Label>شماره تماس محل کار</Label>
            <div className="relative">
              <Phone className="absolute right-3 top-3 size-4 text-gray-400" />
              <Input defaultValue="021-88888888" className="pr-10 font-mono" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>آدرس دقیق</Label>
            <Textarea
              className="min-h-[100px]"
              defaultValue="تهران، خیابان ولیعصر، نرسیده به میدان ونک، کوچه..."
            />
          </div>
          <div className="space-y-2">
            <Label>کد پستی</Label>
            <Input className="w-1/2 font-mono" />
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="flex flex-col gap-2">
          <Label>موقعیت روی نقشه</Label>
          <div className="grow min-h-[300px] bg-gray-200 dark:bg-gray-800 rounded-xl flex items-center justify-center border border-gray-300 dark:border-gray-700 relative overflow-hidden group cursor-pointer">
            {/* Visual placeholder for Map */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center"></div>
            <div className="z-10 flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400">
              <MapPin className="size-10 text-red-500 animate-bounce" />
              <span className="font-bold">انتخاب موقعیت روی نقشه</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            با کلیک روی نقشه، لوکیشن دقیق مطب را مشخص کنید.
          </p>
        </div>
      </div>
      <div className="card-footer p-6 pt-0 flex justify-center">
        <Button className="gap-2">
          <Save className="size-4" /> ذخیره آدرس
        </Button>
      </div>
    </div>
  );
};

// ==========================================
// 4. SETTINGS VIEW (PUBLIC DISPLAY)
// ==========================================
const SettingsView = () => {
  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <Globe className="size-5 text-green-600" />
          تنظیمات نمایش عمومی
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          مشخص کنید کدام اطلاعات برای کاربران عادی قابل مشاهده باشد.
        </p>
      </div>
      <div className="card-body p-6 space-y-6">
        <div className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700">
              <Phone className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نمایش شماره تماس همراه
              </span>
              <span className="text-xs text-gray-500">
                شماره موبایل شخصی شما در پروفایل عمومی نمایش داده شود؟
              </span>
            </div>
          </div>
          {/* Using Switch with physical Left/Right classes fix */}
          <Switch />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700">
              <Mail className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نمایش ایمیل
              </span>
              <span className="text-xs text-gray-500">
                آدرس ایمیل برای کاربران نمایش داده شود؟
              </span>
            </div>
          </div>
          <Switch />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700">
              <MapPin className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                نمایش آدرس دقیق
              </span>
              <span className="text-xs text-gray-500">
                اگر خاموش باشد، فقط نام شهر و محله نمایش داده می‌شود.
              </span>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-4">
            <div className="size-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700">
              <Eye className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5 justify-center">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                وضعیت در دسترس بودن
              </span>
              <span className="text-xs text-gray-500">
                نمایش وضعیت «آنلاین» یا «مشغول» در لیست پزشکان.
              </span>
            </div>
          </div>
          <Switch defaultChecked />
        </div>
      </div>
      <div className="card-footer p-6 pt-0 flex justify-center">
        <Button className="gap-2">
          <Save className="size-4" /> ذخیره تنظیمات
        </Button>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================
export function VeterinarianProfilePage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          پروفایل و اطلاعات کاربری
        </h1>
        <p className="text-sm text-gray-500">
          اطلاعات این بخش در پروفایل عمومی شما برای صاحبان پت نمایش داده می‌شود.
        </p>
      </div>

      <Tabs defaultValue="personal" className="w-full">
        {/* Scrollable Tabs for Mobile - Direction is Auto/RTL */}
        <div className="overflow-x-auto pb-2 mb-4">
          <TabsList className="inline-flex w-auto min-w-full md:w-full md:grid md:grid-cols-4 bg-gray-100 dark:bg-gray-800 h-12 p-1">
            <TabsTrigger
              value="personal"
              className="gap-2 h-full text-xs sm:text-sm"
            >
              <User className="size-4" /> اطلاعات شخصی
            </TabsTrigger>
            <TabsTrigger
              value="professional"
              className="gap-2 h-full text-xs sm:text-sm"
            >
              <Briefcase className="size-4" /> تخصص و مدارک
            </TabsTrigger>
            <TabsTrigger
              value="workplace"
              className="gap-2 h-full text-xs sm:text-sm"
            >
              <MapPin className="size-4" /> محل کار
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="gap-2 h-full text-xs sm:text-sm"
            >
              <Globe className="size-4" /> نمایش عمومی
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="personal">
          <PersonalInfoView />
        </TabsContent>
        <TabsContent value="professional">
          <ProfessionalInfoView />
        </TabsContent>
        <TabsContent value="workplace">
          <WorkplaceInfoView />
        </TabsContent>
        <TabsContent value="settings">
          <SettingsView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
