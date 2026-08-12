import { Outlet } from "react-router";
import SideBar from "../components/SideBar";

function Layout() {
  return (
    <div className="flex min-h-screen">
      <SideBar />

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
