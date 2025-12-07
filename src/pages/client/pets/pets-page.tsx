import { Activity, Calendar, ChevronLeft, PawPrint, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

// Mock Data
const pets = [
  {
    id: 1,
    name: 'جسی',
    type: 'سگ',
    breed: 'گلدن رتریور',
    age: '۳ سال',
    gender: 'نر',
    image: '/media/avatars/300-1.png',
    color: 'bg-orange-100 text-orange-600',
    nextVisit: '۱۲ مهر ۱۴۰۳',
  },
  {
    id: 2,
    name: 'لوسی',
    type: 'گربه',
    breed: 'پرشین',
    age: '۲ سال',
    gender: 'ماده',
    image: '/media/avatars/300-2.png',
    color: 'bg-blue-100 text-blue-600',
    nextVisit: null,
  },
  {
    id: 3,
    name: 'تدی',
    type: 'همستر',
    breed: 'سوری',
    age: '۱ سال',
    gender: 'نر',
    image: '/media/avatars/300-12.png',
    color: 'bg-green-100 text-green-600',
    nextVisit: null,
  },
];

export default function ClientPetsPage() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 lg:px-0 flex flex-col gap-8 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            پت‌های من
          </h1>
          <p className="text-sm text-gray-500">
            لیست حیوانات خانگی ثبت شده و مدیریت پرونده‌های پزشکی.
          </p>
        </div>
        <Button className="gap-2 w-full sm:w-auto">
          <Plus className="size-5" />
          افزودن پت جدید
        </Button>
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Render Pet Cards */}
        {pets.map((pet) => (
          <div
            key={pet.id}
            className="card group hover:shadow-md transition-all border border-gray-200 dark:border-gray-800"
          >
            <div className="card-body p-6 flex flex-col gap-6">
              {/* Top Section: Avatar & Basic Info */}
              <div className="flex items-center gap-4">
                <div
                  className={`size-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm ${pet.color}`}
                >
                  {/* Placeholder Icon if no image */}
                  <PawPrint className="size-8 opacity-80" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                    {pet.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md">
                      {pet.type}
                    </span>
                    <span>•</span>
                    <span>{pet.breed}</span>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs">سن</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {pet.age}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs">جنسیت</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {pet.gender}
                  </span>
                </div>
                <div className="flex flex-col gap-1 col-span-2 mt-2">
                  <span className="text-gray-400 text-xs">ویزیت بعدی</span>
                  <div className="flex items-center gap-2">
                    <Calendar className="size-3.5 text-primary" />
                    <span
                      className={`font-medium ${pet.nextVisit ? 'text-primary' : 'text-gray-500'}`}
                    >
                      {pet.nextVisit || 'تعیین نشده'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button
                variant="outline"
                className="w-full gap-2 group-hover:border-primary/50 group-hover:text-primary"
                asChild
              >
                <Link to={`/client/pets/${pet.id}`}>
                  <Activity className="size-4" />
                  مشاهده پرونده پزشکی
                  <ChevronLeft className="size-4 mr-auto" />
                </Link>
              </Button>
            </div>
          </div>
        ))}

        {/* Add New Empty State Card */}
        <div className="card border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/20 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-3 min-h-[280px]">
          <div className="size-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
            <Plus className="size-6 text-gray-400" />
          </div>
          <span className="font-bold text-gray-500">ثبت پت جدید</span>
        </div>
      </div>
    </div>
  );
}
