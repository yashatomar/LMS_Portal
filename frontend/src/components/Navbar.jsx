import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload(); 
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo} onClick={() => navigate('/')}>
        AI-LMS
      </div>
      
      {/* Search bar removed from here */}

      <div style={styles.navLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/courses" style={styles.link}>Courses</Link>

        {user ? (
          <>
            <Link 
              to={user.role === 'instructor' ? "/instructor/dashboard" : "/student/dashboard"} 
              style={styles.link}
            >
              Dashboard
            </Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.loginBtn}>Login</Link>
            <Link to="/register" style={styles.registerBtn}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '0 5%', 
    background: '#fff', 
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '70px',
    zIndex: 9999,
    width: '100%', 
    boxSizing: 'border-box',
    pointerEvents: 'auto' 
  },
  logo: { 
    fontSize: '24px', 
    fontWeight: 'bold', 
    color: '#4f46e5', // Updated to match your App.js theme
    cursor: 'pointer',
    userSelect: 'none'
  },
  navLinks: { 
    display: 'flex', 
    gap: '20px', 
    alignItems: 'center'
  },
  link: { 
    textDecoration: 'none', 
    color: '#333', 
    fontWeight: '500',
    cursor: 'pointer',
    padding: '5px 10px'
  },
  loginBtn: { 
    textDecoration: 'none', 
    color: '#4f46e5', 
    border: '1px solid #4f46e5', 
    padding: '8px 20px', 
    borderRadius: '8px',
    fontWeight: '600'
  },
  registerBtn: { 
    textDecoration: 'none', 
    background: '#4f46e5', 
    color: '#fff', 
    padding: '8px 20px', 
    borderRadius: '8px',
    fontWeight: '600'
  },
  logoutBtn: { 
    background: '#dc3545', 
    color: '#fff', 
    border: 'none', 
    padding: '8px 20px', 
    borderRadius: '8px', 
    cursor: 'pointer',
    fontWeight: '600' 
  }
};

export default Navbar;