import { useState } from 'react';
import { ArrowRight, Stethoscope, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function ClientOnlineVisitCreatePage() {
  const [selectedPet, setSelectedPet] = useState('1');

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/client/online-visit">
            <ArrowRight className="size-5 text-gray-500" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          ایجاد درخواست ویزیت
        </h1>
      </div>

      <div className="card border border-gray-200 dark:border-gray-800">
        <div className="card-body p-6 md:p-8 space-y-8">
          {/* 1. Select Pet */}
          <div className="space-y-4">
            <Label className="text-base font-bold">۱. انتخاب پت</Label>
            <RadioGroup
              defaultValue="1"
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              onValueChange={setSelectedPet}
            >
              {[
                { id: '1', name: 'جسی', type: 'سگ', img: '🐕' },
                { id: '2', name: 'لوسی', type: 'گربه', img: '🐈' },
                { id: '3', name: 'تدی', type: 'همستر', img: '🐹' },
              ].map((pet) => (
                <div key={pet.id}>
                  <RadioGroupItem
                    value={pet.id}
                    id={`pet-${pet.id}`}
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor={`pet-${pet.id}`}
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 hover:bg-white dark:hover:bg-gray-800 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all"
                  >
                    <span className="text-3xl">{pet.img}</span>
                    <span className="font-bold">{pet.name}</span>
                    <span className="text-xs text-gray-500">{pet.type}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* 2. Issue Details */}
          <div className="space-y-4">
            <Label className="text-base font-bold">۲. جزئیات مشکل</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>نوع مشکل</Label>
                <Select>
                  <SelectTrigger className="text-right">
                    <SelectValue placeholder="انتخاب کنید..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="digestive">
                      گوارشی (استفراغ/اسهال)
                    </SelectItem>
                    <SelectItem value="skin">پوست و مو</SelectItem>
                    <SelectItem value="behavioral">رفتاری</SelectItem>
                    <SelectItem value="emergency">اورژانسی / تصادف</SelectItem>
                    <SelectItem value="checkup">چکاپ عمومی</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>عنوان کوتاه</Label>
                <Input
                  placeholder="مثلاً: بی حالی شدید"
                  className="text-right"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>توضیحات کامل</Label>
              <Textarea
                placeholder="علائم، زمان شروع و هر جزئیاتی که به پزشک کمک می‌کند..."
                className="min-h-[120px] text-right"
              />
            </div>
          </div>

          {/* 3. Attachments */}
          <div className="space-y-4">
            <Label className="text-base font-bold">۳. پیوست‌ها (اختیاری)</Label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer">
              <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-3">
                <UploadCloud className="size-5" />
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                عکس، ویدیو یا نتایج آزمایش را اینجا رها کنید
              </p>
              <p className="text-xs text-gray-400 mt-1">حداکثر ۱۰ مگابایت</p>
            </div>
          </div>

          {/* 4. Select Vet */}
          <div className="space-y-4">
            <Label className="text-base font-bold">۴. انتخاب پزشک</Label>
            <RadioGroup defaultValue="auto">
              <div className="flex items-center space-x-2 space-x-reverse border border-gray-200 dark:border-gray-800 p-4 rounded-lg bg-white dark:bg-gray-900">
                <RadioGroupItem value="auto" id="r-auto" />
                <Label
                  htmlFor="r-auto"
                  className="flex items-center gap-2 cursor-pointer w-full"
                >
                  <div className="size-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    <Stethoscope className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">
                      پیشنهاد هوشمند سیستم (سریع‌ترین پاسخ)
                    </span>
                    <span className="text-xs text-gray-500">
                      درخواست برای اولین پزشک در دسترس ارسال می‌شود.
                    </span>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse border border-gray-200 dark:border-gray-800 p-4 rounded-lg bg-white dark:bg-gray-900 opacity-60">
                <RadioGroupItem value="specific" id="r-specific" disabled />
                <Label
                  htmlFor="r-specific"
                  className="flex items-center gap-2 w-full"
                >
                  <div className="size-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <Stethoscope className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-400">
                      انتخاب پزشک خاص
                    </span>
                    <span className="text-xs text-gray-400">
                      در حال حاضر فقط انتخاب هوشمند فعال است.
                    </span>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">هزینه ویزیت آنلاین</span>
              <span className="text-lg font-bold text-primary">
                ۱۵۰,۰۰۰ تومان
              </span>
            </div>
            <Button size="lg" className="px-8">
              ثبت و پرداخت
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
