import { VeterinarianAppointmentsPage } from '@/pages/veterinarian/appointments/appointments-page.tsx';
import { VeterinarianDashboardPage } from '@/pages/veterinarian/dashboard/dashboard-page.tsx';
import { VeterinerianHelpPage } from '@/pages/veterinarian/help/help-page.tsx';
import { VeterinarianProfilePage } from '@/pages/veterinarian/profile/profile-page.tsx';
import { VeterinarianReviewsPage } from '@/pages/veterinarian/reviews/reviews-page.tsx';
import { VeterinarianServicesPage } from '@/pages/veterinarian/services/services-pages.tsx';
import { VeterinarianSettingsPage } from '@/pages/veterinarian/settings/settings-page.tsx';
import { VeterinarianTicketDetailPage } from '@/pages/veterinarian/tickets/ticket-detail-page.tsx';
import { VeterinarianTicketListPage } from '@/pages/veterinarian/tickets/ticket-list-page.tsx';
import { VeterinarianWalletPage } from '@/pages/veterinarian/wallet/wallet-page.tsx';
import { Navigate, Route, Routes } from 'react-router-dom';

export function VeterinarianRouting() {
  return (
    <Routes>
      {/* 1. Dashboard / خانه */}
      <Route path="dashboard" element={<VeterinarianDashboardPage />} />

      {/* 2. Tickets / تیکت‌ها */}
      <Route path="tickets">
        <Route index element={<VeterinarianTicketListPage />} />
        <Route path=":id" element={<VeterinarianTicketDetailPage />} />
      </Route>

      {/* 3. Appointments / نوبت‌دهی */}
      <Route path="appointments" element={<VeterinarianAppointmentsPage />} />

      {/* 4. Profile / پروفایل دامپزشک */}
      <Route path="profile" element={<VeterinarianProfilePage />} />

      {/* 5. Services / تعرفه‌ها */}
      <Route path="services" element={<VeterinarianServicesPage />} />

      {/* 6. Wallet / امور مالی */}
      <Route path="wallet" element={<VeterinarianWalletPage />} />

      {/* 7. Reviews / نظرات */}
      <Route path="reviews" element={<VeterinarianReviewsPage />} />

      {/* 8. Settings / تنظیمات */}
      <Route path="settings" element={<VeterinarianSettingsPage />} />

      {/* 9. Help / راهنما */}
      <Route path="help" element={<VeterinerianHelpPage />} />

      {/* Default Redirect: If user goes to /veterinarian, send to dashboard */}
      <Route index element={<Navigate to="/veterinarian/dashboard" />} />
    </Routes>
  );
}
