import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* 1. Immersive Hero Section */}
      <header style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>🚀 AI-Powered Learning</div>
          <h1 style={styles.title}>
            LEARN, TEACH, AND <span style={styles.gradientText}>EVOLVE WITH AI</span>
          </h1>
          <p style={styles.subtitle}>
            A unified ecosystem for students to master technical skills and for experts 
            to share knowledge globally. Master the MERN stack, DSA, and AI.
          </p>
          <div style={styles.heroBtns}>
            <button style={styles.mainBtn} onClick={() => navigate('/courses')}>
              Explore All Courses
            </button>
            <button style={styles.secondaryBtn} onClick={() => navigate('/register')}>
              Become an Instructor
            </button>
          </div>
        </div>
      </header>

      {/* 2. Featured Courses Section - Search Bar Removed */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Built for Technical Excellence</h2>
        <div style={styles.courseGrid}>
          {[
            { name: 'MERN Stack', desc: 'Build scalable web applications.', icon: '🌐', color: '#f0fff4' },
            { name: 'Java DSA', desc: 'Ace coding interviews and logic.', icon: '💻', color: '#f0f7ff' },
            { name: 'Flutter Dev', desc: 'Create stunning cross-platform apps.', icon: '📱', color: '#fff5f5' },
            { name: 'AI & Agents', desc: 'Integrate LLMs and Agentic AI.', icon: '🤖', color: '#f5f0ff' }
          ].map((course, index) => (
            <div key={index} style={{...styles.courseCard, backgroundColor: course.color}}>
              <div style={styles.cardIcon}>{course.icon}</div>
              <h3 style={styles.cardName}>{course.name}</h3>
              <p style={styles.cardDesc}>{course.desc}</p>
              {/* Updated Button Text */}
              <button style={styles.viewBtn} onClick={() => navigate('/courses')}>
                Deep Dive with Us
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Role-Based Dual Action Cards */}
      <section style={styles.roleSection}>
        <div style={styles.roleBox}>
          <div style={styles.iconCircle}><BookOpen color="#007bff" /></div>
          <h3>Join as a Student</h3>
          <p>Access curated roadmaps and track your progress in real-time.</p>
          <button style={styles.studentBtn} onClick={() => navigate('/register')}>
            Start Learning
          </button>
        </div>
        <div style={styles.roleBox}>
          <div style={styles.iconCircle}><Users color="#28a745" /></div>
          <h3>Become an Instructor</h3>
          <p>Create rich modules and reach thousands of eager learners.</p>
          <button style={styles.instructorBtn} onClick={() => navigate('/register')}>
            Start Teaching
          </button>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: { 
    fontFamily: "'Inter', sans-serif", 
    backgroundColor: '#fff',
    overflowX: 'hidden' 
  },
  hero: { 
    minHeight: '80vh', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(circle at top right, #eef6ff, #ffffff)',
    padding: '60px 5%',
    textAlign: 'center'
  },
  heroContent: { maxWidth: '900px' },
  badge: {
    backgroundColor: 'rgba(0,123,255,0.1)',
    color: '#007bff',
    padding: '8px 16px',
    borderRadius: '50px',
    display: 'inline-block',
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '20px'
  },
  title: { 
    fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
    fontWeight: '800', 
    lineHeight: '1.1',
    marginBottom: '20px',
    color: '#0f172a'
  },
  gradientText: {
    background: 'linear-gradient(90deg, #007bff, #6610f2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: { 
    fontSize: 'clamp(1rem, 2vw, 1.15rem)', 
    color: '#475569', 
    marginBottom: '40px',
    maxWidth: '700px',
    marginInline: 'auto',
    lineHeight: '1.6'
  },
  heroBtns: { display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' },
  mainBtn: { 
    padding: '16px 32px', 
    backgroundColor: '#4f46e5', 
    color: '#fff', 
    border: 'none', 
    borderRadius: '12px', 
    cursor: 'pointer', 
    fontSize: '16px',
    fontWeight: 'bold',
    transition: '0.2s'
  },
  secondaryBtn: {
    padding: '16px 32px',
    backgroundColor: 'transparent',
    color: '#475569',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  section: { padding: '80px 10%' },
  sectionTitle: { textAlign: 'center', fontSize: '32px', marginBottom: '60px', fontWeight: '800', color: '#0f172a' },
  courseGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
    gap: '30px' 
  },
  courseCard: { 
    padding: '40px 30px', 
    borderRadius: '24px', 
    textAlign: 'center', 
    transition: 'all 0.3s ease',
    border: '1px solid rgba(0,0,0,0.03)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  cardIcon: { fontSize: '48px', marginBottom: '20px' },
  cardName: { fontSize: '20px', fontWeight: '700', marginBottom: '10px', color: '#1e293b' },
  cardDesc: { fontSize: '14px', color: '#64748b', marginBottom: '25px', lineHeight: '1.5' },
  viewBtn: { 
    marginTop: 'auto',
    padding: '12px 24px', 
    border: '1px solid #4f46e5', 
    background: 'transparent', 
    color: '#4f46e5', 
    cursor: 'pointer', 
    borderRadius: '10px',
    fontWeight: '700',
    transition: '0.2s'
  },
  roleSection: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: '30px', 
    padding: '100px 5%', 
    backgroundColor: '#f8fafc', 
    flexWrap: 'wrap' 
  },
  roleBox: { 
    padding: '40px', 
    borderRadius: '24px', 
    width: '100%',
    maxWidth: '420px', 
    textAlign: 'center', 
    backgroundColor: '#fff',
    boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
    border: '1px solid #f1f5f9'
  },
  iconCircle: {
    width: '64px',
    height: '64px',
    borderRadius: '20px',
    backgroundColor: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px auto'
  },
  studentBtn: { width: '100%', padding: '16px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' },
  instructorBtn: { width: '100%', padding: '16px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }
};

export default Home;