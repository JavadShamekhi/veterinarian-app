import { ReactNode } from 'react';
import { useRole } from '@/auth/role-context.tsx'; // Ensure this path is correct
import {
  CheckCircle2,
  Circle,
  PawPrint,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Define the role type structure
interface RoleItem {
  id: 'admin' | 'veterinarian' | 'client';
  icon: any; // Lucide Icon component
  title: string;
  description: string;
  color: string; // To give each role a distinct look
}

export function RoleSwitcherDropdown({ trigger }: { trigger: ReactNode }) {
  const { role, switchRole } = useRole();
  const navigate = useNavigate();

  const items: RoleItem[] = [
    {
      id: 'admin',
      icon: ShieldCheck,
      title: 'مدیر سیستم',
      description: 'دسترسی کامل به تمام بخش‌ها',
      color: 'text-blue-600 bg-blue-100 border-blue-200',
    },
    {
      id: 'veterinarian',
      icon: Stethoscope,
      title: 'دامپزشک',
      description: 'مدیریت نوبت‌ها و ویزیت‌ها',
      color: 'text-green-600 bg-green-100 border-green-200',
    },
    {
      id: 'client',
      icon: PawPrint,
      title: 'صاحب پت',
      description: 'مشاهده پت‌ها و سوابق',
      color: 'text-orange-600 bg-orange-100 border-orange-200',
    },
  ];

  const handleSwitch = (newRole: 'admin' | 'veterinarian' | 'client') => {
    if (role !== newRole) {
      switchRole(newRole);

      if (newRole === 'client') {
        navigate('/client/dashboard');
      } else if (newRole === 'veterinarian') {
        navigate('/veterinarian/dashboard');
      } else if (newRole === 'admin') {
        navigate('/');
      }

      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent className="w-[325px] p-0" side="bottom" align="end">
        {/* Header */}
        <div className="flex items-center justify-between gap-2.5 text-xs text-secondary-foreground font-medium px-5 py-3 border-b border-b-border">
          <span>نقش‌های در دسترس</span>
          <span>وضعیت</span>
        </div>

        {/* Scrollable Body */}
        <div className="flex flex-col scrollable-y-auto max-h-[400px] divide-y divide-border">
          {items.map((item, index) => {
            const isActive = role === item.id;

            return (
              <div
                key={index}
                onClick={() => handleSwitch(item.id)}
                className={cn(
                  'flex items-center justify-between flex-wrap gap-2 px-5 py-3.5 cursor-pointer transition-colors',
                  isActive ? 'bg-accent/30' : 'hover:bg-accent/10',
                )}
              >
                <div className="flex items-center flex-wrap gap-2">
                  {/* Icon Container */}
                  <div
                    className={cn(
                      'flex items-center justify-center shrink-0 rounded-full border size-10',
                      item.color,
                    )}
                  >
                    <item.icon className="size-5" />
                  </div>

                  {/* Text Info */}
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        'text-sm font-semibold hover:text-primary-active',
                        isActive ? 'text-primary' : 'text-mono',
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="text-xs font-medium text-secondary-foreground">
                      {item.description}
                    </span>
                  </div>
                </div>

                {/* Status Indicator */}
                <div>
                  {isActive ? (
                    <CheckCircle2 className="size-5 text-primary fill-primary/10" />
                  ) : (
                    <Circle className="size-5 text-muted-foreground/30" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="grid p-5 border-t border-t-border">
          <Button asChild variant="outline" size="sm">
            <Link to="/panel/profile/personal-info">مدیریت پروفایل کاربری</Link>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
