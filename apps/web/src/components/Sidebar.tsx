import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Warehouse,
  Users,
  Receipt,
  BarChart3,
  Settings,
  Building2
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Inventory", path: "/inventory", icon: Warehouse },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Billing", path: "/billing", icon: Receipt },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings }
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-16 shrink-0
      flex-col bg-slate-950 p-2 text-white
      md:w-64 md:p-4">

      <div className="mb-10 flex items-center gap-3
        p-2">
        <Building2 className="shrink-0 text-indigo-400" />
        <h1 className="hidden text-xl font-bold md:block">
          BizDesk Pro
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            title={item.name}
            aria-label={item.name}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg p-3
              transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800"
              }`
            }
          >
            <item.icon size={20} className="shrink-0" />
            <span className="hidden md:block">
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      <p className="hidden p-3 text-xs
        text-slate-500 md:block">
        BizDesk Pro v0.1.0
      </p>
    </aside>
  );
}
