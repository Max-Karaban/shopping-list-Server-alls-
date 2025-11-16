import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import ListOverviewPage from "../pages/ListOverviewPage";
import ListDetailPage from "../pages/ListDetailPage";
import { useUser } from "../providers/UserProvider";
import Layout from "../components/Layout";

const ProtectedRoute = ({ children }) => {
  const { user } = useUser();
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/lists"
          element={
            <ProtectedRoute>
              <ListOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lists/:id"
          element={
            <ProtectedRoute>
              <ListDetailPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
