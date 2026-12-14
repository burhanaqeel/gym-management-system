import { useState, useEffect, createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// Create an auth context
const AuthContext = createContext();

/**
 * Auth Provider component to wrap the app and provide authentication state
 * @param {Object} props - Component props
 * @returns {JSX.Element} Auth provider component
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = localStorage.getItem('gymUserToken');
        const userDetails = JSON.parse(localStorage.getItem('gymUserDetails'));
        
        if (token && userDetails) {
          // Validate token with the backend (optional)
          // const response = await fetch('http://localhost:5001/api/validate-token', {
          //   headers: { Authorization: `Bearer ${token}` }
          // });
          // const data = await response.json();
          // if (data.success) {
          //   setUser(userDetails);
          //   setIsAuthenticated(true);
          // } else {
          //   throw new Error('Invalid token');
          // }
          
          // For now, just set the user from localStorage
          setUser(userDetails);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check error:', error);
        localStorage.removeItem('gymUserToken');
        localStorage.removeItem('gymUserDetails');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  /**
   * Login function to authenticate user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise} Login result
   */
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/register-my-gym/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('gymUserToken', data.token);
      localStorage.setItem('gymUserDetails', JSON.stringify(data.userDetails));
      
      setUser(data.userDetails);
      setIsAuthenticated(true);
      setIsLoading(false);
      
      return { success: true, message: data.message };
    } catch (error) {
      setIsLoading(false);
      return { success: false, message: error.message };
    }
  };

  /**
   * Register function to create a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} Registration result
   */
  const register = async (userData) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/register-my-gym/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setIsLoading(false);
      return { success: true, message: data.message };
    } catch (error) {
      setIsLoading(false);
      return { success: false, message: error.message };
    }
  };

  /**
   * Logout function to clear auth state
   */
  const logout = () => {
    localStorage.removeItem('gymUserToken');
    localStorage.removeItem('gymUserDetails');
    localStorage.removeItem('lastSelectedBranchId');
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  // Auth context value
  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use auth context
 * @returns {Object} Auth context value
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth; 