import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PlantationProvider } from './context/PlantationContext';
import Layout from './components/Layout';

import LandingPage from './pages/LandingPage';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PlantationsPage from './pages/PlantationsPage';
import TreesPage from './pages/TreesPage';
import AddTreePage from './pages/AddTreePage';
import TreeDetailsPage from './pages/TreeDetailsPage';
import UpdateTreePage from './pages/UpdateTreePage';

export default function App() {
  return (
    <PlantationProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing, Welcome & Login pages outside main layout */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Main App Layout */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/plantations" element={<PlantationsPage />} />
            <Route path="/trees" element={<TreesPage />} />
            <Route path="/add-tree" element={<AddTreePage />} />
            <Route path="/trees/:id" element={<TreeDetailsPage />} />
            <Route path="/trees/:id/edit" element={<UpdateTreePage />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PlantationProvider>
  );
}
