import { ReactNode, useMemo } from 'react';
import { useRole } from '@/auth/role-context.tsx';
import { useLocation } from 'react-router';
import {
  MENU_SIDEBAR_CLIENT,
  MENU_SIDEBAR_VETERINARIAN,
} from '@/config/menu.config';
import { useMenu } from '@/hooks/use-menu';

const Toolbar = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
      {children}
    </div>
  );
};

const ToolbarActions = ({ children }: { children: ReactNode }) => {
  return <div className="flex items-center gap-2.5">{children}</div>;
};

const ToolbarPageTitle = ({ text }: { text?: string }) => {
  const { pathname } = useLocation();
  const { getCurrentItem } = useMenu(pathname);
  const { role } = useRole();

  const currentMenu = useMemo(() => {
    if (role === 'veterinarian') return MENU_SIDEBAR_VETERINARIAN;
    if (role === 'client') return MENU_SIDEBAR_CLIENT;
    return [];
  }, [role]);
  const item = getCurrentItem(currentMenu);

  return (
    <h1 className="text-xl font-medium leading-none text-mono">
      {text ?? item?.title}
    </h1>
  );
};

const ToolbarDescription = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex items-center gap-2 text-sm font-normal text-secondary-foreground">
      {children}
    </div>
  );
};

const ToolbarHeading = ({ children }: { children: ReactNode }) => {
  return <div className="flex flex-col justify-center gap-2">{children}</div>;
};

export {
  Toolbar,
  ToolbarActions,
  ToolbarPageTitle,
  ToolbarHeading,
  ToolbarDescription,
};
