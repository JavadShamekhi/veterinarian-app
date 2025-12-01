import { useState } from 'react';
import {
  CornerDownLeft,
  MessageSquare,
  Send,
  Star,
  ThumbsUp,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

// ==========================================
// MOCK DATA
// ==========================================
interface Review {
  id: number;
  user: string;
  pet: string;
  date: string;
  rating: number;
  comment: string;
  reply: string | null; // null means no reply yet
}

const initialReviews: Review[] = [
  {
    id: 1,
    user: 'سارا محمدی',
    pet: 'گربه (لوسی)',
    date: '۲ ساعت پیش',
    rating: 5,
    comment:
      'دکتر بسیار باحوصله و خوش‌اخلاق بودن. تشخیصشون برای مشکل پوست لوسی عالی بود و خیلی زود خوب شد.',
    reply: null,
  },
  {
    id: 2,
    user: 'علی رضایی',
    pet: 'سگ (جسی)',
    date: 'دیروز',
    rating: 4,
    comment:
      'همه چیز خوب بود فقط کمی معطلی داشتیم توی مطب. کاش نوبت‌دهی دقیق‌تر انجام بشه.',
    reply:
      'سلام آقای رضایی، ممنون از بازخورد شما. بابت تاخیر پیش آمده عذرخواهی می‌کنیم، اون روز یک کیس اورژانسی داشتیم.',
  },
  {
    id: 3,
    user: 'مریم کاویانی',
    pet: 'همستر (تدی)',
    date: '۳ روز پیش',
    rating: 1,
    comment: 'اصلاً راضی نبودم. تشخیص اشتباه بود و مجبور شدم جای دیگه برم.',
    reply: null,
  },
  {
    id: 4,
    user: 'پویا امینی',
    pet: 'کاسکو',
    date: 'هفته پیش',
    rating: 5,
    comment: 'بهترین دامپزشکی که تا حالا دیدم. واقعاً متخصص پرندگان هستن.',
    reply: 'نظر لطف شماست جناب امینی. خوشحالم که کوکو حالش خوبه.',
  },
];

// ==========================================
// COMPONENT: STAR RATING HELPER
// ==========================================
const StarDisplay = ({
  rating,
  size = 4,
}: {
  rating: number;
  size?: number;
}) => {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-${size} ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'}`}
        />
      ))}
    </div>
  );
};

// ==========================================
// MAIN PAGE
// ==========================================
export function VeterinarianReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [filter, setFilter] = useState<'all' | 'unreplied'>('all');

  // State for replying
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  // Filter Logic
  const filteredReviews = reviews.filter((r) => {
    if (filter === 'unreplied') return r.reply === null;
    return true;
  });

  // Handle Send Reply
  const handleSendReply = (id: number) => {
    if (!replyText.trim()) return;

    const updatedReviews = reviews.map((r) =>
      r.id === id ? { ...r, reply: replyText } : r,
    );
    setReviews(updatedReviews);
    setReplyingTo(null);
    setReplyText('');
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-6 pb-10 text-right">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          نظرات و امتیازات
        </h1>
        <p className="text-sm text-gray-500">
          مدیریت بازخوردهای کاربران و پاسخ به نظرات ثبت شده.
        </p>
      </div>

      {/* 1. Statistics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Average Rating */}
        <div className="card border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-yellow-50 to-white dark:from-yellow-900/10 dark:to-gray-900">
          <div className="card-body p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                ۴.۸
              </span>
              <span className="text-xs text-gray-500">میانگین امتیاز کل</span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full text-yellow-600">
                <Star className="size-6 fill-yellow-600" />
              </div>
              <StarDisplay rating={5} />
            </div>
          </div>
        </div>

        {/* Total Reviews */}
        <div className="card border border-gray-200 dark:border-gray-800">
          <div className="card-body p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                ۱۴۲
              </span>
              <span className="text-xs text-gray-500">تعداد کل نظرات</span>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-600">
              <MessageSquare className="size-6" />
            </div>
          </div>
        </div>

        {/* Satisfaction Rate */}
        <div className="card border border-gray-200 dark:border-gray-800">
          <div className="card-body p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-green-600">۹۴٪</span>
              <span className="text-xs text-gray-500">رضایت کاربران</span>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-full text-green-600">
              <ThumbsUp className="size-6" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Reviews List Section */}
      <div className="flex flex-col gap-4">
        {/* Filters */}
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">
            لیست نظرات
          </h3>
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className="gap-2"
            >
              همه
            </Button>
            <Button
              variant={filter === 'unreplied' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('unreplied')}
              className="gap-2"
            >
              <MessageSquare className="size-4" />
              بدون پاسخ
            </Button>
          </div>
        </div>

        {/* List */}
        <div className="flex flex-col gap-4">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((item) => (
              <div
                key={item.id}
                className="card border border-gray-200 dark:border-gray-800 transition-shadow hover:shadow-sm"
              >
                <div className="card-body p-6 flex flex-col gap-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                        <User className="size-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 dark:text-gray-100 text-sm md:text-base">
                          {item.user}
                        </span>
                        <span className="text-xs text-gray-500">
                          پت: {item.pet} • {item.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <StarDisplay rating={item.rating} size={4} />
                      <span className="text-xs font-bold text-gray-400">
                        {item.rating}.0
                      </span>
                    </div>
                  </div>

                  {/* Comment Body */}
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-900/30 p-4 rounded-lg rounded-tr-none">
                    {item.comment}
                  </p>

                  {/* Reply Section */}
                  {item.reply ? (
                    // ALREADY REPLIED
                    <div className="flex flex-col gap-2 mt-2 mr-6 border-r-2 border-gray-200 dark:border-gray-700 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center">
                          <CornerDownLeft className="size-3 text-primary" />
                        </div>
                        <span className="text-xs font-bold text-primary">
                          پاسخ شما:
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.reply}
                      </p>
                    </div>
                  ) : (
                    // NO REPLY YET
                    <div className="mt-2">
                      {replyingTo === item.id ? (
                        // REPLY INPUT FORM
                        <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-top-2">
                          <Textarea
                            placeholder="پاسخ خود را بنویسید..."
                            className="min-h-[80px]"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            autoFocus
                          />
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setReplyingTo(null)}
                            >
                              انصراف
                            </Button>
                            <Button
                              size="sm"
                              className="gap-2"
                              onClick={() => handleSendReply(item.id)}
                            >
                              <Send className="size-3 rtl:-rotate-90" />
                              ارسال پاسخ
                            </Button>
                          </div>
                        </div>
                      ) : (
                        // REPLY BUTTON
                        <Button
                          variant="outline"
                          size="sm"
                          className="self-end gap-2 text-gray-500"
                          onClick={() => setReplyingTo(item.id)}
                        >
                          <CornerDownLeft className="size-4" />
                          پاسخ دادن
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
              <p className="text-gray-500">نظری یافت نشد.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
