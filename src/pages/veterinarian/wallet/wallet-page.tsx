import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  Clock,
  CreditCard,
  Download,
  MoreHorizontal,
  TrendingUp,
  Wallet,
} from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Ensure this points to your fixed Dialog file

// Helper for formatting currency
const formatPrice = (value: number) => {
  return new Intl.NumberFormat('fa-IR').format(value);
};

// Mock Transactions Data
const transactions = [
  {
    id: 'TRX-9821',
    type: 'deposit',
    title: 'ویزیت آنلاین (جسی)',
    amount: 150000,
    date: '۱۰ مهر ۱۴۰۳ - ۱۰:۳۰',
    status: 'success',
  },
  {
    id: 'TRX-9822',
    type: 'deposit',
    title: 'ویزیت حضوری (مکس)',
    amount: 350000,
    date: '۱۰ مهر ۱۴۰۳ - ۱۲:۱۵',
    status: 'success',
  },
  {
    id: 'TRX-9823',
    type: 'withdraw',
    title: 'برداشت از حساب',
    amount: 5000000,
    date: '۰۸ مهر ۱۴۰۳ - ۱۸:۰۰',
    status: 'pending',
  },
  {
    id: 'TRX-9824',
    type: 'deposit',
    title: 'تفسیر آزمایش',
    amount: 100000,
    date: '۰۷ مهر ۱۴۰۳ - ۰۹:۴۵',
    status: 'success',
  },
  {
    id: 'TRX-9825',
    type: 'deposit',
    title: 'مشاوره فوری',
    amount: 250000,
    date: '۰۶ مهر ۱۴۰۳ - ۲۳:۱۰',
    status: 'failed',
  },
];

export function VeterinarianWalletPage() {
  const [withdrawAmount, setWithdrawAmount] = useState('');

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-4 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Wallet className="size-6 text-primary" />
            امور مالی و کیف پول
          </h1>
          <p className="text-sm text-gray-500">
            مدیریت درآمدها، مشاهده تراکنش‌ها و درخواست تسویه حساب.
          </p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2 w-full sm:w-auto">
            <Download className="size-4" />
            گزارش اکسل
          </Button>
        </div>
      </div>

      {/* 1. Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Today Income */}
        <div className="card border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50">
          <div className="card-body p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                <TrendingUp className="size-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">
                درآمد امروز
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {formatPrice(500000)}
              </span>
              <span className="text-sm text-gray-400">تومان</span>
            </div>
          </div>
        </div>

        {/* Weekly Income */}
        <div className="card border border-gray-200 dark:border-gray-800">
          <div className="card-body p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                <Banknote className="size-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">
                درآمد این هفته
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {formatPrice(4250000)}
              </span>
              <span className="text-sm text-gray-400">تومان</span>
            </div>
          </div>
        </div>

        {/* Monthly Income */}
        <div className="card border border-gray-200 dark:border-gray-800">
          <div className="card-body p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center">
                <Wallet className="size-5" />
              </div>
              <span className="text-sm font-medium text-gray-500">
                درآمد این ماه
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {formatPrice(18500000)}
              </span>
              <span className="text-sm text-gray-400">تومان</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Wallet Balance & Settlement */}
      <div className="card border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-gray-100 dark:divide-gray-800">
          {/* Balance Info */}
          <div className="lg:col-span-2 p-8 flex flex-col justify-center gap-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  موجودی کیف پول
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  مبلغ قابل برداشت که پس از کسر کارمزد محاسبه شده است.
                </p>
              </div>
              <div className="text-end">
                <span className="block text-4xl font-bold text-primary tracking-tight">
                  {formatPrice(12500000)}
                </span>
                <span className="text-sm text-gray-400 mt-1 block">تومان</span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/20 p-4 rounded-xl">
              <div className="shrink-0 size-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 flex items-center justify-center">
                <Clock className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
                  در حال تسویه
                </span>
                <span className="text-xs text-gray-500">
                  مبلغ ۵,۰۰۰,۰۰۰ تومان در تاریخ ۰۸ مهر درخواست شده و تا ۲۴ ساعت
                  آینده واریز می‌شود.
                </span>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="lg:col-span-1 p-8 bg-gray-50/50 dark:bg-gray-900/50 flex flex-col justify-center gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">شماره شبا متصل:</span>
                <span className="font-mono font-bold text-gray-700 dark:text-gray-300">
                  IR820120...1234
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">بانک مقصد:</span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  بانک ملت
                </span>
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full gap-2 text-base">
                  <CreditCard className="size-5" />
                  درخواست تسویه حساب
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>برداشت از کیف پول</DialogTitle>
                  <DialogDescription>
                    مبلغ مورد نظر را وارد کنید. واریز به حساب معمولاً ۲۴ تا ۴۸
                    ساعت کاری زمان می‌برد.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="amount">مبلغ برداشت (تومان)</Label>
                    <Input
                      id="amount"
                      placeholder="مثلاً: ۱,۰۰۰,۰۰۰"
                      className="text-left font-mono text-lg font-bold"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    <div className="text-xs text-gray-500 flex justify-between">
                      <span>حداقل برداشت: ۵۰,۰۰۰ تومان</span>
                      <span>موجودی: ۱۲,۵۰۰,۰۰۰</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-xs text-gray-600 dark:text-gray-400">
                    حساب مقصد:{' '}
                    <span className="font-mono font-bold">IR82...1234</span>{' '}
                    (بانک ملت)
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">انصراف</Button>
                  </DialogClose>
                  <Button type="submit">تایید درخواست</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* 3. Transactions List */}
      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h3 className="card-title font-bold text-gray-900 dark:text-gray-100">
            لیست تراکنش‌ها
          </h3>
          <Button variant="ghost" size="sm">
            مشاهده همه
          </Button>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table w-full align-middle">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr className="text-xs uppercase text-gray-500 font-semibold border-b border-gray-100 dark:border-gray-800">
                  <th className="px-6 py-4 text-start">شرح تراکنش</th>
                  <th className="px-6 py-4 text-center">تاریخ و ساعت</th>
                  <th className="px-6 py-4 text-center">مبلغ (تومان)</th>
                  <th className="px-6 py-4 text-center">وضعیت</th>
                  <th className="px-6 py-4 text-end">جزئیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {transactions.map((trx) => (
                  <tr
                    key={trx.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`size-10 rounded-full flex items-center justify-center shrink-0 ${
                            trx.type === 'deposit'
                              ? 'bg-green-100 text-green-600 dark:bg-green-900/20'
                              : 'bg-orange-100 text-orange-600 dark:bg-orange-900/20'
                          }`}
                        >
                          {trx.type === 'deposit' ? (
                            <ArrowDownLeft className="size-5" />
                          ) : (
                            <ArrowUpRight className="size-5" />
                          )}
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                            {trx.title}
                          </span>
                          <span className="text-xs text-gray-500 font-mono tracking-wide">
                            {trx.id}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 font-mono">
                      {trx.date}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`font-bold font-mono text-base ${
                          trx.type === 'deposit'
                            ? 'text-green-600'
                            : 'text-orange-600'
                        }`}
                      >
                        {trx.type === 'deposit' ? '+' : '-'}
                        {formatPrice(trx.amount)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {trx.status === 'success' && (
                        <span className="badge badge-light-success px-2.5 py-1">
                          موفق
                        </span>
                      )}
                      {trx.status === 'pending' && (
                        <span className="badge badge-light-warning px-2.5 py-1">
                          در حال پردازش
                        </span>
                      )}
                      {trx.status === 'failed' && (
                        <span className="badge badge-light-danger px-2.5 py-1">
                          ناموفق
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-end">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-gray-400 hover:text-gray-600"
                      >
                        <MoreHorizontal className="size-4" />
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
  );
}
