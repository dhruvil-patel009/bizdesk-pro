import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100
      text-slate-900 dark:bg-slate-950 dark:text-white">

      <Sidebar />

      <div className="min-w-0 flex-1">
        <Header />

        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
