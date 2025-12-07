import {
  Ban,
  Bell,
  Clock,
  MapPin,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock Data
const appointments = [
  {
    id: 1,
    doctor: 'دکتر رضا کمالی',
    pet: 'جسی',
    type: 'in-person',
    date: '۱۴ مهر ۱۴۰۳',
    time: '۱۶:۳۰',
    status: 'confirmed',
    location: 'کلینیک دامپزشکی مهر',
  },
  {
    id: 2,
    doctor: 'دکتر سارا امینی',
    pet: 'لوسی',
    type: 'online',
    date: '۲۰ مهر ۱۴۰۳',
    time: '۱۰:۰۰',
    status: 'pending',
    location: 'تماس تصویری',
  },
  {
    id: 3,
    doctor: 'دکتر کمالی',
    pet: 'جسی',
    type: 'in-person',
    date: '۰۱ شهریور ۱۴۰۳',
    time: '۱۱:۰۰',
    status: 'done',
    location: 'کلینیک دامپزشکی مهر',
  },
];

export default function ClientAppointmentsListPage() {
  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            نوبت‌های من
          </h1>
          <p className="text-sm text-gray-500">
            مدیریت نوبت‌های رزرو شده و سوابق مراجعه.
          </p>
        </div>
        <Button asChild className="gap-2 w-full sm:w-auto">
          <Link to="/client/appointments/new">
            <Plus className="size-5" />
            رزرو نوبت جدید
          </Link>
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="w-full" dir="rtl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <TabsList className="bg-gray-100 dark:bg-gray-800">
            <TabsTrigger value="upcoming" className="w-32">
              آینده (۲)
            </TabsTrigger>
            <TabsTrigger value="history" className="w-32">
              گذشته (۱)
            </TabsTrigger>
          </TabsList>

          <div className="relative w-full sm:w-auto">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="جستجوی نام پزشک..."
              className="w-full sm:w-64 pr-10"
            />
          </div>
        </div>

        {/* Upcoming Tab */}
        <TabsContent value="upcoming" className="space-y-4">
          {appointments
            .filter((a) => a.status !== 'done')
            .map((apt) => (
              <div
                key={apt.id}
                className="card border border-gray-200 dark:border-gray-800 hover:shadow-sm transition-shadow"
              >
                <div className="card-body p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  {/* Info Section */}
                  <div className="flex items-center gap-5">
                    {/* Date Box */}
                    <div className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary shrink-0">
                      <span className="text-xl font-bold">
                        {apt.date.split(' ')[0]}
                      </span>
                      <span className="text-xs">{apt.date.split(' ')[1]}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
                        {apt.doctor}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          {apt.type === 'online' ? (
                            <Video className="size-3.5" />
                          ) : (
                            <MapPin className="size-3.5" />
                          )}
                          {apt.type === 'online' ? 'ویزیت آنلاین' : 'حضوری'}
                        </span>
                        <span>•</span>
                        <span>برای {apt.pet}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-medium text-gray-700 dark:text-gray-300">
                          <Clock className="size-3.5" /> ساعت {apt.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Section */}
                  <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    {apt.status === 'confirmed' ? (
                      <span className="badge badge-light-success">
                        تایید شده
                      </span>
                    ) : (
                      <span className="badge badge-light-warning">
                        در انتظار
                      </span>
                    )}

                    <Button
                      variant="outline"
                      size="icon"
                      className="text-gray-500"
                      title="یادآور"
                    >
                      <Bell className="size-4" />
                    </Button>

                    {/* Dropdown for More Actions */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <RefreshCw className="size-4" /> جابجایی زمان
                        </DropdownMenuItem>

                        {/* Cancel Dialog Trigger */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <DropdownMenuItem
                              onSelect={(e) => e.preventDefault()}
                              className="gap-2 text-red-600 focus:text-red-600 focus:bg-red-50"
                            >
                              <Ban className="size-4" /> لغو نوبت
                            </DropdownMenuItem>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>لغو نوبت</DialogTitle>
                              <DialogDescription>
                                آیا از لغو نوبت {apt.doctor} اطمینان دارید؟
                                هزینه پرداختی به کیف پول شما بازگردانده می‌شود.
                              </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <DialogClose asChild>
                                <Button variant="outline">انصراف</Button>
                              </DialogClose>
                              <Button variant="destructive">
                                بله، لغو شود
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          {appointments
            .filter((a) => a.status === 'done')
            .map((apt) => (
              <div
                key={apt.id}
                className="card border border-gray-200 dark:border-gray-800 opacity-75 hover:opacity-100 transition-opacity"
              >
                <div className="card-body p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 shrink-0">
                      <span className="font-bold">
                        {apt.date.split(' ')[0]}
                      </span>
                      <span className="text-[10px]">
                        {apt.date.split(' ')[1]}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-bold text-gray-700 dark:text-gray-300">
                        {apt.doctor}
                      </h3>
                      <span className="text-xs text-gray-500">
                        انجام شده • {apt.type === 'online' ? 'آنلاین' : 'حضوری'}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    مشاهده نسخه
                  </Button>
                </div>
              </div>
            ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
