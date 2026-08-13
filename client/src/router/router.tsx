import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router";
import Dashboard from "../pages/Dashboard";
import Authentication from "../pages/Authentication";
import Layout from "../layout/Layout";
import Profile from "../pages/Profile";
import Jobs from "../pages/Jobs";
import Calendar from "../pages/Calendar";
import Documents from "../pages/Documents";
import Settings from "../pages/Settings";
import ProtectedRoute from "../components/ProtectedRoute";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route path="" element={<Dashboard />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="documents" element={<Documents />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="login" element={<Authentication />} />
    </>,
  ),
);

export default router;
