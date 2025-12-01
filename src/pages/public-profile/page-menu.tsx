import { useMemo } from 'react';
import { useRole } from '@/auth/role-context.tsx';
import { NavbarMenu } from '@/partials/navbar/navbar-menu';
import {
  MENU_SIDEBAR_CLIENT,
  MENU_SIDEBAR_VETERINARIAN,
} from '@/config/menu.config';

const PageMenu = () => {
  const { role } = useRole();
  const currentMenu = useMemo(() => {
    if (role === 'veterinarian') return MENU_SIDEBAR_VETERINARIAN;
    if (role === 'client') return MENU_SIDEBAR_CLIENT;
    return [];
  }, [role]);

  const accountMenuConfig = currentMenu?.['2']?.children;

  if (accountMenuConfig) {
    return <NavbarMenu items={accountMenuConfig} />;
  } else {
    return <></>;
  }
};

export { PageMenu };
