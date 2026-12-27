// Website layout for signed-in normal users (no dashboard sidebar).
import { Outlet } from "react-router-dom";
import UserFooter from "../components/UserFooter";
import UserNavbar from "../components/UserNavbar";

export default function UserLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <UserNavbar />
      <main className="flex-1"><Outlet /></main>
      <UserFooter />
    </div>
  );
}
