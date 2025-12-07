import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  MessageCircle,
  Search,
  Stethoscope,
  User,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock Data
const activeTickets = [
  {
    id: 201,
    subject: 'مشکل گوارشی',
    doctor: 'دکتر رضا کمالی',
    pet: 'جسی',
    date: '۱ ساعت پیش',
    status: 'answered',
  },
  {
    id: 202,
    subject: 'تفسیر آزمایش',
    doctor: 'دکتر سارا امینی',
    pet: 'لوسی',
    date: '۳ ساعت پیش',
    status: 'pending',
  },
];

const visitHistory = [
  {
    id: 101,
    subject: 'مشکل پوستی',
    doctor: 'دکتر رضا کمالی',
    pet: 'جسی',
    date: '۱۰ مهر ۱۴۰۳',
    status: 'closed',
  },
  {
    id: 102,
    subject: 'مشاوره تغذیه',
    doctor: 'دکتر علی موسوی',
    pet: 'تدی',
    date: '۰۵ مهر ۱۴۰۳',
    status: 'closed',
  },
  {
    id: 103,
    subject: 'چکاپ سالانه',
    doctor: 'دکتر سارا امینی',
    pet: 'لوسی',
    date: '۰۱ مهر ۱۴۰۳',
    status: 'closed',
  },
  {
    id: 104,
    subject: 'واکسیناسیون',
    doctor: 'دکتر رضا کمالی',
    pet: 'جسی',
    date: '۲۰ شهریور ۱۴۰۳',
    status: 'closed',
  },
];

export default function ClientVisitsPage() {
  const [selectedPet, setSelectedPet] = useState('all');
  const [selectedDoc, setSelectedDoc] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter Logic
  const filteredHistory = visitHistory.filter((visit) => {
    const matchPet = selectedPet === 'all' || visit.pet === selectedPet;
    const matchDoc = selectedDoc === 'all' || visit.doctor === selectedDoc;
    const matchSearch =
      visit.subject.includes(searchTerm) || visit.doctor.includes(searchTerm);
    return matchPet && matchDoc && matchSearch;
  });

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-8 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          ویزیت‌های من
        </h1>
        <p className="text-sm text-gray-500">
          تاریخچه کامل مشاوره‌های آنلاین و دسترسی سریع به تیکت‌های باز.
        </p>
      </div>

      {/* 1. QUICK ACCESS: Active Tickets */}
      {activeTickets.length > 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <Clock className="size-5 text-orange-500" />
            تیکت‌های باز (درحال گفتگو)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTickets.map((ticket) => (
              <Link key={ticket.id} to={`/client/online-visit/${ticket.id}`}>
                <div className="card border border-orange-200 dark:border-orange-900/30 bg-orange-50/50 dark:bg-orange-900/10 hover:shadow-md transition-all group">
                  <div className="card-body p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`size-12 rounded-full flex items-center justify-center shrink-0 ${ticket.status === 'answered' ? 'bg-green-100 text-green-600 animate-pulse' : 'bg-white text-orange-500'}`}
                      >
                        <MessageCircle className="size-6" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base group-hover:text-primary transition-colors">
                          {ticket.subject}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{ticket.doctor}</span>
                          <span>•</span>
                          <span>{ticket.pet}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {ticket.status === 'answered' ? (
                        <Badge className="bg-green-500 hover:bg-green-600">
                          پاسخ جدید
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="border-orange-300 text-orange-600"
                        >
                          منتظر پاسخ
                        </Badge>
                      )}
                      <span className="text-[10px] text-gray-400">
                        {ticket.date}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 2. FILTERS TOOLBAR */}
      <div className="card border border-gray-200 dark:border-gray-800 sticky top-20 z-10 shadow-sm">
        <div className="card-body p-4 flex flex-col md:flex-row items-center gap-4">
          {/* Search */}
          <div className="relative w-full md:w-auto md:grow">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="جستجو در موضوع یا نام پزشک..."
              className="pr-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="w-px h-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />

          {/* Filter by Pet */}
          <div className="w-full md:w-48">
            <Select value={selectedPet} onValueChange={setSelectedPet}>
              <SelectTrigger className="text-right">
                <SelectValue placeholder="همه پت‌ها" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه پت‌ها</SelectItem>
                <SelectItem value="جسی">جسی (سگ)</SelectItem>
                <SelectItem value="لوسی">لوسی (گربه)</SelectItem>
                <SelectItem value="تدی">تدی (همستر)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filter by Doctor */}
          <div className="w-full md:w-48">
            <Select value={selectedDoc} onValueChange={setSelectedDoc}>
              <SelectTrigger className="text-right">
                <SelectValue placeholder="همه پزشکان" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه پزشکان</SelectItem>
                <SelectItem value="دکتر رضا کمالی">دکتر کمالی</SelectItem>
                <SelectItem value="دکتر سارا امینی">دکتر امینی</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* 3. HISTORY LIST */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <CheckCircle2 className="size-5 text-gray-400" />
          تاریخچه ویزیت‌ها
        </h2>

        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className="card border border-gray-200 dark:border-gray-800 hover:shadow-sm transition-all group"
            >
              <div className="card-body p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Left: Icon & Main Info */}
                <div className="flex items-center gap-5 w-full sm:w-auto">
                  <div className="size-12 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 shrink-0 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <Stethoscope className="size-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base">
                      {item.subject}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="size-3.5" /> {item.doctor}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span>پت: {item.pet}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Date & Actions */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                  <div className="flex flex-col items-end gap-1">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                      <Calendar className="size-4 text-gray-400" />
                      {item.date}
                    </span>
                    <span className="text-xs text-gray-400">بسته شده</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="gap-1 text-primary hover:text-primary hover:bg-primary/5"
                  >
                    <Link to={`/client/online-visit/${item.id}`}>
                      مشاهده
                      <ChevronLeft className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
            <Stethoscope className="size-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              هیچ ویزیتی با این مشخصات یافت نشد.
            </p>
            <Button
              variant="link"
              onClick={() => {
                setSelectedPet('all');
                setSelectedDoc('all');
                setSearchTerm('');
              }}
            >
              پاک کردن فیلترها
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
