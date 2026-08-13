import {
  House,
  BriefcaseBusiness,
  CalendarDays,
  FileText,
  Settings,
  CircleUser,
  CircleArrowDown,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

function SideBar() {
  const navigation = [
    { name: "Dashboard", path: "/", icon: House },
    { name: "Jobs", path: "/jobs", icon: BriefcaseBusiness },
    { name: "Calendar", path: "/calendar", icon: CalendarDays },
    { name: "Documents", path: "/documents", icon: FileText },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isLoggedIn = !!token;
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  return (
    <aside className="flex h-screen w-64 flex-col bg-[#111038] p-4 text-white">
      <div className="mb-8 flex items-center gap-3">
        <img
          src="/TrackHire_logo.png"
          alt="TrackHire"
          className="h-9 w-9 rounded-lg"
        />

        <h1 className="text-xl font-bold">TrackHire</h1>
      </div>
      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-3 rounded-lg bg-purple-600 px-3 py-2.5 text-white"
                  : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-300 hover:bg-purple-900"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="mt-auto">
        {isLoggedIn ? (
          <div className="relative flex items-center">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-3 rounded-lg bg-purple-600 px-3 py-2.5 text-white"
                  : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-300 hover:bg-purple-900"
              }
            >
              <CircleUser />

              <div>
                <p className="text-sm font-semibold text-white">{user?.name}</p>

                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
            </NavLink>

            <button
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="rounded-lg p-2 text-gray-300 hover:bg-purple-900"
            >
              <CircleArrowDown
                size={20}
                className={`transition-transform ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {isProfileOpen && (
              <div className="absolute bottom-full right-0 mb-2 rounded-lg bg-white p-2 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                  }}
                  className="rounded-md px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <NavLink
            to="/login"
            className="block rounded-lg px-3 py-2.5 text-gray-300 hover:bg-purple-900"
          >
            Sign in
          </NavLink>
        )}
      </div>
    </aside>
  );
}

export default SideBar;
