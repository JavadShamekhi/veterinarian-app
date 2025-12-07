import { useState } from 'react';
import { ArrowRight, Check, MapPin, Search, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

// Steps Enum
enum BookingStep {
  SELECT_VET = 1,
  SELECT_DETAILS = 2,
  SELECT_TIME = 3,
  CONFIRM = 4,
}

export default function ClientAppointmentBookingPage() {
  const [step, setStep] = useState<BookingStep>(BookingStep.SELECT_VET);
  const [selectedVet, setSelectedVet] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Helper to move steps
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 lg:px-0 flex flex-col gap-8 pb-10 text-right">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/client/appointments">
            <ArrowRight className="size-5 text-gray-500" />
          </Link>
        </Button>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            رزرو نوبت جدید
          </h1>
          <span className="text-xs text-gray-500">مرحله {step} از ۴</span>
        </div>
      </div>

      {/* Step Progress Bar */}
      <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      {/* STEP 1: SELECT VET */}
      {step === BookingStep.SELECT_VET && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input placeholder="جستجوی نام دامپزشک..." className="pr-10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                onClick={() => setSelectedVet(i.toString())}
                className={`card p-4 flex gap-4 cursor-pointer border transition-all ${selectedVet === i.toString() ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-800 hover:border-gray-300'}`}
              >
                <div className="size-16 rounded-xl bg-gray-200 shrink-0" />
                <div className="flex flex-col justify-center">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100">
                    دکتر رضا کمالی
                  </h3>
                  <span className="text-xs text-gray-500">
                    متخصص داخلی (سگ و گربه)
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="badge badge-light-primary text-[10px]">
                      آنلاین
                    </span>
                    <span className="badge badge-light-success text-[10px]">
                      حضوری
                    </span>
                  </div>
                </div>
                {selectedVet === i.toString() && (
                  <div className="mr-auto mt-1 text-primary">
                    <Check className="size-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-4">
            <Button
              onClick={nextStep}
              disabled={!selectedVet}
              className="w-full sm:w-auto"
            >
              مرحله بعد
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: SELECT PET & TYPE */}
      {step === BookingStep.SELECT_DETAILS && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4">
          <div className="card border border-gray-200 dark:border-gray-800 p-6 space-y-4">
            <Label className="font-bold text-base">انتخاب پت</Label>
            <RadioGroup
              defaultValue="1"
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {/* Pet Cards (Same as before) */}
              <div className="relative">
                <RadioGroupItem value="1" id="pet-1" className="peer sr-only" />
                <Label
                  htmlFor="pet-1"
                  className="block border-2 border-gray-100 p-4 rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-gray-50 text-center"
                >
                  <div className="text-2xl mb-2">🐕</div>
                  <span className="font-bold block">جسی</span>
                </Label>
              </div>
              {/* ... more pets */}
            </RadioGroup>
          </div>

          <div className="card border border-gray-200 dark:border-gray-800 p-6 space-y-4">
            <Label className="font-bold text-base">نوع نوبت</Label>
            <RadioGroup
              defaultValue="in-person"
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="relative">
                <RadioGroupItem
                  value="online"
                  id="type-online"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="type-online"
                  className="flex items-center gap-4 border-2 border-gray-100 p-4 rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-gray-50"
                >
                  <div className="size-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    <Video className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">ویزیت آنلاین</span>
                    <span className="text-xs text-gray-500">
                      مشاوره تصویری • ۱۵۰,۰۰۰ تومان
                    </span>
                  </div>
                </Label>
              </div>
              <div className="relative">
                <RadioGroupItem
                  value="in-person"
                  id="type-person"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="type-person"
                  className="flex items-center gap-4 border-2 border-gray-100 p-4 rounded-xl cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-gray-50"
                >
                  <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <MapPin className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">ویزیت حضوری</span>
                    <span className="text-xs text-gray-500">
                      معاینه در مطب • ۳۵۰,۰۰۰ تومان
                    </span>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={prevStep}>
              مرحله قبل
            </Button>
            <Button onClick={nextStep}>مرحله بعد</Button>
          </div>
        </div>
      )}

      {/* STEP 3: SELECT TIME */}
      {step === BookingStep.SELECT_TIME && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4">
          {/* Mock Calendar Strip */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {[0, 1, 2, 3, 4, 5].map((day) => (
              <div
                key={day}
                className={`flex flex-col items-center justify-center min-w-[70px] h-20 rounded-xl border cursor-pointer ${day === 1 ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-gray-900 border-gray-200'}`}
              >
                <span className="text-xs opacity-80">شنبه</span>
                <span className="font-bold text-lg">{14 + day}</span>
                <span className="text-[10px] opacity-80">مهر</span>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="card border border-gray-200 dark:border-gray-800 p-6">
            <Label className="font-bold text-base mb-4 block">
              ساعت‌های خالی (شنبه ۱۴ مهر)
            </Label>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {['10:00', '10:30', '11:00', '16:00', '16:30', '17:00'].map(
                (time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? 'primary' : 'outline'}
                    onClick={() => setSelectedTime(time)}
                    className="font-mono"
                  >
                    {time}
                  </Button>
                ),
              )}
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={prevStep}>
              مرحله قبل
            </Button>
            <Button onClick={nextStep} disabled={!selectedTime}>
              مرحله بعد
            </Button>
          </div>
        </div>
      )}

      {/* STEP 4: CONFIRM */}
      {step === BookingStep.CONFIRM && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4">
          <div className="card bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 p-8 flex flex-col items-center text-center gap-4">
            <div className="size-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <Check className="size-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              تایید نهایی اطلاعات
            </h2>
            <p className="text-sm text-gray-500">
              لطفاً اطلاعات زیر را بررسی و پرداخت را انجام دهید.
            </p>

            <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl p-4 border border-dashed border-gray-300 dark:border-gray-700 mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">پزشک:</span>
                <span className="font-bold">دکتر رضا کمالی</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">بیمار:</span>
                <span className="font-bold">جسی</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">زمان:</span>
                <span className="font-bold dir-ltr">14 مهر - 16:30</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">نوع:</span>
                <span className="font-bold">حضوری</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between text-base">
                <span className="font-bold text-gray-700">
                  مبلغ قابل پرداخت:
                </span>
                <span className="font-bold text-primary">۳۵۰,۰۰۰ تومان</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={prevStep}>
              اصلاح اطلاعات
            </Button>
            <Button size="lg" className="px-8 shadow-lg shadow-primary/20">
              پرداخت و رزرو نهایی
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
