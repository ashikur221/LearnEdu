import { AuthContext } from "@/context";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();


  // Check if user is logged in on initial load 
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          const response = await axiosSecure.get('/auth/me');
          setUser(response.data);
        }
      } catch (error) {
        console.log('Auth check failed:', error);
        logout();
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuth();
  }, []);

  // Signup function 
  const signup = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosPublic.post('/auth/signup', userData);
      setUser(response.data.user);
      localStorage.setItem('authToken', response.data.token);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Signup failed';
      setError(errorMessage);
      return error.response?.data;
    } finally {
      setLoading(false);
    }
  }

  // Login function 
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosPublic.post('/auth/login', credentials);
      setUser(response.data.user);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setError(errorMessage);
      return error.response?.data;
    } finally {
      setLoading(false);
    }
  };

  // Logout function 
  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    Navigate('/login');
  }

  // Update user profile 
  const updateProfile = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosSecure.put('/auth/profile', userData);
      setUser(response.data.user);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      setError(errorMessage);
      return error.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const data = { user, loading, error, authChecked, signup, login, logout, updateProfile, setError };


  return (
    <AuthContext.Provider value={data}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
