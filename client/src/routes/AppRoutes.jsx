// Every page address in the app.
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { GuestRoute } from "../components/ProtectedRoute";
import AppLayout from "../layouts/AppLayout";
import PublicLayout from "../layouts/PublicLayout";
import AddBookingPage from "../pages/AddBookingPage";
import AddPropertyPage from "../pages/AddPropertyPage";
import AddTenantPage from "../pages/AddTenantPage";
import BookingDetailsPage from "../pages/BookingDetailsPage";
import BookingsPage from "../pages/BookingsPage";
import DashboardPage from "../pages/DashboardPage";
import EditBookingPage from "../pages/EditBookingPage";
import EditPropertyPage from "../pages/EditPropertyPage";
import EditTenantPage from "../pages/EditTenantPage";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import ProfilePage from "../pages/ProfilePage";
import PropertiesPage from "../pages/PropertiesPage";
import PropertyDetailsPage from "../pages/PropertyDetailsPage";
import RegisterPage from "../pages/RegisterPage";
import TenantDetailsPage from "../pages/TenantDetailsPage";
import TenantsPage from "../pages/TenantsPage";
import UserHomePage from "../pages/UserHomePage";
import UsersPage from "../pages/UsersPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route element={<GuestRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route element={<ProtectedRoute roles={["user"]} />}>
            <Route path="home" element={<UserHomePage />} />
          </Route>
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="properties/new" element={<AddPropertyPage />} />
          <Route path="properties/:id" element={<PropertyDetailsPage />} />
          <Route path="properties/:id/edit" element={<EditPropertyPage />} />
          <Route path="tenants" element={<TenantsPage />} />
          <Route path="tenants/new" element={<AddTenantPage />} />
          <Route path="tenants/:id" element={<TenantDetailsPage />} />
          <Route path="tenants/:id/edit" element={<EditTenantPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="bookings/new" element={<AddBookingPage />} />
          <Route path="bookings/:id" element={<BookingDetailsPage />} />
          <Route path="bookings/:id/edit" element={<EditBookingPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
