import { useState } from 'react';
import {
  Calendar,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  List,
  MapPin,
  Monitor,
  MoreVertical,
  Save,
  Settings,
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
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// ==========================================
// COMPONENT 1: CALENDAR VIEW
// ==========================================
const AppointmentCalendarView = () => {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const appointments = [
    {
      id: 1,
      name: 'جسی (سگ)',
      type: 'حضوری',
      time: '10:00',
      duration: '30m',
      color: 'bg-blue-100 border-blue-200 text-blue-700',
    },
    {
      id: 2,
      name: 'مکس (گربه)',
      type: 'آنلاین',
      time: '11:00',
      duration: '20m',
      color: 'bg-purple-100 border-purple-200 text-purple-700',
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1">
          <Button variant="ghost" size="icon" className="size-8">
            <ChevronRight className="size-4" />
          </Button>
          <span className="text-sm font-bold w-32 text-center">
            10 مهر 1403
          </span>
          <Button variant="ghost" size="icon" className="size-8">
            <ChevronLeft className="size-4" />
          </Button>
        </div>
        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setView('calendar')}
            className={`p-2 rounded-md transition-all ${view === 'calendar' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
          >
            <Calendar className="size-4" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-2 rounded-md transition-all ${view === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
          >
            <List className="size-4" />
          </button>
        </div>
      </div>

      {/* View Content */}
      <div className="card border border-gray-200 dark:border-gray-800 min-h-[500px]">
        {view === 'calendar' ? (
          <div className="card-body p-0">
            <div className="grid grid-cols-8 divide-x divide-x-reverse divide-gray-200 dark:divide-gray-800 h-[600px]">
              <div className="col-span-1 flex flex-col text-xs text-gray-400 py-4 gap-12 items-center border-l border-gray-100 dark:border-gray-800">
                <span>09:00</span>
                <span>10:00</span>
                <span>11:00</span>
                <span>12:00</span>
              </div>
              {[
                'شنبه',
                '۱ شنبه',
                '۲ شنبه',
                '۳ شنبه',
                '۴ شنبه',
                '۵ شنبه',
                'جمعه',
              ].map((day, idx) => (
                <div key={idx} className="col-span-1 flex flex-col">
                  <div className="text-center py-3 border-b border-gray-100 dark:border-gray-800 text-sm font-bold bg-gray-50 dark:bg-gray-900">
                    {day}
                  </div>
                  <div className="grow relative p-1">
                    {idx === 0 && (
                      <div className="absolute top-[60px] left-1 right-1 h-[50px] rounded-md bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-1 text-[10px] text-blue-700 dark:text-blue-300">
                        <span className="font-bold block">جسی (حضوری)</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="card-body p-0">
            <table className="table w-full align-middle">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-900 text-xs uppercase text-gray-500 font-semibold">
                  <th className="px-6 py-4">زمان</th>
                  <th className="px-6 py-4">بیمار</th>
                  <th className="px-6 py-4">نوع</th>
                  <th className="px-6 py-4 text-end">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr
                    key={apt.id}
                    className="border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <td className="px-6 py-4 font-bold text-primary">
                      {apt.time}
                    </td>
                    <td className="px-6 py-4 font-medium">{apt.name}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge border ${apt.color} px-2 py-1 rounded-md text-xs`}
                      >
                        {apt.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-end">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// COMPONENT 2: WEEKLY SCHEDULE
// ==========================================
const AppointmentScheduleView = () => {
  const daysOfWeek = [
    { id: 'sat', label: 'شنبه' },
    { id: 'sun', label: 'یک‌شنبه' },
    { id: 'mon', label: 'دوشنبه' },
    { id: 'tue', label: 'سه‌شنبه' },
    { id: 'wed', label: 'چهارشنبه' },
    { id: 'thu', label: 'پنج‌شنبه' },
    { id: 'fri', label: 'جمعه' },
  ];

  return (
    <div className="card shadow-sm border border-gray-200 dark:border-gray-800">
      <div className="card-body p-6 space-y-6">
        {daysOfWeek.map((day) => (
          <div
            key={day.id}
            className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20"
          >
            <div className="flex items-center gap-4 w-32 shrink-0">
              <Switch
                defaultChecked={day.id !== 'fri'}
                id={`switch-${day.id}`}
              />
              <label
                htmlFor={`switch-${day.id}`}
                className="font-bold text-gray-700 dark:text-gray-200 cursor-pointer"
              >
                {day.label}
              </label>
            </div>
            <div className="flex flex-wrap gap-4 grow items-center">
              <div className="flex items-center gap-2 bg-white dark:bg-gray-900 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="text-xs text-gray-400">صبح:</span>
                <Input
                  type="time"
                  defaultValue="09:00"
                  className="w-20 h-7 text-xs border-0 p-0 bg-transparent focus-visible:ring-0"
                />
                <span className="text-gray-400">-</span>
                <Input
                  type="time"
                  defaultValue="13:00"
                  className="w-20 h-7 text-xs border-0 p-0 bg-transparent focus-visible:ring-0"
                />
              </div>
              <div className="flex items-center gap-2 bg-white dark:bg-gray-900 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="text-xs text-gray-400">عصر:</span>
                <Input
                  type="time"
                  defaultValue="16:00"
                  className="w-20 h-7 text-xs border-0 p-0 bg-transparent focus-visible:ring-0"
                />
                <span className="text-gray-400">-</span>
                <Input
                  type="time"
                  defaultValue="20:00"
                  className="w-20 h-7 text-xs border-0 p-0 bg-transparent focus-visible:ring-0"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 text-xs font-medium border border-blue-100">
                <MapPin className="size-3" />
                حضوری
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 text-xs font-medium border border-purple-100">
                <Monitor className="size-3" />
                آنلاین
              </div>
            </div>
          </div>
        ))}
        <div className="flex justify-end pt-4">
          <Button className="gap-2">
            <Save className="size-4" /> ذخیره برنامه
          </Button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// COMPONENT 3: SETTINGS
// ==========================================
const AppointmentSettingsView = () => {
  return (
    <div className="grid gap-6 max-w-4xl">
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title flex items-center gap-2 text-base">
            <Clock className="size-5 text-primary" />
            مدت زمان نوبت‌ها
          </h3>
        </div>
        <div className="card-body p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>طول هر نوبت (دقیقه)</Label>
            <Select defaultValue="30">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="20">۲۰ دقیقه</SelectItem>
                <SelectItem value="30">۳۰ دقیقه</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>فاصله استراحت بین نوبت‌ها</Label>
            <Select defaultValue="5">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">۵ دقیقه</SelectItem>
                <SelectItem value="10">۱۰ دقیقه</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="card-title flex items-center gap-2 text-base">
            <CalendarDays className="size-5 text-orange-500" />
            محدودیت‌ها
          </h3>
        </div>
        <div className="card-body p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>حداکثر نوبت در روز</Label>
            <Input type="number" defaultValue="20" />
          </div>
          <div className="space-y-2">
            <Label>مهلت رزرو نوبت</Label>
            <Select defaultValue="14">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">۱ هفته</SelectItem>
                <SelectItem value="14">۲ هفته</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="flex justify-end">
        <Button className="gap-2">
          <Save className="size-4" /> ذخیره تنظیمات
        </Button>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE WRAPPER
// ==========================================
export function VeterinarianAppointmentsPage() {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-5 flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          نوبت‌دهی و مدیریت تقویم
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت برنامه کاری، نوبت‌های رزرو شده و تنظیمات زمان‌بندی.
        </p>
      </div>

      {/* TABS CONTAINER */}
      <Tabs defaultValue="calendar" className="w-full">
        <TabsList className="grid w-full md:w-[600px] grid-cols-3 mb-6 bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="calendar" className="gap-2">
            <Calendar className="size-4" />
            تقویم نوبت‌ها
          </TabsTrigger>
          <TabsTrigger value="schedule" className="gap-2">
            <Clock className="size-4" />
            برنامه هفتگی
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="size-4" />
            تنظیمات
          </TabsTrigger>
        </TabsList>

        {/* TAB CONTENTS */}
        <TabsContent value="calendar">
          <AppointmentCalendarView />
        </TabsContent>

        <TabsContent value="schedule">
          <AppointmentScheduleView />
        </TabsContent>

        <TabsContent value="settings">
          <AppointmentSettingsView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
