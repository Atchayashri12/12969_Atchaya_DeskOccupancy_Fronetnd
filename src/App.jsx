import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { WebSocketProvider } from './context/WebSocketContext'
import { NotificationProvider } from './context/NotificationContext'
import ProtectedRoute from './components/shared/ProtectedRoute'
 
import Login from './pages/auth/Login'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import OfficeLayout from './pages/employee/OfficeLayout'
import BookingPage from './pages/employee/BookingPage'
import BookingStatus from './pages/employee/BookingStatus'
import DeskChangeRequestPage from './pages/employee/DeskChangeRequestPage'
 
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminBookingRequests from './pages/admin/AdminBookingRequests'
import AdminDeskManagement from './pages/admin/AdminDeskManagement'
import AdminLiveView from './pages/admin/AdminLiveView'
import AdminReports from './pages/admin/AdminReports'
import AdminAuditLogs from './pages/admin/AdminAuditLogs'
import AdminDeskChangeRequests from './pages/admin/AdminDeskChangeRequests'
import AdminUserManagement from './pages/admin/AdminUserManagement'
 
export default function App() {
  return (
    <AuthProvider>
      <WebSocketProvider>
        <NotificationProvider>
          <BrowserRouter>
            <Toaster position="top-right" toastOptions={{
              style: { background: '#27235c', color: '#fff', fontFamily: 'DM Sans' }
            }} />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Navigate to="/login" />} />
 
              {/* Employee Routes */}
              <Route element={<ProtectedRoute role="EMPLOYEE" />}>
                <Route path="/employee/dashboard"          element={<EmployeeDashboard />} />
                <Route path="/employee/layout"             element={<OfficeLayout />} />
                <Route path="/employee/book/:deskId"       element={<BookingPage />} />
                <Route path="/employee/booking-status"     element={<BookingStatus />} />
                <Route path="/employee/desk-change"        element={<DeskChangeRequestPage />} />
              </Route>
 
              {/* Admin Routes */}
              <Route element={<ProtectedRoute role="ADMIN" />}>
                <Route path="/admin/dashboard"             element={<AdminDashboard />} />
                <Route path="/admin/requests"              element={<AdminBookingRequests />} />
                <Route path="/admin/desks"                 element={<AdminDeskManagement />} />
                <Route path="/admin/live-view"             element={<AdminLiveView />} />
                <Route path="/admin/reports"               element={<AdminReports />} />
                <Route path="/admin/audit-logs"            element={<AdminAuditLogs />} />
                <Route path="/admin/desk-change-requests"  element={<AdminDeskChangeRequests />} />
                <Route path="/admin/users"                 element={<AdminUserManagement />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </WebSocketProvider>
    </AuthProvider>
  )
}
 