import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Download,
  FileText,
  History,
  Plus,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

// Helper for currency
const formatPrice = (value: number) => {
  return new Intl.NumberFormat('fa-IR').format(value);
};

// Mock Data
const transactions = [
  {
    id: 'TRX-101',
    title: 'شارژ کیف پول',
    type: 'deposit', // deposit (charge) or payment (spend)
    amount: 500000,
    date: '۱۴ مهر ۱۴۰۳ - ۱۰:۳۰',
    status: 'success',
    description: 'افزایش اعتبار از درگاه بانک ملت',
  },
  {
    id: 'TRX-102',
    title: 'پرداخت ویزیت آنلاین',
    type: 'payment',
    amount: 150000,
    date: '۱۲ مهر ۱۴۰۳ - ۱۸:۱۵',
    status: 'success',
    description: 'ویزیت برای جسی (دکتر کمالی)',
  },
  {
    id: 'TRX-103',
    title: 'خرید از فروشگاه',
    type: 'payment',
    amount: 320000,
    date: '۱۰ مهر ۱۴۰۳ - ۰۹:۰۰',
    status: 'success',
    description: 'خرید غذای خشک رویال کنین',
  },
  {
    id: 'TRX-104',
    title: 'شارژ کیف پول',
    type: 'deposit',
    amount: 200000,
    date: '۰۵ مهر ۱۴۰۳ - ۱۱:۲۰',
    status: 'failed',
    description: 'ناموفق - بازگشت به حساب',
  },
];

export default function ClientWalletPage() {
  const [chargeAmount, setChargeAmount] = useState('');

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-8 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Wallet className="size-6 text-primary" />
          کیف پول و پرداخت‌ها
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت اعتبار حساب و مشاهده سوابق پرداخت.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Wallet Card & Actions (1 Col) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Wallet Balance Card */}
          <div className="card overflow-hidden border-0 shadow-lg bg-gradient-to-br from-gray-900 to-gray-800 text-white dark:from-black dark:to-gray-900">
            <div className="card-body p-6 flex flex-col gap-6 relative">
              {/* Decorative Circle */}
              <div className="absolute -top-10 -right-10 size-40 rounded-full bg-white/5 blur-3xl" />

              <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-2 opacity-80">
                  <CreditCard className="size-5" />
                  <span className="text-sm font-medium">موجودی فعلی</span>
                </div>
                <img
                  src="/media/app/mini-logo.svg"
                  className="h-6 opacity-50 grayscale invert"
                  alt="logo"
                />
              </div>

              <div className="flex flex-col gap-1 z-10">
                <span className="text-4xl font-bold tracking-tight">
                  {formatPrice(230000)}
                </span>
                <span className="text-sm opacity-60">تومان</span>
              </div>

              <div className="pt-4 z-10">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 font-bold gap-2">
                      <Plus className="size-4" />
                      افزایش موجودی
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                      <DialogTitle>شارژ کیف پول</DialogTitle>
                      <DialogDescription>
                        مبلغ مورد نظر جهت افزایش اعتبار را وارد کنید.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="grid gap-2">
                        <Label>مبلغ (تومان)</Label>
                        <Input
                          placeholder="مثلاً: ۱۰۰,۰۰۰"
                          className="text-left text-lg font-bold font-mono"
                          value={chargeAmount}
                          onChange={(e) => setChargeAmount(e.target.value)}
                        />
                      </div>
                      {/* Quick Select Buttons */}
                      <div className="flex flex-wrap gap-2">
                        {[50000, 100000, 200000, 500000].map((amt) => (
                          <Button
                            key={amt}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            onClick={() =>
                              setChargeAmount(amt.toLocaleString())
                            }
                          >
                            {formatPrice(amt)}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="w-full">
                        انتقال به درگاه پرداخت
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card border border-gray-200 dark:border-gray-800">
            <div className="card-body p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500">
                  <div className="size-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                    <ArrowUpRight className="size-4" />
                  </div>
                  <span className="text-sm">هزینه کل ماه</span>
                </div>
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  {formatPrice(470000)}{' '}
                  <span className="text-xs font-normal text-gray-400">
                    تومان
                  </span>
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500">
                  <div className="size-8 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                    <ArrowDownLeft className="size-4" />
                  </div>
                  <span className="text-sm">مجموع شارژ</span>
                </div>
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  {formatPrice(700000)}{' '}
                  <span className="text-xs font-normal text-gray-400">
                    تومان
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Transaction History (2 Cols) */}
        <div className="lg:col-span-2">
          <div className="card border border-gray-200 dark:border-gray-800 h-full">
            <div className="card-header px-6 py-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <History className="size-5 text-gray-500" />
                تراکنش‌های اخیر
              </h3>
              <Button variant="ghost" size="sm" className="text-xs h-8">
                مشاهده همه
              </Button>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table w-full align-middle">
                  <thead className="bg-gray-50 dark:bg-gray-900/50 text-xs text-gray-500">
                    <tr>
                      <th className="px-6 py-4 text-start">شرح تراکنش</th>
                      <th className="px-6 py-4 text-center">مبلغ</th>
                      <th className="px-6 py-4 text-center">تاریخ</th>
                      <th className="px-6 py-4 text-end">وضعیت</th>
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
                                  : 'bg-gray-100 text-gray-600 dark:bg-gray-800'
                              }`}
                            >
                              {trx.type === 'deposit' ? (
                                <TrendingUp className="size-5" />
                              ) : (
                                <FileText className="size-5" />
                              )}
                            </div>
                            <div className="flex flex-col gap-0.5">
                              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                                {trx.title}
                              </span>
                              <span className="text-xs text-gray-500 line-clamp-1">
                                {trx.description}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div
                            className={`font-bold font-mono text-sm ${
                              trx.type === 'deposit'
                                ? 'text-green-600'
                                : 'text-gray-900 dark:text-gray-100'
                            }`}
                          >
                            {trx.type === 'deposit' ? '+' : '-'}
                            {formatPrice(trx.amount)}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-xs text-gray-500 font-mono">
                          {trx.date}
                        </td>
                        <td className="px-6 py-4 text-end">
                          <div className="flex items-center justify-end gap-3">
                            {trx.status === 'success' ? (
                              <Badge
                                variant="outline"
                                className="border-green-200 text-green-700 bg-green-50"
                              >
                                موفق
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="border-red-200 text-red-700 bg-red-50"
                              >
                                ناموفق
                              </Badge>
                            )}
                            {trx.status === 'success' &&
                              trx.type === 'payment' && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-8 text-gray-400 hover:text-primary"
                                  title="دانلود فاکتور"
                                >
                                  <Download className="size-4" />
                                </Button>
                              )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
