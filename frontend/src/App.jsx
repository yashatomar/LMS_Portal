import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link, useLocation } from 'react-router-dom';

// Component imports
import Navbar from './components/Navbar'; 
import Register from './components/Register';
import Login from './components/Login';
import InstructorDashboard from './pages/dashboards/InstructorDashboard';
import CourseCreator from './pages/dashboards/CourseCreator';
import StudentDashboard from './pages/dashboards/StudentDashboard';
import CourseDiscovery from './components/Student/CourseDiscovery';
import CoursePlayer from "./components/Student/CoursePlayer";

/**
 * --- Protected Route Helper ---
 * Validates JWT presence and role-based access.
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const userString = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  const user = userString ? JSON.parse(userString) : null;

  // 1. Check if token exists
  if (!token || !user) return <Navigate to="/login" />;

  // 2. Normalize roles for comparison
  const userRole = user.role?.toLowerCase();
  const isAllowed = allowedRoles.map(r => r.toLowerCase()).includes(userRole);

  // 3. Unauthorized redirect
  if (!isAllowed) {
    return <Navigate to={userRole === 'instructor' ? "/instructor/dashboard" : "/student/dashboard"} />;
  }

  return children;
};

// --- Home Component (Landing Page) ---
const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleJoin = (role) => {
    // If already logged in as that role, go to dashboard. Otherwise, register.
    if (user && user.role?.toLowerCase() === role.toLowerCase()) {
      navigate(`/${role}/dashboard`);
    } else {
      navigate('/register', { state: { selectedRole: role } });
    }
  };

  return (
    <div style={styles.homeWrapper}>
      <header style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>Next-Gen Learning Management</div>
          <h1 style={styles.heroTitle}>LEARN, TEACH, AND <span style={styles.gradientText}>EVOLVE WITH AI</span></h1>
          <p style={styles.heroSubtitle}>
            A unified ecosystem for students to master technical skills like MERN and Java DSA, 
            built specifically for your career goals.
          </p>
          <div style={styles.heroBtnGroup}>
            <button style={styles.primaryBtn} onClick={() => navigate('/courses')}>
              Explore Courses
            </button>
            <button 
              style={styles.outlineBtnHero} 
              onClick={() => handleJoin('instructor')}
            >
              Become an Instructor
            </button>
          </div>
        </div>
      </header>

      {/* Course Grid Section */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Built for Technical Excellence</h2>
        <div style={styles.courseGrid}>
          {[
            { name: 'MERN Stack', desc: 'Build scalable web applications.' },
            { name: 'Java DSA', desc: 'Ace coding interviews and logic.' },
            { name: 'Flutter Dev', desc: 'Create stunning cross-platform apps.' },
            { name: 'AI & Agents', desc: 'Integrate LLMs and Agentic AI.' }
          ].map((course) => (
            <div key={course.name} style={styles.courseCard}>
              <div style={styles.iconBox}>📖</div> 
              <h3>{course.name}</h3>
              <p style={styles.cardText}>{course.desc}</p>
              <button style={styles.outlineBtn} onClick={() => navigate('/courses')}>View Details</button>
            </div>
          ))}
        </div>
      </section>

      {/* Role Selection Section */}
      <section style={styles.roleSection}>
        <div style={styles.card}>
          <div style={styles.iconCircle}>🎓</div>
          <h3>The Student Path</h3>
          <p>Access high-quality curriculum, watch video lectures, and track your industry-readiness.</p>
          <button style={styles.cardBtn} onClick={() => handleJoin('student')}>Start Learning</button>
        </div>
        <div style={styles.card}>
          <div style={styles.iconCircle}>👨‍🏫</div>
          <h3>The Instructor Path</h3>
          <p>Host courses, upload lectures, and manage your students with professional admin tools.</p>
          <button 
            style={{...styles.cardBtn, backgroundColor: '#10b981'}} 
            onClick={() => handleJoin('instructor')}
          >
            Join as Teacher
          </button>
        </div>
      </section>
    </div>
  );
};

// --- Footer Component ---
const Footer = () => {
  const [modal, setModal] = useState({ isOpen: false, title: '', content: '' });

  const openModal = (type) => {
    const data = {
      about: { title: "About AI-LMS", content: "AI-LMS is a specialized platform built for excellence. We bridge the gap between academic theory and industry placement goals using modern full-stack technologies." },
      contact: { title: "Contact Support", content: "Need assistance? Email our technical support team at support@ai-lms.com." },
      privacy: { title: "Privacy Policy", content: "Your data security is paramount. We use industry-standard encryption to protect your profile and progress." }
    };
    setModal({ isOpen: true, ...data[type] });
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContainer}>
        <div style={styles.footerBrand}>
          <h2 style={styles.footerLogo}>AI-LMS</h2>
          <p style={styles.footerTagline}>Bridging the gap between expert knowledge and talent.</p>
        </div>
        <div style={styles.footerLinkSection}>
          <h4 style={styles.footerHeading}>Platform</h4>
          <Link to="/courses" style={styles.footerLink}>Browse Courses</Link>
        </div>
        <div style={styles.footerLinkSection}>
          <h4 style={styles.footerHeading}>Resources</h4>
          <span onClick={() => openModal('about')} style={styles.footerLink}>Mission</span>
          <span onClick={() => openModal('contact')} style={styles.footerLink}>Support</span>
          <span onClick={() => openModal('privacy')} style={styles.footerLink}>Legal</span>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <p>© 2026 AI-LMS Portal. Agra, India.</p>
      </div>
      {modal.isOpen && (
        <div style={styles.modalOverlay} onClick={() => setModal({ ...modal, isOpen: false })}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: '#0f172a', marginBottom: '15px' }}>{modal.title}</h3>
            <p style={{ color: '#475569', lineHeight: '1.6' }}>{modal.content}</p>
            <button onClick={() => setModal({ ...modal, isOpen: false })} style={styles.modalCloseBtn}>Close</button>
          </div>
        </div>
      )}
    </footer>
  );
};

// --- Main App Wrapper ---
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  
  // Clean UI Logic: Hide Navbar/Footer on specific views if desired
  // Currently: Hide footer on dashboards and player
  const isDashboard = location.pathname.startsWith('/student') || 
                      location.pathname.startsWith('/instructor') ||
                      location.pathname.startsWith('/course-player');

  return (
    <div style={styles.appContainer}>
      <Navbar />
      <main style={styles.mainContent}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Instructor Routes */}
          <Route path="/instructor/dashboard" element={
            <ProtectedRoute allowedRoles={['instructor']}><InstructorDashboard /></ProtectedRoute>
          } />
          <Route path="/instructor/create-course" element={
            <ProtectedRoute allowedRoles={['instructor']}><CourseCreator /></ProtectedRoute>
          } />
          <Route path="/instructor/edit-course/:id" element={
            <ProtectedRoute allowedRoles={['instructor']}><CourseCreator /></ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/courses" element={<CourseDiscovery />} />
          <Route path="/course-player/:courseId" element={
            <ProtectedRoute allowedRoles={['student', 'instructor']}>
              <CoursePlayer />
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      
      {!isDashboard && <Footer />}
    </div>
  );
}

// (Styles object remains the same as your provided version)
const styles = {
  appContainer: { display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100vw', boxSizing: 'border-box', overflowX: 'hidden' },
  mainContent: { flex: 1, width: '100%', paddingTop: '75px', display: 'flex', flexDirection: 'column' },
  homeWrapper: { width: '100%' },
  hero: { width: '100%', minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 5%', textAlign: 'center', background: 'radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.04) 0px, transparent 50%), #ffffff' },
  heroContent: { maxWidth: '900px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  badge: { backgroundColor: 'rgba(79, 70, 229, 0.08)', color: '#4f46e5', padding: '8px 18px', borderRadius: '50px', fontSize: '14px', fontWeight: 'bold', marginBottom: '24px' },
  heroTitle: { fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: '800', lineHeight: '1.1', color: '#0f172a', marginBottom: '24px', letterSpacing: '-0.03em' },
  gradientText: { background: 'linear-gradient(90deg, #4f46e5, #0ea5e9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroSubtitle: { fontSize: '1.2rem', color: '#475569', marginBottom: '40px', maxWidth: '650px', lineHeight: '1.6' },
  heroBtnGroup: { display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' },
  primaryBtn: { padding: '16px 36px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'transform 0.2s' },
  outlineBtnHero: { padding: '16px 36px', backgroundColor: 'transparent', border: '1px solid #4f46e5', color: '#4f46e5', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' },
  section: { padding: '100px 10%', backgroundColor: '#ffffff' },
  sectionTitle: { textAlign: 'center', fontSize: '32px', marginBottom: '60px', fontWeight: '800' },
  courseGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' },
  courseCard: { padding: '40px', border: '1px solid #e2e8f0', borderRadius: '24px', textAlign: 'center', transition: 'all 0.3s ease' },
  iconBox: { fontSize: '40px', marginBottom: '20px' },
  cardText: { color: '#64748b', fontSize: '15px', marginBottom: '24px' },
  outlineBtn: { padding: '12px 24px', border: '1px solid #4f46e5', background: 'transparent', color: '#4f46e5', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
  roleSection: { display: 'flex', justifyContent: 'center', gap: '30px', padding: '100px 10%', backgroundColor: '#f9fafb', flexWrap: 'wrap' },
  card: { padding: '50px 40px', borderRadius: '28px', flex: '1', maxWidth: '420px', textAlign: 'center', backgroundColor: '#fff', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' },
  iconCircle: { fontSize: '48px', marginBottom: '24px' },
  cardBtn: { marginTop: '24px', padding: '16px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', width: '100%', fontWeight: 'bold' },
  footer: { padding: '80px 10% 30px', backgroundColor: '#0f172a', color: '#fff' },
  footerContainer: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '50px' },
  footerLogo: { color: '#4f46e5', fontSize: '28px', fontWeight: '800', marginBottom: '20px' },
  footerTagline: { color: '#94a3b8', fontSize: '15px' },
  footerLinkSection: { display: 'flex', flexDirection: 'column', gap: '14px' },
  footerHeading: { color: '#f8fafc', marginBottom: '12px' },
  footerLink: { color: '#94a3b8', textDecoration: 'none', fontSize: '14px', cursor: 'pointer' },
  footerBottom: { borderTop: '1px solid #1e293b', marginTop: '50px', paddingTop: '30px', textAlign: 'center', color: '#64748b' },
  modalOverlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: '#fff', padding: '40px', borderRadius: '20px', maxWidth: '550px', width: '90%' },
  modalCloseBtn: { marginTop: '24px', padding: '12px 24px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }
};

export default App;