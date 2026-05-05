import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { getProfile, logout } from '../services/api';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('foodsharing_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);
  const logoutTimerRef = useRef(null);

  // Auto logout after 30 minutes of inactivity
  const resetLogoutTimer = () => {
    if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
    
    // Only set timer if user is logged in
    if (user) {
      logoutTimerRef.current = setTimeout(() => {
        toast.error('Session expired due to 30 minutes of inactivity. Please login again.');
        logoutUser();
      }, 30 * 60 * 1000); // 30 minutes
    }
  };

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data } = await getProfile();
        
        // Preserve token from existing session
        const savedUserStr = sessionStorage.getItem('foodsharing_user');
        if (savedUserStr) {
          const savedUser = JSON.parse(savedUserStr);
          if (savedUser.token) {
            data.token = savedUser.token;
          }
        }
        
        setUser(data);
        sessionStorage.setItem('foodsharing_user', JSON.stringify(data));
      } catch (error) {
        if (error.response?.status === 401) {
          setUser(null);
          sessionStorage.removeItem('foodsharing_user');
        }
      } finally {
        setLoading(false);
      }
    };
    
    checkUser();
  }, []);

  // Set up event listeners for user activity to reset the timer
  useEffect(() => {
    if (user) {
      resetLogoutTimer(); // Initial timer setup

      const events = ['mousemove', 'keydown', 'scroll', 'click'];
      const handleActivity = () => resetLogoutTimer();

      events.forEach(event => window.addEventListener(event, handleActivity));

      return () => {
        if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
        events.forEach(event => window.removeEventListener(event, handleActivity));
      };
    }
  }, [user]);

  const loginUser = (userData) => {
    setUser(userData);
    sessionStorage.setItem('foodsharing_user', JSON.stringify(userData));
    setLoading(false);
  };

  const logoutUser = async () => {
    try {
      await logout();
      setUser(null);
      sessionStorage.removeItem('foodsharing_user');
      window.location.href = '/login'; // Force redirect to login page
    } catch (error) {
      setUser(null);
      sessionStorage.removeItem('foodsharing_user');
      window.location.href = '/login';
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
