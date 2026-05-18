import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

export const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  // Auto-login after registration is a great UX move:
  if (response.data && response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const login = async (userData) => {
  // CLEANUP: Ensure ONLY email and password are sent. 
  // If userData has extra fields from a form, the backend might return 400.
  const loginPayload = {
    email: userData.email,
    password: userData.password
  };

  const response = await axios.post(`${API_URL}/login`, loginPayload);
  
  // CRITICAL FIX: Save the user and token to localStorage
  if (response.data && response.data.token) {
    localStorage.setItem('token', response.data.token);
    // This saves the object containing { name, email, role }
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  
  return response.data;
};