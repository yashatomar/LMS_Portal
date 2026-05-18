import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* 1. Hero Section */}
      <header style={styles.hero}>
        <h1 style={styles.title}>MASTER NEW SKILLS WITH AI</h1>
        <p style={styles.subtitle}>The most advanced LMS for Computer Science Students.</p>
        <button style={styles.mainBtn} onClick={() => navigate('/register')}>
          Explore All Courses
        </button>
      </header>

      {/* 2. Featured Courses Section (Placeholders) */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Courses</h2>
        <div style={styles.courseGrid}>
          {['Java DSA', 'MERN Stack', 'Flutter Dev', 'AI & ML'].map((course, index) => (
            <div key={index} style={styles.courseCard}>
              <div style={styles.imagePlaceholder}>📚</div>
              <h3>{course}</h3>
              <p>Learn {course} from industry experts.</p>
              <button style={styles.viewBtn}>View Course</button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Role-Based Call to Action */}
      <section style={styles.roleSection}>
        <div style={styles.roleBox}>
          <h3>Join as a Student</h3>
          <p>Access thousands of courses and build your portfolio.</p>
          <button style={styles.studentBtn} onClick={() => navigate('/register')}>
            Start Learning
          </button>
        </div>
        <div style={styles.roleBox}>
          <h3>Become an Instructor</h3>
          <p>Share your knowledge and earn by teaching others.</p>
          <button style={styles.instructorBtn} onClick={() => navigate('/register')}>
            Start Teaching
          </button>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: { fontFamily: 'Arial, sans-serif', color: '#333' },
  hero: { padding: '80px 20px', backgroundColor: '#f0f7ff', textAlign: 'center' },
  title: { fontSize: '42px', fontWeight: 'bold', marginBottom: '10px' },
  subtitle: { fontSize: '18px', color: '#555', marginBottom: '30px' },
  mainBtn: { padding: '12px 25px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' },
  section: { padding: '50px 10%' },
  sectionTitle: { textAlign: 'center', marginBottom: '30px' },
  courseGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' },
  courseCard: { padding: '20px', border: '1px solid #eee', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
  imagePlaceholder: { fontSize: '40px', marginBottom: '10px' },
  viewBtn: { padding: '8px 15px', border: '1px solid #007bff', background: 'none', color: '#007bff', cursor: 'pointer', borderRadius: '4px' },
  roleSection: { display: 'flex', justifyContent: 'center', gap: '30px', padding: '50px', backgroundColor: '#f9f9f9', flexWrap: 'wrap' },
  roleBox: { padding: '30px', border: '1px solid #ddd', borderRadius: '12px', width: '300px', textAlign: 'center', backgroundColor: '#fff' },
  studentBtn: { width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  instructorBtn: { width: '100%', padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default Home;