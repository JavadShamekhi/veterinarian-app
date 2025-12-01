import { useState } from 'react';
import {
  DollarSign,
  FileSearch,
  MapPin,
  Plus,
  Save,
  Tag,
  Trash2,
  Video,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch'; // Your fixed Switch component

// Helper to format numbers with commas (e.g. 100000 -> 100,000)
const formatPrice = (value: string) => {
  return value.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// ==========================================
// COMPONENT 1: SERVICE PRICING
// ==========================================
const ServicePricingSection = () => {
  // Mock Data State
  const [services, setServices] = useState([
    {
      id: 'online',
      title: 'ویزیت آنلاین (تصویری/چت)',
      icon: Video,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
      price: '150,000',
      active: true,
      desc: 'مشاوره ۳۰ دقیقه‌ای از طریق تماس تصویری یا چت متنی.',
    },
    {
      id: 'in-person',
      title: 'ویزیت حضوری (در مطب)',
      icon: MapPin,
      color: 'text-green-500 bg-green-50 dark:bg-green-900/20',
      price: '350,000',
      active: true,
      desc: 'معاینه فیزیکی پت در محل کلینیک.',
    },
    {
      id: 'urgent',
      title: 'مشاوره فوری (اورژانسی)',
      icon: Zap,
      color: 'text-orange-500 bg-orange-50 dark:bg-orange-900/20',
      price: '250,000',
      active: false,
      desc: 'پاسخگویی سریع زیر ۱۰ دقیقه برای موارد حیاتی.',
    },
    {
      id: 'lab',
      title: 'تفسیر آزمایش',
      icon: FileSearch,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20',
      price: '100,000',
      active: true,
      desc: 'بررسی و تحلیل نتایج آزمایشگاهی ارسالی کاربر.',
    },
  ]);

  const handlePriceChange = (id: string, val: string) => {
    const newServices = services.map((s) =>
      s.id === id ? { ...s, price: formatPrice(val) } : s,
    );
    setServices(newServices);
  };

  const toggleService = (id: string) => {
    const newServices = services.map((s) =>
      s.id === id ? { ...s, active: !s.active } : s,
    );
    setServices(newServices);
  };

  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <DollarSign className="size-5 text-primary" />
          مدیریت خدمات و تعرفه‌ها
        </h3>
        <Button size="sm" className="gap-2">
          <Save className="size-4" /> ذخیره قیمت‌ها
        </Button>
      </div>

      <div className="card-body p-6 grid gap-6">
        {services.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col md:flex-row gap-4 items-start md:items-center justify-between p-4 rounded-xl border transition-all ${item.active ? 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 opacity-70'}`}
          >
            {/* Icon & Title */}
            <div className="flex items-center gap-4 grow">
              <div
                className={`size-12 shrink-0 rounded-xl flex items-center justify-center ${item.color}`}
              >
                <item.icon className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-gray-900 dark:text-gray-100">
                  {item.title}
                </span>
                <span className="text-xs text-gray-500">{item.desc}</span>
              </div>
            </div>

            {/* Inputs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              {/* Price Input */}
              <div className="relative w-full sm:w-40">
                <Input
                  disabled={!item.active}
                  value={item.price}
                  onChange={(e) => handlePriceChange(item.id, e.target.value)}
                  className="pl-10 text-left font-mono font-bold disabled:opacity-50" // pl-10 for 'Toman' suffix space
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">
                  تومان
                </span>
              </div>

              {/* Toggle Switch */}
              <div className="flex items-center gap-2 shrink-0">
                <Label
                  htmlFor={`switch-${item.id}`}
                  className="text-xs text-gray-500 cursor-pointer"
                >
                  {item.active ? 'فعال' : 'غیرفعال'}
                </Label>
                <Switch
                  id={`switch-${item.id}`}
                  checked={item.active}
                  onCheckedChange={() => toggleService(item.id)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// COMPONENT 2: DISCOUNT CODES
// ==========================================
const DiscountSection = () => {
  // Mock Discounts
  const [discounts, setDiscounts] = useState([
    {
      id: 1,
      code: 'WELCOME1403',
      percent: 20,
      count: 50,
      used: 12,
      exp: '1403/12/29',
    },
    {
      id: 2,
      code: 'SUMMER_OFF',
      percent: 10,
      count: 100,
      used: 85,
      exp: '1403/06/31',
    },
  ]);

  const handleDelete = (id: number) => {
    setDiscounts(discounts.filter((d) => d.id !== id));
  };

  return (
    <div className="card border border-gray-200 dark:border-gray-800">
      <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <h3 className="card-title flex items-center gap-2 text-base font-bold text-gray-900 dark:text-gray-100">
          <Tag className="size-5 text-primary" />
          کدهای تخفیف
        </h3>
        <Button variant="outline" size="sm" className="gap-2 border-dashed">
          <Plus className="size-4" /> کد تخفیف جدید
        </Button>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table w-full align-middle">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr className="text-xs uppercase text-gray-500 font-semibold">
                <th className="px-6 py-3 text-start">کد تخفیف</th>
                <th className="px-6 py-3 text-center">درصد / مبلغ</th>
                <th className="px-6 py-3 text-center">تعداد / استفاده شده</th>
                <th className="px-6 py-3 text-end">تاریخ انقضا</th>
                <th className="px-6 py-3 text-end">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {discounts.length > 0 ? (
                discounts.map((d) => (
                  <tr key={d.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-8 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600">
                          <Tag className="size-4" />
                        </div>
                        <span className="font-bold font-mono tracking-wider text-gray-800 dark:text-gray-200">
                          {d.code}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="badge badge-light-success px-2 py-1 font-bold">
                        {d.percent}٪ تخفیف
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-mono">{d.used}</span> از{' '}
                      <span className="font-mono">{d.count}</span>
                    </td>
                    <td className="px-6 py-4 text-end text-sm font-mono text-gray-500">
                      {d.exp}
                    </td>
                    <td className="px-6 py-4 text-end">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                        onClick={() => handleDelete(d.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="py-8 text-center text-gray-500 text-sm"
                  >
                    هنوز کد تخفیفی ایجاد نکرده‌اید.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE
// ==========================================
export function VeterinarianServicesPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          تعرفه‌ها و خدمات
        </h1>
        <p className="text-sm text-gray-500">
          در این بخش می‌توانید قیمت خدمات خود را تعیین کرده و کدهای تخفیف برای
          مراجعین ایجاد کنید.
        </p>
      </div>

      {/* 1. Services Pricing Section */}
      <ServicePricingSection />

      <Separator className="my-2 bg-transparent" />

      {/* 2. Discounts Section */}
      <DiscountSection />
    </div>
  );
}
