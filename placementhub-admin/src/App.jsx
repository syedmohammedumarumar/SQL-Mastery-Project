import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { PermissionProvider } from './context/PermissionContext';
import { NotificationProvider } from './context/NotificationContext';
import { AdminProvider } from './context/AdminContext';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <PermissionProvider>
          <ThemeProvider>
            <NotificationProvider>
              <AdminProvider>
                <div className="app-container">
                  <AppRoutes />
                </div>
              </AdminProvider>
            </NotificationProvider>
          </ThemeProvider>
        </PermissionProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
