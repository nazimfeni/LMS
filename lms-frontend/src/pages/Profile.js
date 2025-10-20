import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const [updateErrors, setUpdateErrors] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const { user, updateProfile, logout } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const password = watch('password');

  const onSubmit = async (data) => {
    setUpdateErrors({});
    setUpdateSuccess(false);
    
    // Remove empty password fields
    if (!data.password) {
      delete data.password;
      delete data.password_confirmation;
    }
    
    const result = await updateProfile(data);
    if (result.success) {
      setUpdateSuccess(true);
      // Reset password fields
      reset({ name: data.name, email: data.email });
      setTimeout(() => setUpdateSuccess(false), 3000);
    } else {
      setUpdateErrors(result.errors || {});
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
          <button
            onClick={handleLogout}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Logout
          </button>
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-medium text-blue-900 mb-2">User Information</h3>
          <p className="text-sm text-blue-800">
            <span className="font-medium">Role:</span>{' '}
            {user?.roles?.map(role => role.name).join(', ') || 'No role assigned'}
          </p>
          <p className="text-sm text-blue-800 mt-1">
            <span className="font-medium">Member since:</span>{' '}
            {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
              type="text"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Your full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
            {updateErrors.name && (
              <p className="mt-1 text-sm text-red-600">{updateErrors.name[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
            {updateErrors.email && (
              <p className="mt-1 text-sm text-red-600">{updateErrors.email[0]}</p>
            )}
          </div>

          <div className="border-t pt-4">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Change Password</h3>
            <p className="text-sm text-gray-600 mb-3">Leave blank to keep current password</p>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <input
                  {...register('password', {
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                  })}
                  type="password"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="New password"
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                )}
                {updateErrors.password && (
                  <p className="mt-1 text-sm text-red-600">{updateErrors.password[0]}</p>
                )}
              </div>

              <div>
                <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">
                  Confirm New Password
                </label>
                <input
                  {...register('password_confirmation', {
                    validate: (value) => {
                      if (password && !value) {
                        return 'Password confirmation is required';
                      }
                      if (value && value !== password) {
                        return 'Passwords do not match';
                      }
                      return true;
                    },
                  })}
                  type="password"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Confirm new password"
                />
                {errors.password_confirmation && (
                  <p className="mt-1 text-sm text-red-600">{errors.password_confirmation.message}</p>
                )}
              </div>
            </div>
          </div>

          {updateSuccess && (
            <div className="rounded-md bg-green-50 p-4">
              <div className="text-sm text-green-800">Profile updated successfully!</div>
            </div>
          )}

          {updateErrors.general && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-800">{updateErrors.general[0]}</div>
            </div>
          )}

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;