import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";

import Dashboard from "../pages/Dashboard";
import Hotels from "../pages/Hotels";
import Login from "../pages/Login";
import Register from "../pages/Register";
import HotelDetails from "../pages/HotelDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 AUTH PAGES (sans sidebar) */}
        <Route
          path="/login"
          element={
            <AuthLayout>
              <Login />
            </AuthLayout>
          }
        />

        <Route
          path="/register"
          element={
            <AuthLayout>
              <Register />
            </AuthLayout>
          }
        />

        {/* 🧠 DASHBOARD PAGES (avec sidebar) */}
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Hotels />
            </DashboardLayout>
          }
        />

        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />

      <Route
        path="/hotels/:id"
        element={
          <DashboardLayout>
            <HotelDetails />
          </DashboardLayout>
        }
      />

      </Routes>
    </BrowserRouter>
  );
}
