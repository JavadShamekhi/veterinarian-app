import ClientAppointmentBookingPage from '@/pages/client/appointments/appointment-booking-page.tsx';
import ClientAppointmentsListPage from '@/pages/client/appointments/appointments-list-page.tsx';
import { ClientDashboardPage } from '@/pages/client/dashboard/dashboard-page.tsx';
import ClientHelpPage from '@/pages/client/help/help-page.tsx';
import ClientOnlineVisitCreatePage from '@/pages/client/online-visit/online-visit-create-page.tsx';
import ClientOnlineVisitDetailPage from '@/pages/client/online-visit/online-visit-detail-page.tsx';
import ClientOnlineVisitListPage from '@/pages/client/online-visit/online-visit-list-page.tsx';
import ClientPetDetailPage from '@/pages/client/pets/pet-detail-page.tsx';
import ClientPetsPage from '@/pages/client/pets/pets-page.tsx';
import ClientProfilePage from '@/pages/client/profile/profile-page.tsx';
import ClientSettingsPage from '@/pages/client/settings/settings-page.tsx';
import ClientVetProfilePage from '@/pages/client/vets/vet-profile-page.tsx';
import ClientVetListPage from '@/pages/client/vets/vets-list-page.tsx';
import ClientVisitsPage from '@/pages/client/visits/visits-page.tsx';
import ClientWalletPage from '@/pages/client/wallet/wallet-page.tsx';
import { Navigate, Route, Routes } from 'react-router-dom';

export function ClientRouting() {
  return (
    <Routes>
      {/* 1. Dashboard / خانه */}
      <Route path="dashboard" element={<ClientDashboardPage />} />

      {/* 2. My Pets / پت‌های من */}
      <Route path="pets">
        <Route index element={<ClientPetsPage />} />
        <Route path=":id" element={<ClientPetDetailPage />} />
      </Route>

      {/* 3. Online Visit / درخواست ویزیت آنلاین */}
      <Route path="online-visit">
        <Route index element={<ClientOnlineVisitListPage />} />
        <Route path="new" element={<ClientOnlineVisitCreatePage />} />
        <Route path=":id" element={<ClientOnlineVisitDetailPage />} />
      </Route>

      {/* 4. Appointments / نوبت‌های من */}
      <Route path="appointments">
        <Route index element={<ClientAppointmentsListPage />} />
        <Route path="new" element={<ClientAppointmentBookingPage />} />
      </Route>

      {/* 5. Vets / دامپزشکان */}
      <Route path="vets">
        <Route index element={<ClientVetListPage />} />
        <Route path=":id" element={<ClientVetProfilePage />} />
      </Route>

      {/* 6. Visits / ویزیت‌های من (History) */}
      <Route path="visits" element={<ClientVisitsPage />} />

      {/* 7. Wallet / امور مالی */}
      <Route path="wallet" element={<ClientWalletPage />} />

      {/* 8. Profile / پروفایل من */}
      <Route path="profile" element={<ClientProfilePage />} />

      {/* 9. Settings / تنظیمات */}
      <Route path="settings" element={<ClientSettingsPage />} />

      {/* 10. Help / راهنما */}
      <Route path="help" element={<ClientHelpPage />} />

      {/* Default Redirect: If user goes to /client, send them to dashboard */}
      <Route index element={<Navigate to="/client/dashboard" />} />
    </Routes>
  );
}
