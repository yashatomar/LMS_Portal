import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    // Default to student, or take role from Home.jsx state
    role: location.state?.selectedRole || 'student' 
  });

  useEffect(() => {
    if (location.state?.selectedRole) {
      setFormData((prev) => ({ ...prev, role: location.state.selectedRole }));
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await register(formData);
      
      // AUTO-LOGIN LOGIC:
      // We save the user and token immediately so they don't have to login again
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      alert('Registration Successful!');

      // Redirect based on the role they just registered with
      if (data.user.role === 'instructor') {
        navigate('/instructor/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (error) {
      const errorMsg = error.response?.data?.msg || 'Registration Failed';
      alert(errorMsg); 
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Create Account</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="text" 
          placeholder="Full Name" 
          style={styles.input}
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})} 
          required
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          style={styles.input}
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={styles.input}
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required
        />

        <div style={styles.roleGroup}>
          <label style={styles.label}>Register as:</label>
          <select 
            value={formData.role} 
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            style={styles.select}
          >
            <option value="student">Student</option>
            {/* CHANGED FROM "admin" TO "instructor" TO MATCH BACKEND */}
            <option value="instructor">Instructor</option> 
          </select>
        </div>

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

// ... styles remain the same ...
const styles = {
  container: {
    maxWidth: '400px',
    margin: '100px auto', // Increased margin for better vertical centering
    padding: '30px',
    border: '1px solid #eee',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    fontFamily: 'sans-serif'
  },
  title: { textAlign: 'center', marginBottom: '20px', color: '#333' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '16px' },
  roleGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '14px', fontWeight: '600', color: '#666' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #ddd', backgroundColor: '#f9f9f9', cursor: 'pointer' },
  button: { padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }
};

export default Register;