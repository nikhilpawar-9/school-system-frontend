import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LogOut } from "lucide-react";
import { clearAuthCredentials } from "../store/authSlice";
import { SIDEBAR_MENU } from "./sidebarConfig";

export default function DashboardLayout({ children }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const roleKey = (user?.role || "").toUpperCase().replace("ROLE_", "");
  const menuItems = SIDEBAR_MENU[roleKey] || [];

  const handleLogout = () => {
    dispatch(clearAuthCredentials());
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-60 bg-indigo-950 text-white hidden md:flex flex-col">
        <div className="p-5 font-bold text-lg border-b border-white/10">
          Master School
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                  active
                    ? "bg-indigo-700 text-white font-medium"
                    : "text-indigo-200 hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              {user?.fullname || user?.email || "User"}
            </p>
            <p className="text-xs text-slate-500 uppercase">{roleKey}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-slate-700 hover:text-red-600 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}