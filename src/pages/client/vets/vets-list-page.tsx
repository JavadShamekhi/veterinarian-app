import { useState } from 'react';
import {
  ChevronLeft,
  Filter,
  MapPin,
  Search,
  Star,
  Stethoscope,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

// Mock Data
const vets = [
  {
    id: 1,
    name: 'دکتر رضا کمالی',
    specialty: 'تخصص داخلی (سگ و گربه)',
    rating: 4.8,
    reviews: 124,
    location: 'تهران، ونک',
    isOnline: true,
    image: '/media/avatars/300-1.png',
    services: ['online', 'in-person'],
  },
  {
    id: 2,
    name: 'دکتر سارا امینی',
    specialty: 'پرندگان زینتی',
    rating: 4.9,
    reviews: 85,
    location: 'شیراز، معالی آباد',
    isOnline: false,
    image: '/media/avatars/300-2.png',
    services: ['in-person'],
  },
  {
    id: 3,
    name: 'دکتر علی موسوی',
    specialty: 'جراحی بافت نرم',
    rating: 4.5,
    reviews: 56,
    location: 'مشهد، وکیل آباد',
    isOnline: true,
    image: '/media/avatars/300-3.png',
    services: ['online'],
  },
];

export default function ClientVetListPage() {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          جستجوی دامپزشکان
        </h1>
        <p className="text-sm text-gray-500">
          بهترین متخصصان را بر اساس نیاز خود پیدا کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* LEFT COLUMN: FILTERS (Sidebar) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card border border-gray-200 dark:border-gray-800 sticky top-24">
            <div className="card-header px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <Filter className="size-4" /> فیلترها
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 text-red-500"
              >
                حذف فیلترها
              </Button>
            </div>
            <div className="card-body p-5 space-y-6">
              {/* Search Name */}
              <div className="space-y-2">
                <Label>نام پزشک</Label>
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                  <Input placeholder="جستجو..." className="pr-9" />
                </div>
              </div>

              <Separator />

              {/* Service Type */}
              <div className="space-y-3">
                <Label>نوع خدمت</Label>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Checkbox id="srv-online" />
                    <Label
                      htmlFor="srv-online"
                      className="font-normal cursor-pointer"
                    >
                      ویزیت آنلاین
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="srv-person" />
                    <Label
                      htmlFor="srv-person"
                      className="font-normal cursor-pointer"
                    >
                      مراجعه حضوری
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Specialty */}
              <div className="space-y-2">
                <Label>تخصص</Label>
                <Select>
                  <SelectTrigger className="w-full text-right">
                    <SelectValue placeholder="همه تخصص‌ها" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">داخلی (سگ و گربه)</SelectItem>
                    <SelectItem value="birds">پرندگان</SelectItem>
                    <SelectItem value="surgery">جراحی</SelectItem>
                    <SelectItem value="exotic">حیوانات خاص</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* City */}
              <div className="space-y-2">
                <Label>شهر / استان</Label>
                <Select>
                  <SelectTrigger className="w-full text-right">
                    <SelectValue placeholder="همه شهرها" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tehran">تهران</SelectItem>
                    <SelectItem value="shiraz">شیراز</SelectItem>
                    <SelectItem value="mashhad">مشهد</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">اعمال فیلتر</Button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS GRID */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {vets.map((vet) => (
            <div
              key={vet.id}
              className="card border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all group"
            >
              <div className="card-body p-6 flex flex-col gap-4 items-center text-center">
                {/* Avatar & Badge */}
                <div className="relative">
                  <div className="size-24 rounded-full p-1 border-2 border-dashed border-gray-200 group-hover:border-primary transition-colors">
                    <img
                      src={vet.image}
                      alt={vet.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  {vet.isOnline && (
                    <span
                      className="absolute bottom-1 right-1 flex size-4 rounded-full bg-green-500 ring-2 ring-white dark:ring-gray-900"
                      title="آنلاین"
                    />
                  )}
                </div>

                {/* Info */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                    {vet.name}
                  </h3>
                  <span className="text-sm text-gray-500">{vet.specialty}</span>
                </div>

                {/* Rating & Location */}
                <div className="flex items-center justify-center gap-4 text-xs w-full">
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 px-2 py-1 rounded-md">
                    <Star className="size-3.5 fill-yellow-500 text-yellow-500" />
                    <span className="font-bold">{vet.rating}</span>
                    <span className="text-gray-400">({vet.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin className="size-3.5" />
                    {vet.location}
                  </div>
                </div>

                <Separator />

                {/* Services Tags */}
                <div className="flex flex-wrap justify-center gap-2">
                  {vet.services.includes('online') && (
                    <Badge
                      variant="secondary"
                      className="gap-1 font-normal bg-blue-50 text-blue-700 hover:bg-blue-100"
                    >
                      <Video className="size-3" /> آنلاین
                    </Badge>
                  )}
                  {vet.services.includes('in-person') && (
                    <Badge
                      variant="secondary"
                      className="gap-1 font-normal bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                      <Stethoscope className="size-3" /> حضوری
                    </Badge>
                  )}
                </div>

                {/* Action Button */}
                <Button className="w-full gap-2 mt-2" asChild>
                  <Link to={`/client/vets/${vet.id}`}>
                    مشاهده پروفایل
                    <ChevronLeft className="size-4 mr-auto" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
