import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  MapPin,
  MessageCircle,
  PawPrint,
  Plus,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

// ==========================================
// MOCK DATA
// ==========================================
const myPets = [
  {
    id: 1,
    name: 'جسی',
    type: 'سگ',
    breed: 'گلدن رتریور',
    image: '/media/avatars/300-1.png',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 2,
    name: 'لوسی',
    type: 'گربه',
    breed: 'پرشین',
    image: '/media/avatars/300-2.png',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 3,
    name: 'تدی',
    type: 'همستر',
    breed: 'سوری',
    image: '/media/avatars/300-12.png',
    color: 'bg-green-100 text-green-600',
  },
];

const upcomingAppointments = [
  {
    id: 101,
    doctor: 'دکتر رضا کمالی',
    pet: 'جسی',
    date: 'فردا، ۱۲ مهر',
    time: '۱۶:۳۰',
    type: 'in-person',
    status: 'confirmed',
  },
  {
    id: 102,
    doctor: 'دکتر سارا امینی',
    pet: 'لوسی',
    date: '۱۵ مهر ۱۴۰۳',
    time: '۱۰:۰۰',
    type: 'online',
    status: 'pending',
  },
];

const activeTickets = [
  {
    id: 201,
    subject: 'مشکل گوارشی جسی',
    status: 'answered',
    date: '۱ ساعت پیش',
    doctor: 'دکتر کمالی',
  },
  {
    id: 202,
    subject: 'مشاوره واکسیناسیون',
    status: 'pending',
    date: 'دیروز',
    doctor: 'پشتیبانی',
  },
];

const notifications = [
  {
    id: 1,
    title: 'پاسخ جدید از دکتر کمالی',
    desc: 'برای تیکت #201 پاسخی ثبت شد.',
    time: '۱۰ دقیقه پیش',
    icon: MessageCircle,
    color: 'text-blue-500 bg-blue-50',
  },
  {
    id: 2,
    title: 'نوبت شما تایید شد',
    desc: 'نوبت ویزیت حضوری برای فردا.',
    time: '۲ ساعت پیش',
    icon: CheckCircle2,
    color: 'text-green-500 bg-green-50',
  },
  {
    id: 3,
    title: 'یادآوری واکسن',
    desc: 'زمان واکسن سالانه لوسی نزدیک است.',
    time: '۱ روز پیش',
    icon: Bell,
    color: 'text-orange-500 bg-orange-50',
  },
];

// ==========================================
// COMPONENT: PET CARD
// ==========================================
const PetQuickCard = ({ pet }: { pet: (typeof myPets)[0] }) => (
  <div className="card min-w-[200px] border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow cursor-pointer group">
    <div className="card-body p-4 flex flex-col items-center text-center gap-3">
      <div
        className={`size-16 rounded-full flex items-center justify-center text-2xl border-4 border-white dark:border-gray-900 shadow-sm ${pet.color}`}
      >
        {/* Placeholder if image fails, or use icon */}
        <PawPrint className="size-8 opacity-80" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
          {pet.name}
        </span>
        <span className="text-xs text-gray-500">
          {pet.type} - {pet.breed}
        </span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="w-full text-xs h-8 bg-gray-50 dark:bg-gray-800"
      >
        مشاهده پرونده
      </Button>
    </div>
  </div>
);

// ==========================================
// MAIN PAGE
// ==========================================
export const ClientDashboardPage = () => {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-5 flex flex-col gap-8 pb-10 text-right">
      {/* 1. Welcome Header & Pets List */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              سلام، علی عزیز 👋
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              به پنل مدیریت پت‌های خود خوش آمدید.
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="size-4" />
            افزودن پت جدید
          </Button>
        </div>

        {/* Pets Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 pt-2 scrollbar-hide">
          {myPets.map((pet) => (
            <PetQuickCard key={pet.id} pet={pet} />
          ))}
          {/* Add New Placeholder Card */}
          <div className="card min-w-[200px] border border-dashed border-gray-300 dark:border-gray-700 bg-transparent flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="flex flex-col items-center gap-2 text-gray-400">
              <div className="size-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <Plus className="size-6" />
              </div>
              <span className="text-sm font-medium">ثبت پت جدید</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN (Main): Appointments */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Upcoming Appointments */}
          <div className="card border border-gray-200 dark:border-gray-800 h-full">
            <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Calendar className="size-5 text-primary" />
                نوبت‌های آینده
              </h3>
              <Link
                to="/client/appointments"
                className="text-xs font-medium text-primary hover:underline"
              >
                مشاهده تقویم کامل
              </Link>
            </div>
            <div className="card-body p-6 flex flex-col gap-4">
              {upcomingAppointments.length > 0 ? (
                upcomingAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 gap-4"
                  >
                    {/* Info */}
                    <div className="flex items-center gap-4">
                      <div
                        className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${
                          apt.type === 'online'
                            ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/20'
                            : 'bg-blue-100 text-blue-600 dark:bg-blue-900/20'
                        }`}
                      >
                        {apt.type === 'online' ? (
                          <Video className="size-6" />
                        ) : (
                          <MapPin className="size-6" />
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-gray-900 dark:text-gray-100">
                          {apt.doctor}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>برای {apt.pet}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3" /> {apt.date} - ساعت{' '}
                            {apt.time}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Status & Action */}
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      {apt.status === 'confirmed' ? (
                        <span className="badge badge-light-success px-2 py-1">
                          تایید شده
                        </span>
                      ) : (
                        <span className="badge badge-light-warning px-2 py-1">
                          در انتظار تایید
                        </span>
                      )}
                      <Button size="sm" variant="outline">
                        جزئیات
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray-500">
                  نوبتی رزرو نکرده‌اید.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Sidebar): Tickets & Notifications */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Open Tickets */}
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <MessageCircle className="size-5 text-orange-500" />
                ویزیت‌های آنلاین فعال
              </h3>
            </div>
            <div className="card-body p-0">
              {activeTickets.map((ticket, idx) => (
                <div
                  key={ticket.id}
                  className={`p-5 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer ${idx !== activeTickets.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''}`}
                >
                  <div className="mt-1">
                    <span
                      className={`flex size-2.5 rounded-full ${ticket.status === 'answered' ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1 grow">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-sm text-gray-800 dark:text-gray-200">
                        {ticket.subject}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {ticket.date}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {ticket.doctor}
                    </span>
                    {ticket.status === 'answered' && (
                      <span className="text-xs font-bold text-green-600 mt-1">
                        پاسخ جدید دریافت شد
                      </span>
                    )}
                  </div>
                  <ChevronLeft className="size-4 text-gray-400 self-center" />
                </div>
              ))}
              <div className="p-4 border-t border-gray-100 dark:border-gray-800">
                <Button
                  variant="ghost"
                  className="w-full text-primary text-xs"
                  asChild
                >
                  <Link to="/client/online-visit">مشاهده همه تیکت‌ها</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Notifications */}
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="card-title font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Bell className="size-5 text-gray-500" />
                آخرین اعلان‌ها
              </h3>
            </div>
            <div className="card-body p-6 flex flex-col gap-5">
              {notifications.map((notif) => (
                <div key={notif.id} className="flex gap-4">
                  <div
                    className={`size-10 rounded-full flex items-center justify-center shrink-0 ${notif.color}`}
                  >
                    <notif.icon className="size-5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                      {notif.title}
                    </span>
                    <span className="text-xs text-gray-500 leading-tight">
                      {notif.desc}
                    </span>
                    <span className="text-[10px] text-gray-400 mt-1">
                      {notif.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
