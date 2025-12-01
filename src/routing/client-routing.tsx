import PlaceholderPage from '@/pages/placeholder-page.tsx';
import { Navigate, Route, Routes } from 'react-router-dom';

export function ClientRouting() {
  return (
    <Routes>
      {/* 1. Dashboard / خانه */}
      <Route
        path="dashboard"
        element={<PlaceholderPage title="داشبورد (خانه)" />}
      />

      {/* 2. My Pets / پت‌های من */}
      <Route
        path="pets/*"
        element={<PlaceholderPage title="مدیریت پت‌های من" />}
      />

      {/* 3. Online Visit / درخواست ویزیت آنلاین */}
      <Route
        path="online-visit/*"
        element={<PlaceholderPage title="مشاوره و ویزیت آنلاین" />}
      />

      {/* 4. Appointments / نوبت‌های من */}
      <Route
        path="appointments/*"
        element={<PlaceholderPage title="نوبت‌دهی و تقویم" />}
      />

      {/* 5. Vets / دامپزشکان */}
      <Route
        path="vets/*"
        element={<PlaceholderPage title="جستجوی دامپزشک" />}
      />

      {/* 6. Visits / ویزیت‌های من (History) */}
      <Route
        path="visits/*"
        element={<PlaceholderPage title="سوابق ویزیت‌ها" />}
      />

      {/* 7. Wallet / امور مالی */}
      <Route
        path="wallet/*"
        element={<PlaceholderPage title="کیف پول و تراکنش‌ها" />}
      />

      {/* 8. Profile / پروفایل من */}
      <Route
        path="profile/*"
        element={<PlaceholderPage title="اطلاعات کاربری" />}
      />

      {/* 9. Settings / تنظیمات */}
      <Route
        path="settings/*"
        element={<PlaceholderPage title="تنظیمات حساب" />}
      />

      {/* 10. Help / راهنما */}
      <Route
        path="help/*"
        element={<PlaceholderPage title="راهنما و پشتیبانی" />}
      />

      {/* Default Redirect: If user goes to /client, send them to dashboard */}
      <Route index element={<Navigate to="/client/dashboard" />} />
    </Routes>
  );
}
