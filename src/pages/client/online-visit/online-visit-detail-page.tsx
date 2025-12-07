import {
  ArrowRight,
  MoreVertical,
  Paperclip,
  Send,
  Stethoscope,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function ClientOnlineVisitDetailPage() {
  const { id } = useParams();

  return (
    <div className="w-full max-w-[1000px] mx-auto px-4 lg:px-0 flex flex-col gap-4 h-[calc(100vh-120px)] text-right">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/client/online-visit">
              <ArrowRight className="size-5 text-gray-500" />
            </Link>
          </Button>
          <div>
            <h1 className="text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              مشکل گوارشی جسی
              <Badge
                variant="secondary"
                className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
              >
                در حال بررسی
              </Badge>
            </h1>
            <span className="text-xs text-gray-500">پزشک: دکتر رضا کمالی</span>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="size-5 text-gray-500" />
        </Button>
      </div>

      {/* Chat Area */}
      <div className="grow overflow-y-auto bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-6">
        {/* User Message (Right) */}
        <div className="flex gap-4">
          <div className="size-10 rounded-full bg-gray-200 flex-shrink-0" />
          <div className="flex flex-col gap-1 max-w-[85%]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                شما
              </span>
              <span className="text-xs text-gray-400">۱۰:۳۰</span>
            </div>
            <div className="bg-primary text-primary-foreground p-4 rounded-2xl rounded-tr-none shadow-sm text-sm leading-relaxed">
              سلام آقای دکتر. سگ من از دیشب غذا نخورده و حالش خوب نیست.
            </div>
          </div>
        </div>

        {/* Doctor Message (Left) */}
        <div className="flex flex-row-reverse gap-4">
          <div className="size-10 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
            <Stethoscope className="size-5 text-purple-600" />
          </div>
          <div className="flex flex-col gap-1 items-end max-w-[85%]">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">۱۰:۳۵</span>
              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                دکتر کمالی
              </span>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 leading-relaxed">
              سلام. آیا علائم دیگری مثل تب یا اسهال هم دارد؟ لطفاً دمای بدنش را
              چک کنید.
            </div>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-xl shadow-sm">
        <div className="relative">
          <Textarea
            placeholder="پیام خود را بنویسید..."
            className="min-h-[60px] max-h-[150px] resize-none pr-12 pl-14 py-3"
          />
          <div className="absolute right-3 bottom-3">
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-gray-400 hover:text-gray-600"
            >
              <Paperclip className="size-5" />
            </Button>
          </div>
          <div className="absolute left-3 bottom-3">
            <Button size="icon" className="size-8">
              <Send className="size-4 rtl:-rotate-90" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
