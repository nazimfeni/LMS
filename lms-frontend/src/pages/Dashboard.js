import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout, hasRole } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                LMS Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/profile"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {user?.name}!
              </h2>
              <p className="text-xl text-gray-600">
                Role: {user?.roles?.map(role => role.name).join(', ') || 'No role assigned'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hasRole('admin') && (
                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                  <h3 className="text-lg font-semibold text-red-800 mb-2">
                    Admin Panel
                  </h3>
                  <p className="text-red-600 mb-4">
                    Manage users, courses, and system settings
                  </p>
                  <div className="space-y-2">
                    <Link to="/users" className="block w-full text-left px-3 py-2 text-sm text-red-700 bg-red-100 rounded hover:bg-red-200">
                      Manage Users
                    </Link>
                    <Link to="/courses" className="block w-full text-left px-3 py-2 text-sm text-red-700 bg-red-100 rounded hover:bg-red-200">
                      Manage Courses
                    </Link>
                    <button className="block w-full text-left px-3 py-2 text-sm text-red-700 bg-red-100 rounded hover:bg-red-200">
                      System Settings
                    </button>
                  </div>
                </div>
              )}

              {hasRole('teacher') && (
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">
                    Teacher Dashboard
                  </h3>
                  <p className="text-blue-600 mb-4">
                    Create and manage courses, track student progress
                  </p>
                  <div className="space-y-2">
                    <Link to="/courses" className="block w-full text-left px-3 py-2 text-sm text-blue-700 bg-blue-100 rounded hover:bg-blue-200">
                      My Courses
                    </Link>
                    <button className="block w-full text-left px-3 py-2 text-sm text-blue-700 bg-blue-100 rounded hover:bg-blue-200">
                      Create Course
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-blue-700 bg-blue-100 rounded hover:bg-blue-200">
                      Student Progress
                    </button>
                  </div>
                </div>
              )}

              {hasRole('student') && (
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    Student Portal
                  </h3>
                  <p className="text-green-600 mb-4">
                    Access your courses and track your learning progress
                  </p>
                  <div className="space-y-2">
                    <button className="block w-full text-left px-3 py-2 text-sm text-green-700 bg-green-100 rounded hover:bg-green-200">
                      My Courses
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-green-700 bg-green-100 rounded hover:bg-green-200">
                      Browse Courses
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-green-700 bg-green-100 rounded hover:bg-green-200">
                      My Progress
                    </button>
                  </div>
                </div>
              )}

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Profile
                </h3>
                <p className="text-gray-600 mb-4">
                  Update your profile information and preferences
                </p>
                <Link
                  to="/profile"
                  className="inline-block px-4 py-2 text-sm font-medium text-white bg-gray-600 rounded hover:bg-gray-700"
                >
                  Edit Profile
                </Link>
              </div>
            </div>

            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Module 1: Authentication & User Management
              </h3>
              <p className="text-yellow-700">
                This is the first module of the LMS system. Authentication and user 
                management features are now complete. Users can register, login, logout, 
                and manage their profiles with role-based access control.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;