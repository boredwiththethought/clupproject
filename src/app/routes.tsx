import { Routes, Route } from "react-router";
import { TrainerLayout } from "./components/TrainerLayout";
import { AdminLayout } from "./components/AdminLayout";
import TrainerDashboard from "./pages/TrainerDashboard";
import Schedule from "./pages/Schedule";
import Clients from "./pages/Clients";
import TrainingPrograms from "./pages/TrainingPrograms";
import Finance from "./pages/Finance";
import TrainerProfile from "./pages/TrainerProfile";
import TrainerNotifications from "./pages/TrainerNotifications";
import AdminDashboard from "./pages/AdminDashboard";
import ManageTrainers from "./pages/ManageTrainers";
import ManageClients from "./pages/ManageClients";
import AdminSchedule from "./pages/AdminSchedule";
import AdminAnalytics from "./pages/AdminAnalytics";
import ManagePlans from "./pages/ManagePlans";
import AdminSettings from "./pages/AdminSettings";
import RoleSelection from "./pages/RoleSelection";

export function AppRoutes() {
  return (
    <Routes>
      {/* Home - Role Selection */}
      <Route path="/" element={<RoleSelection />} />

      {/* Trainer Routes */}
      <Route path="/trainer/*" element={
        <TrainerLayout>
          <Routes>
            <Route path="/" element={<TrainerDashboard />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/programs" element={<TrainingPrograms />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/notifications" element={<TrainerNotifications />} />
            <Route path="/profile" element={<TrainerProfile />} />
          </Routes>
        </TrainerLayout>
      } />

      {/* Admin Routes */}
      <Route path="/admin/*" element={
        <AdminLayout>
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/trainers" element={<ManageTrainers />} />
            <Route path="/clients" element={<ManageClients />} />
            <Route path="/schedule" element={<AdminSchedule />} />
            <Route path="/analytics" element={<AdminAnalytics />} />
            <Route path="/plans" element={<ManagePlans />} />
            <Route path="/settings" element={<AdminSettings />} />
          </Routes>
        </AdminLayout>
      } />
    </Routes>
  );
}