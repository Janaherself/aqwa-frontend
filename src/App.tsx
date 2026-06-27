import { Routes, Route } from 'react-router-dom';
import AppLayout from './shared/components/AppLayout';
import LoginPage from './features/auth/LoginPage';
import DashboardPage from './features/dashboard/DashboardPage';
import MembersPage from './features/members/MembersPage';
import MemberDetailPage from './features/members/MemberDetailPage';
import PlansPage from './features/plans/PlansPage';
import OffersPage from './features/offers/OffersPage';
import StaffPage from './features/staff/StaffPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/members/:id" element={<MemberDetailPage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/staff" element={<StaffPage />} />
      </Route>
    </Routes>
  );
}
