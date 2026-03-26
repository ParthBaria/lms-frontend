import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { signout } from '@/store/slices/authSlice';
import React from 'react';

const Navbar :React.FC= () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(signout());
    navigate('/auth/signin');
  };

  return (
    <nav className="w-full border-b bg-white dark:bg-black px-6 py-3 flex items-center justify-between">
      
      {/* Left - Logo */}
      <Link to="/" className="text-xl font-semibold">
        LMS
      </Link>

      {/* Middle - Links */}
      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>

        {isAuthenticated && user?.role === 'student' && (
          <Link to="/student">My Learning</Link>
        )}

        {isAuthenticated && user?.role === 'instructor' && (
          <Link to="/instructor">Dashboard</Link>
        )}
      </div>

      {/* Right - Auth */}
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <>
            <Link to="/auth/signin">Sign In</Link>
            <Link to="/auth/signup">Sign Up</Link>
          </>
        ) : (
          <>
            <span className="text-sm opacity-70">
              {user?.name}
            </span>

            <button
              onClick={handleLogout}
              className="px-3 py-1 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;