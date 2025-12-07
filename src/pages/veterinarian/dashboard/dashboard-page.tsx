import { Calendar, Clock, MessageCircle, Star, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button.tsx';

// Mock Data
const stats = {
  todayAppointments: { total: 12, online: 5, inPerson: 7 },
  openTickets: 3,
  monthlyVisits: 145,
  rating: 4.8,
};

const todayAppointments = [
  {
    id: 1,
    time: '10:00',
    name: 'جسی (سگ)',
    owner: 'علی رضایی',
    type: 'حضوری',
    status: 'pending',
  },
  {
    id: 2,
    time: '11:30',
    name: 'لوسی (گربه)',
    owner: 'سارا محمدی',
    type: 'آنلاین',
    status: 'done',
  },
  {
    id: 3,
    time: '14:00',
    name: 'مکس (پرنده)',
    owner: 'رضا کمالی',
    type: 'حضوری',
    status: 'pending',
  },
  {
    id: 4,
    time: '16:45',
    name: 'بلاً (سگ)',
    owner: 'مریم حسینی',
    type: 'آنلاین',
    status: 'cancelled',
  },
];

const latestMessages = [
  {
    id: 1,
    user: 'امیر امیری',
    text: 'دکتر نسخه داروی مکس رو نفرستادید...',
    time: '۱۰ دقیقه پیش',
  },
  {
    id: 2,
    user: 'سیستم',
    text: 'نوبت جدیدی برای فردا رزرو شد.',
    time: '۱ ساعت پیش',
  },
  { id: 3, user: 'پشتیبانی', text: 'مدارک شما تایید شد.', time: '۲ ساعت پیش' },
];

export function VeterinarianDashboardPage() {
  return (
    <div className="grid gap-5 lg:gap-7.5">
      {/* ROW 1: Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7.5">
        {/* Card 1: Today's Appointments */}
        <div className="card">
          <div className="card-body flex flex-col gap-2.5 p-5">
            <div className="flex items-center gap-2">
              {/* Light: bg-blue-100 | Dark: bg-blue-500 with 20% opacity */}
              <div className="flex items-center justify-center size-10 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                <Calendar className="size-6" />
              </div>
              <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                نوبت‌های امروز
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.todayAppointments.total} نوبت
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {stats.todayAppointments.inPerson} حضوری /{' '}
                {stats.todayAppointments.online} آنلاین
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Open Tickets */}
        <div className="card">
          <div className="card-body flex flex-col gap-2.5 p-5">
            <div className="flex items-center gap-2">
              {/* Light: bg-orange-100 | Dark: bg-orange-500/20 */}
              <div className="flex items-center justify-center size-10 rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
                <MessageCircle className="size-6" />
              </div>
              <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                تیکت‌های باز
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.openTickets} پیام
              </span>
              <span className="text-xs text-orange-500 dark:text-orange-400 mt-1 font-medium">
                نیاز به پاسخ فوری
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Monthly Visits */}
        <div className="card">
          <div className="card-body flex flex-col gap-2.5 p-5">
            <div className="flex items-center gap-2">
              {/* Light: bg-green-100 | Dark: bg-green-500/20 */}
              <div className="flex items-center justify-center size-10 rounded-lg bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400">
                <TrendingUp className="size-6" />
              </div>
              <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                ویزیت‌های ماه
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.monthlyVisits}
              </span>
              <span className="text-xs text-green-500 dark:text-green-400 mt-1 flex items-center gap-1">
                ٪۱۲+ رشد نسبت به ماه قبل
              </span>
            </div>
          </div>
        </div>

        {/* Card 4: Rating */}
        <div className="card">
          <div className="card-body flex flex-col gap-2.5 p-5">
            <div className="flex items-center gap-2">
              {/* Light: bg-yellow-100 | Dark: bg-yellow-500/20 */}
              <div className="flex items-center justify-center size-10 rounded-lg bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400">
                <Star className="size-6" />
              </div>
              <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                امتیاز کاربران
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.rating} / ۵.۰
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                بر اساس ۵۴ نظر
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2: Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-7.5 mx-2 lg:mx-5">
        {/* LEFT COLUMN: Today's Appointments List */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <div className="card-header">
              <h3 className="card-title text-gray-900 dark:text-gray-100">
                برنامه امروز
              </h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  تقویم کامل
                </Button>
              </div>
            </div>
            <div className="card-body px-5 py-3">
              <div className="table-responsive">
                <table className="table table-flush align-middle text-nowrap">
                  <thead>
                    <tr>
                      {/* Headers: Muted text in both modes */}
                      <th className="min-w-[100px] text-gray-500 dark:text-gray-400 text-xs font-semibold">
                        ساعت
                      </th>
                      <th className="min-w-[150px] text-gray-500 dark:text-gray-400 text-xs font-semibold">
                        پت / صاحب
                      </th>
                      <th className="min-w-[100px] text-gray-500 dark:text-gray-400 text-xs font-semibold">
                        نوع
                      </th>
                      <th className="min-w-[100px] text-end text-gray-500 dark:text-gray-400 text-xs font-semibold">
                        عملیات
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {todayAppointments.map((item) => (
                      // Border bottom needs strict dark color
                      <tr
                        key={item.id}
                        className="border-b border-gray-100 dark:border-gray-700 last:border-0"
                      >
                        <td className="ps-5">
                          <div className="flex items-center gap-2 text-gray-800 dark:text-gray-200 font-bold">
                            <Clock className="size-4 text-gray-400" />
                            {item.time}
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                              {item.name}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {item.owner}
                            </span>
                          </div>
                        </td>
                        <td>
                          {item.type === 'آنلاین' ? (
                            <span className="badge badge-outline badge-primary badge-sm">
                              ویزیت آنلاین
                            </span>
                          ) : (
                            <span className="badge badge-outline badge-success badge-sm">
                              حضوری
                            </span>
                          )}
                        </td>
                        <td className="text-end pe-5">
                          <Button variant="ghost" size="sm" className="h-8">
                            مشاهده
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Latest Messages */}
        <div className="lg:col-span-1">
          <div className="card h-full">
            <div className="card-header border-0 pt-5 px-5">
              <h3 className="card-title flex flex-row justify-start items-center gap-3">
                <span className="card-label fw-bold text-gray-900 dark:text-gray-100">
                  اعلان‌ها و پیام‌ها
                </span>
                <span className="text-gray-500 dark:text-gray-400 mt-1 fw-semibold fs-7">
                  ۳ پیام جدید دارید
                </span>
              </h3>
            </div>
            <div className="card-body pt-3">
              <div className="flex flex-col gap-5">
                {latestMessages.map((msg) => (
                  <div key={msg.id} className="flex gap-3">
                    {/* Avatar Background */}
                    <div className="flex items-center justify-center shrink-0 size-10 rounded-full bg-gray-100 dark:bg-gray-800">
                      <MessageCircle className="size-5 text-gray-500 dark:text-gray-400" />
                    </div>
                    <div className="flex flex-col grow">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                          {msg.user}
                        </span>
                        <span className="text-xs text-gray-400">
                          {msg.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Separator needs opacity in dark mode */}
              <div className="separator my-5 opacity-50 dark:opacity-20 bg-gray-200 dark:bg-gray-700"></div>

              <div className="text-center">
                <Button variant="ghost" className="text-primary text-sm">
                  مشاهده همه تیکت‌ها
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
