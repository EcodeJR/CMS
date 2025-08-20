import { createBrowserRouter } from 'react-router-dom';
import AuthProvider from './context/AuthProvider';
import Layout from './components/Layout';
import Home from './pages/Home';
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
    path: '/',
    element: <AuthProvider><Layout /></AuthProvider>,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
            { path: 'complaints', element: <PublicComplaints /> },
      { path: 'complaints/:id', element: <ComplaintDetail /> },
      
      // Protected student routes
      { 
        element: <ProtectedRoute />, 
        children: [
          { path: 'me', element: <Dashboard /> },
          { path: 'me/new', element: <NewComplaint /> },
                    { path: 'me/complaints/:id', element: <ComplaintDetail /> },
          { path: 'profile', element: <Profile /> }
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
]);
