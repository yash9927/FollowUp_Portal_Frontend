import { useDispatch, useSelector } from 'react-redux';
import {
  setCredentials,
  logout,
  setLoading,
  setError,
  clearError,
} from '../store/slices/authSlice';
import { loginRequest, registerRequest } from '../api/authApi';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isLoading, error } = useSelector((state) => state.auth);

  const loginUser = async (email, password) => {
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const data = await loginRequest(email, password);
      const t = data.token || data.accessToken;
      const userData = data.user || { email, name: email };
      
      // Persist session
      localStorage.setItem('token', t);
      localStorage.setItem('user', JSON.stringify(userData));
      
      dispatch(setCredentials({ user: userData, token: t }));
      return { success: true };
    } catch (e) {
      const message = e.message || 'Invalid email or password';
      dispatch(setError(message));
      return { success: false, error: message };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const registerUser = async (userData) => {
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const data = await registerRequest({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      });
      const t = data.token || data.accessToken;
      const newUser = data.user || { name: userData.name, email: userData.email };
      
      localStorage.setItem('token', t);
      localStorage.setItem('user', JSON.stringify(newUser));
      
      dispatch(setCredentials({ user: newUser, token: t }));
      return { success: true };
    } catch (e) {
      const message = e.message || 'Registration failed';
      dispatch(setError(message));
      return { success: false, error: message };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch(logout());
  };

  return {
    user,
    token,
    isLoading,
    error,
    login: loginUser,
    register: registerUser,
    logout: logoutUser,
    isAuthenticated: !!token || import.meta.env.VITE_SKIP_AUTH === 'true',
  };
};