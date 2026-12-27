// Signed-in admins keep the unchanged dashboard layout; normal users get the website layout.
import { useAuth } from "../hooks/useAuth";
import DashboardLayout from "./DashboardLayout";
import UserLayout from "./UserLayout";

export default function AppLayout() {
  const { user } = useAuth();
  return user?.role === "admin" ? <DashboardLayout /> : <UserLayout />;
}
