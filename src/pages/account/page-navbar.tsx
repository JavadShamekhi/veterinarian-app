import { useMemo } from 'react';
import { useRole } from '@/auth/role-context.tsx';
import { Navbar } from '@/partials/navbar/navbar';
import { NavbarMenu } from '@/partials/navbar/navbar-menu';
import {
  MENU_SIDEBAR_DOCTORS,
  MENU_SIDEBAR_PET_OWNER,
} from '@/config/menu.config';
import { useSettings } from '@/providers/settings-provider';
import { Container } from '@/components/common/container';

const PageNavbar = () => {
  const { settings } = useSettings();
  const { role } = useRole();

  const currentMenu = useMemo(() => {
    if (role === 'veterinarian') return MENU_SIDEBAR_DOCTORS;
    if (role === 'client') return MENU_SIDEBAR_PET_OWNER;
    return [];
  }, [role]);
  const accountMenuConfig = currentMenu?.['3']?.children;

  if (accountMenuConfig && settings?.layout === 'demo1') {
    return (
      <Navbar>
        <Container>
          <NavbarMenu items={accountMenuConfig} />
        </Container>
      </Navbar>
    );
  } else {
    return <></>;
  }
};

export { PageNavbar };
