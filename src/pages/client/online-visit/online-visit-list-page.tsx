import {
  CheckCircle2,
  ChevronLeft,
  MessageCircle,
  Plus,
  Search,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock Data
const tickets = [
  {
    id: 1,
    subject: 'مشکل گوارشی جسی',
    doctor: 'دکتر رضا کمالی',
    date: '۱۰ دقیقه پیش',
    status: 'pending',
    pet: 'جسی',
  },
  {
    id: 2,
    subject: 'حساسیت پوستی',
    doctor: 'دکتر سارا امینی',
    date: '۲ ساعت پیش',
    status: 'answered',
    pet: 'لوسی',
  },
  {
    id: 3,
    subject: 'مشاوره تغذیه',
    doctor: 'سیستم هوشمند',
    date: '۳ روز پیش',
    status: 'closed',
    pet: 'تدی',
  },
];

export default function ClientOnlineVisitListPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            ویزیت‌های آنلاین من
          </h1>
          <p className="text-sm text-gray-500">
            مدیریت درخواست‌های مشاوره و گفتگو با دامپزشکان.
          </p>
        </div>
        <Button asChild className="gap-2 w-full sm:w-auto">
          <Link to="/client/online-visit/new">
            <Plus className="size-5" />
            درخواست ویزیت جدید
          </Link>
        </Button>
      </div>

      {/* Search & Content */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute right-3 top-3 size-4 text-gray-400" />
          <Input
            placeholder="جستجو در موضوعات..."
            className="pr-10 bg-white dark:bg-gray-900"
          />
        </div>

        <Tabs defaultValue="active" className="w-full" dir="rtl">
          <TabsList className="w-full justify-start bg-gray-100 dark:bg-gray-800 p-1">
            <TabsTrigger value="active" className="flex-1 md:flex-none">
              فعال (۲)
            </TabsTrigger>
            <TabsTrigger value="history" className="flex-1 md:flex-none">
              تاریخچه (۱)
            </TabsTrigger>
          </TabsList>

          {/* Active Tickets Tab */}
          <TabsContent value="active" className="flex flex-col gap-4">
            {tickets
              .filter((t) => t.status !== 'closed')
              .map((item) => (
                <Link key={item.id} to={`/client/online-visit/${item.id}`}>
                  <div className="card hover:shadow-md transition-all border border-gray-200 dark:border-gray-800 group">
                    <div className="card-body p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`size-12 rounded-full flex items-center justify-center shrink-0 ${item.status === 'answered' ? 'bg-green-100 text-green-600 animate-pulse' : 'bg-blue-50 text-blue-500'}`}
                        >
                          <MessageCircle className="size-6" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base group-hover:text-primary transition-colors">
                            {item.subject}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-300">
                              پت: {item.pet}
                            </span>
                            <span>•</span>
                            <span>{item.doctor}</span>
                            <span>•</span>
                            <span>{item.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {item.status === 'answered' ? (
                          <span className="badge badge-light-success hidden sm:flex">
                            پاسخ داده شده
                          </span>
                        ) : (
                          <span className="badge badge-light-warning hidden sm:flex">
                            در حال بررسی
                          </span>
                        )}
                        <ChevronLeft className="size-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            {tickets
              .filter((t) => t.status === 'closed')
              .map((item) => (
                <Link key={item.id} to={`/client/online-visit/${item.id}`}>
                  <div className="card hover:shadow-sm transition-all border border-gray-200 dark:border-gray-800 opacity-80 hover:opacity-100">
                    <div className="card-body p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                          <CheckCircle2 className="size-6" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-bold text-gray-700 dark:text-gray-300 text-base">
                            {item.subject}
                          </h3>
                          <div className="text-xs text-gray-500">
                            بسته شده • {item.date}
                          </div>
                        </div>
                      </div>
                      <ChevronLeft className="size-5 text-gray-400" />
                    </div>
                  </div>
                </Link>
              ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
