import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { login } from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate(); // 2. Initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(formData);
      
      // 3. Save as a consistent object so App.jsx ProtectedRoute can read it
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user)); 

      // 4. Actual redirection logic
      if (data.user.role === 'instructor') {
        navigate('/instructor/dashboard');
      } else {
        navigate('/student/dashboard');
      }

    } catch (error) {
      const errorMsg = error.response?.data?.msg || 'Login Failed';
      alert(errorMsg);
    }
  };

  return (
    <div className="login-container" style={styles.container}>
      <h3 style={styles.title}>Login</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="email" 
          placeholder="Email Address" 
          style={styles.input}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={styles.input}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
};

// ... (Your styles remain the same)
const styles = {
  container: {
    maxWidth: '350px',
    margin: '100px auto', // Centered a bit more
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif'
  },
  title: { textAlign: 'center', color: '#333', marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' },
  button: { padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }
};

export default Login;