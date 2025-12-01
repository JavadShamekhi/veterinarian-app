import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const tickets = [
  {
    id: 101,
    subject: 'مشکل گوارشی سگ',
    pet: 'جسی',
    owner: 'علی رضایی',
    date: '۱۰ دقیقه پیش',
    status: 'new',
  },
  {
    id: 102,
    subject: 'مشاوره واکسیناسیون',
    pet: 'لوسی',
    owner: 'سارا محمدی',
    date: '۲ ساعت پیش',
    status: 'in-progress',
  },
  {
    id: 103,
    subject: 'تفسیر آزمایش خون',
    pet: 'مکس',
    owner: 'رضا کمالی',
    date: 'دیروز',
    status: 'in-progress',
  },
  {
    id: 104,
    subject: 'ریزش موی شدید',
    pet: 'بلاً',
    owner: 'مریم حسینی',
    date: '۳ روز پیش',
    status: 'closed',
  },
];

export function VeterinarianTicketListPage() {
  const [filter, setFilter] = useState<
    'all' | 'new' | 'in-progress' | 'closed'
  >('new');

  const filteredTickets = tickets.filter((t) => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  return (
    // 👇 UPDATED: Added 'w-full max-w-[1400px] mx-auto' to center and widen the page
    <div className="flex flex-col gap-5 w-full max-w-[1400px] mx-auto px-4 lg:px-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          درخواست‌های ویزیت آنلاین
        </h1>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="جستجو در تیکت‌ها..."
              className="w-full sm:w-80 ps-10 h-11 bg-white dark:bg-gray-900"
            />
          </div>
        </div>
      </div>

      {/* Tabs (Filters) */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        <Button
          variant={filter === 'new' ? 'primary' : 'outline'}
          onClick={() => setFilter('new')}
          className="gap-2 rounded-full h-10 px-6"
        >
          <AlertCircle className="size-4" />
          تیکت‌های جدید (۱)
        </Button>
        <Button
          variant={filter === 'in-progress' ? 'primary' : 'outline'}
          onClick={() => setFilter('in-progress')}
          className="gap-2 rounded-full h-10 px-6"
        >
          <Clock className="size-4" />
          در حال رسیدگی (۲)
        </Button>
        <Button
          variant={filter === 'closed' ? 'primary' : 'outline'}
          onClick={() => setFilter('closed')}
          className="gap-2 rounded-full h-10 px-6"
        >
          <CheckCircle2 className="size-4" />
          بسته شده (۱)
        </Button>
      </div>

      {/* List Card - Full Width */}
      <div className="card w-full shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="card-body p-0">
          <div className="table-responsive">
            {/* 👇 Ensure table is w-full */}
            <table className="table w-full table-flush align-middle text-nowrap">
              <thead className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <tr>
                  {/* Increased padding (py-5) for bigger look */}
                  <th className="px-6 py-5 text-start text-sm font-semibold text-gray-600 dark:text-gray-300">
                    موضوع تیکت
                  </th>
                  <th className="px-6 py-5 text-start text-sm font-semibold text-gray-600 dark:text-gray-300">
                    مشخصات پت / کاربر
                  </th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-600 dark:text-gray-300">
                    وضعیت
                  </th>
                  <th className="px-6 py-5 text-end text-sm font-semibold text-gray-600 dark:text-gray-300">
                    زمان
                  </th>
                  <th className="px-6 py-5 text-end text-sm font-semibold text-gray-600 dark:text-gray-300">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredTickets.length > 0 ? (
                  filteredTickets.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center size-11 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 shrink-0">
                            <MessageCircle className="size-5" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-base font-bold text-gray-900 dark:text-gray-100">
                              {item.subject}
                            </span>
                            <span className="text-xs text-gray-500">
                              ID: #{item.id}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                            {item.pet}
                          </span>
                          <span className="text-xs text-gray-500">
                            صاحب: {item.owner}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        {item.status === 'new' && (
                          <span className="badge badge-lg badge-light-danger px-3 py-2">
                            منتظر پاسخ
                          </span>
                        )}
                        {item.status === 'in-progress' && (
                          <span className="badge badge-lg badge-light-warning px-3 py-2">
                            در حال گفتگو
                          </span>
                        )}
                        {item.status === 'closed' && (
                          <span className="badge badge-lg badge-light-success px-3 py-2">
                            بسته شده
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 text-end text-sm text-gray-500">
                        {item.date}
                      </td>
                      <td className="px-6 py-5 text-end">
                        <Button
                          asChild
                          size="sm"
                          variant="ghost"
                          className="text-primary bg-primary/5 hover:bg-primary/10 h-9 px-4"
                        >
                          <Link to={`/veterinarian/tickets/${item.id}`}>
                            مشاهده و پاسخ
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-16 text-center text-gray-500">
                      تیکتی در این بخش وجود ندارد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
