import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth-context';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Welcome to SCMS
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            {user ? (
              `Hello, ${user.fullName || 'User'}!`
            ) : (
              'Please sign in to manage your complaints'
            )}
          </p>
          
          {user ? (
            <div className="mt-12 grid gap-5 max-w-lg mx-auto lg:grid-cols-3 lg:max-w-none">
              <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-indigo-600">
                      {user.role === 'admin' ? 'Admin' : 'Student'}
                    </p>
                    <Link to={user.role === 'admin' ? '/admin' : '/me'} className="block mt-2">
                      <p className="text-xl font-semibold text-gray-900">
                        {user.role === 'admin' ? 'View Dashboard' : 'My Complaints'}
                      </p>
                      <p className="mt-3 text-base text-gray-500">
                        {user.role === 'admin'
                          ? 'Manage all complaints and system settings'
                          : 'View and manage your submitted complaints'}
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-indigo-600">
                      New {user.role === 'admin' ? 'Admin' : 'Complaint'}
                    </p>
                    <Link 
                      to={user.role === 'admin' ? '/whitelist' : '/me/new'} 
                      className="block mt-2"
                    >
                      <p className="text-xl font-semibold text-gray-900">
                        {user.role === 'admin' ? 'Add Admin' : 'Submit New'}
                      </p>
                      <p className="mt-3 text-base text-gray-500">
                        {user.role === 'admin'
                          ? 'Whitelist new admin emails'
                          : 'Submit a new complaint or request'}
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-indigo-600">
                      Profile
                    </p>
                    <div className="block mt-2">
                      <p className="text-xl font-semibold text-gray-900">
                        Your Account
                      </p>
                      <p className="mt-3 text-base text-gray-500">
                        Manage your profile and account settings
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 sm:flex sm:justify-center">
              <div className="rounded-md shadow">
                <Link
                  to="/login"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
                >
                  Sign in
                </Link>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <Link
                  to="/register"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Register
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
