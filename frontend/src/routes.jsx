import { createBrowserRouter } from 'react-router-dom';
import Root from './Root';
import AppLayout from './components/AppLayout'; // Use the new unified layout
import Landing from './pages/Landing';
import UserHome from './pages/UserHome';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/student/Dashboard';
import NewComplaint from './pages/student/NewComplaint';
import ComplaintDetail from './pages/student/ComplaintDetail';
import AdminDashboard from './pages/admin/AdminDashboard';
import Whitelist from './pages/admin/Whitelist';
import PublicComplaints from './pages/PublicComplaints';
import Profile from './pages/Profile';

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      {
        element: <AppLayout />,
        children: [
          // Public routes
          { path: '/', element: <Landing /> },
          { path: 'login', element: <Login /> },
          { path: 'register', element: <Register /> },
          
          // Publicly accessible routes
          { path: 'complaints', element: <PublicComplaints /> },
          { path: 'complaints/:id', element: <ComplaintDetail /> },

          // Protected routes for all authenticated users
          {
            element: <ProtectedRoute />,
            children: [
              { path: 'home', element: <UserHome /> },
              { path: 'profile', element: <Profile /> },
              // Student-specific nested routes
              {
                path: 'me',
                children: [
                  { index: true, element: <Dashboard /> },
                  { path: 'new', element: <NewComplaint /> },
                  { path: 'complaints/:id', element: <ComplaintDetail /> },
                ]
              }
            ]
          },

          // Protected admin routes
          {
            element: <ProtectedRoute role="admin" />,
            children: [
              { path: 'admin', element: <AdminDashboard /> },
              { path: 'whitelist', element: <Whitelist /> }
            ]
          }
        ]
      }
    ]
  }
]);
