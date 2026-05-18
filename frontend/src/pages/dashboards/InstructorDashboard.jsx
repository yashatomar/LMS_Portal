import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  PlusCircle, Users, BookOpen, 
  BarChart3, Settings, AlertCircle, History, Loader2,
  LayoutDashboard, LogOut, Save, User, Trash2
} from 'lucide-react';
import './Dashboard.css'; 

const InstructorDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({ totalStudents: 0, activeCourses: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const [profile, setProfile] = useState({
    name: '',
    specialization: '',
    bio: '',
    email: ''
  });

  const API_BASE_URL = 'http://localhost:5000/api/courses';

  useEffect(() => {
    const fetchInstructorData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Updated endpoint to match standard backend route
        const res = await axios.get(`${API_BASE_URL}/instructor`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        // Robust data handling: check if backend sent a flat array or an object with a courses key
        const fetchedCourses = Array.isArray(res.data) ? res.data : (res.data.courses || []);
        setCourses(fetchedCourses);
        
        // Count courses that are either 'Active' or 'Published'
        const activeCount = fetchedCourses.filter(c => 
          c.status === 'Published' || c.status === 'Active' || !c.status
        ).length;

        // Extract stats from response if available, otherwise calculate from courses array
        setStats({
          totalStudents: res.data.stats?.totalStudents || 
                         fetchedCourses.reduce((acc, curr) => acc + (curr.studentsEnrolled?.length || 0), 0),
          activeCourses: activeCount
        });
        
        if(res.data.instructor) {
            setProfile(prev => ({...prev, ...res.data.instructor}));
        }

        setError(null);
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.response?.status === 401 ? "Unauthorized: Please log in again." : "Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchInstructorData();
  }, [navigate]);

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course? This action will remove it for all students and cannot be undone.")) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`${API_BASE_URL}/${courseId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const updatedCourses = courses.filter(course => course._id !== courseId);
        setCourses(updatedCourses);

        setStats(prev => ({
          ...prev,
          activeCourses: updatedCourses.filter(c => c.status === 'Published' || c.status === 'Active').length
        }));

        alert("Course deleted successfully.");
      } catch (err) {
        console.error("Delete Error:", err);
        alert(err.response?.data?.msg || "Failed to delete the course.");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const handleProfileUpdate = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem('token');
        const res = await axios.put(`${API_BASE_URL}/instructor/update-profile`, profile, {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        if (res.data.instructor) {
            setProfile(res.data.instructor);
        }
        alert("Profile updated successfully!");
    } catch (err) {
        alert(err.response?.data?.msg || "Failed to save changes.");
    }
  };

  const allEnrollments = courses.flatMap(course => 
    (course.studentsEnrolled || []).map(enrollment => ({
      ...enrollment,
      courseTitle: course.title
    }))
  ).sort((a, b) => new Date(b.enrolledAt) - new Date(a.enrolledAt));

  if (loading) return (
    <div style={fullPageStyles.loaderContainer}>
      <Loader2 className="spinner" size={48} color="#4f46e5" />
      <p style={{marginTop: '15px', fontWeight: '600', color: '#475569'}}>Setting up your workspace...</p>
    </div>
  );

  const getNavItemStyle = (view) => ({
    ...fullPageStyles.navItem,
    color: currentView === view ? '#4f46e5' : '#475569',
    background: currentView === view ? 'rgba(79, 70, 229, 0.08)' : 'transparent'
  });

  return (
    <div style={fullPageStyles.dashboardWrapper}>
      <aside style={fullPageStyles.sidebar}>
        <div style={fullPageStyles.sidebarLogo}>AI-LMS</div>
        <nav style={fullPageStyles.nav}>
          <div style={getNavItemStyle('dashboard')} onClick={() => setCurrentView('dashboard')}>
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div style={getNavItemStyle('courses')} onClick={() => setCurrentView('courses')}>
            <BookOpen size={20} /> My Courses
          </div>
          <div style={getNavItemStyle('settings')} onClick={() => setCurrentView('settings')}>
            <Settings size={20} /> Settings
          </div>
        </nav>
        <button style={fullPageStyles.logoutBtn} onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </aside>

      <div style={fullPageStyles.mainContainer}>
        <header style={fullPageStyles.header}>
          <div>
            <h1 style={fullPageStyles.title}>
                {currentView === 'dashboard' && "Instructor Dashboard"}
                {currentView === 'courses' && "Manage Courses"}
                {currentView === 'settings' && "Account Settings"}
            </h1>
            <p style={fullPageStyles.subtitle}>
                {currentView === 'dashboard' && "Managing your class curriculum."}
                {currentView === 'courses' && "Edit or remove your course offerings."}
                {currentView === 'settings' && "Update your professional profile."}
            </p>
          </div>
          <button style={fullPageStyles.createBtn} onClick={() => navigate('/instructor/create-course')}>
            <PlusCircle size={20} /> Create New Course
          </button>
        </header>

        <main style={fullPageStyles.scrollableBody}>
          {error && (
            <div style={fullPageStyles.errorBanner}>
              <AlertCircle size={20} /> {error}
              <button style={fullPageStyles.loginBtn} onClick={() => navigate('/login')}>Login</button>
            </div>
          )}

          {currentView === 'dashboard' && (
            <>
              <section style={fullPageStyles.statsGrid}>
                <div style={fullPageStyles.statCard}>
                  <div style={{...fullPageStyles.iconBox, backgroundColor: '#f0fdf4', color: '#166534'}}><Users size={24} /></div>
                  <div>
                    <p style={fullPageStyles.statLabel}>Total Students</p>
                    <h2 style={fullPageStyles.statValue}>{stats.totalStudents}</h2>
                  </div>
                </div>
                <div style={fullPageStyles.statCard}>
                  <div style={{...fullPageStyles.iconBox, backgroundColor: '#fffbeb', color: '#92400e'}}><BookOpen size={24} /></div>
                  <div>
                    <p style={fullPageStyles.statLabel}>Active Courses</p>
                    <h2 style={fullPageStyles.statValue}>{stats.activeCourses}</h2>
                  </div>
                </div>
              </section>

              <div style={fullPageStyles.contentGrid}>
                <div style={fullPageStyles.tablePanel}>
                  <h3 style={fullPageStyles.panelTitle}><History size={18} /> Recent Enrolments</h3>
                  <table style={fullPageStyles.table}>
                    <thead>
                      <tr>
                        <th style={fullPageStyles.th}>Student</th>
                        <th style={fullPageStyles.th}>Course</th>
                        <th style={fullPageStyles.th}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allEnrollments.length > 0 ? allEnrollments.slice(0, 5).map((enrol, idx) => (
                        <tr key={idx} style={fullPageStyles.tr}>
                          <td style={fullPageStyles.td}>{enrol.studentId?.name || "Student"}</td>
                          <td style={fullPageStyles.td}>{enrol.courseTitle}</td>
                          <td style={fullPageStyles.td}>{new Date(enrol.enrolledAt).toLocaleDateString()}</td>
                        </tr>
                      )) : (
                        <tr><td colSpan="3" style={fullPageStyles.emptyTd}>No recent activity</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div style={{...fullPageStyles.tablePanel, cursor: 'pointer'}} onClick={() => setCurrentView('courses')}>
                  <h3 style={fullPageStyles.panelTitle}><BarChart3 size={18} /> Course Catalog</h3>
                  <table style={fullPageStyles.table}>
                    <thead>
                      <tr>
                        <th style={fullPageStyles.th}>Title</th>
                        <th style={fullPageStyles.th}>Enrolled</th>
                        <th style={fullPageStyles.th}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.length > 0 ? courses.map(course => (
                        <tr key={course._id} style={fullPageStyles.tr}>
                          <td style={fullPageStyles.td}>{course.title}</td>
                          <td style={fullPageStyles.td}>{course.studentsEnrolled?.length || 0}</td>
                          <td style={fullPageStyles.td}>
                            <span style={{
                                ...fullPageStyles.badge, 
                                backgroundColor: (course.status === 'Draft' || !course.status) ? '#f1f5f9' : '#dcfce7',
                                color: (course.status === 'Draft' || !course.status) ? '#64748b' : '#166534'
                            }}>
                                {course.status || 'Active'}
                            </span>
                          </td>
                        </tr>
                      )) : (
                        <tr><td colSpan="3" style={fullPageStyles.emptyTd}>No courses created</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {currentView === 'settings' && (
            <div style={fullPageStyles.tablePanel}>
              <h3 style={fullPageStyles.panelTitle}><User size={18} /> Profile & Environment</h3>
              <form onSubmit={saveSettings} style={formStyles.container}>
                <div style={formStyles.row}>
                    <div style={formStyles.group}>
                        <label style={formStyles.label}>Full Name</label>
                        <input 
                            style={formStyles.input} 
                            name="name" 
                            value={profile.name} 
                            onChange={handleProfileUpdate}
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div style={formStyles.group}>
                        <label style={formStyles.label}>Specialization</label>
                        <input 
                            style={formStyles.input} 
                            name="specialization" 
                            value={profile.specialization} 
                            onChange={handleProfileUpdate}
                            placeholder="e.g. Full-Stack Developer"
                        />
                    </div>
                </div>
                <div style={formStyles.group}>
                    <label style={formStyles.label}>Professional Bio</label>
                    <textarea 
                        style={{...formStyles.input, minHeight: '100px', resize: 'vertical'}} 
                        name="bio"
                        placeholder="Share your expertise and background..."
                        value={profile.bio}
                        onChange={handleProfileUpdate}
                    />
                </div>
                <button type="submit" style={fullPageStyles.createBtn}>
                    <Save size={18} /> Save Changes
                </button>
              </form>
            </div>
          )}

          {currentView === 'courses' && (
            <div style={fullPageStyles.tablePanel}>
              <h3 style={fullPageStyles.panelTitle}><BookOpen size={18} /> My Courses</h3>
              <table style={fullPageStyles.table}>
                <thead>
                  <tr>
                    <th style={fullPageStyles.th}>Course Name</th>
                    <th style={fullPageStyles.th}>Category</th>
                    <th style={fullPageStyles.th}>Price</th>
                    <th style={fullPageStyles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.length > 0 ? courses.map(course => (
                    <tr key={course._id} style={fullPageStyles.tr}>
                      <td style={fullPageStyles.td}>{course.title}</td>
                      <td style={fullPageStyles.td}>{course.category}</td>
                      <td style={fullPageStyles.td}>₹{course.price}</td>
                      <td style={fullPageStyles.td}>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <button 
                              onClick={() => navigate(`/instructor/edit-course/${course._id}`)}
                              style={{background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'}}
                          >
                              Edit
                          </button>
                          <button 
                              onClick={() => handleDeleteCourse(course._id)}
                              style={{background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px'}}
                          >
                              <Trash2 size={16} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" style={fullPageStyles.emptyTd}>No courses found. Create one to get started!</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const formStyles = {
    container: { display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px', maxWidth: '800px' },
    row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    group: { display: 'flex', flexDirection: 'column', gap: '8px' },
    label: { fontSize: '14px', fontWeight: '600', color: '#64748b' },
    input: { 
        padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', 
        fontSize: '15px', color: '#0f172a', fontFamily: 'inherit', outline: 'none'
    }
};

const fullPageStyles = {
  dashboardWrapper: { display: 'flex', height: 'calc(100vh - 80px)', width: '100vw', backgroundColor: '#f1f5f9', position: 'fixed', top: '80px', left: 0, overflow: 'hidden', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '280px', backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0', padding: '32px 24px', display: 'flex', flexDirection: 'column', height: '100%', zIndex: 10 },
  sidebarLogo: { fontSize: '26px', fontWeight: '900', color: '#4f46e5', marginBottom: '48px', letterSpacing: '-0.02em' },
  nav: { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 },
  navItem: { display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderRadius: '12px', color: '#475569', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s ease' },
  logoutBtn: { marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600', borderRadius: '12px' },
  mainContainer: { flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', backgroundColor: '#f1f5f9', flexShrink: 0 },
  scrollableBody: { flex: 1, padding: '0 48px 48px 48px', overflowY: 'auto', paddingBottom: '80px' },
  title: { fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: 0 },
  subtitle: { color: '#64748b', fontSize: '15px', marginTop: '4px' },
  createBtn: { display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.3)', whiteSpace: 'nowrap' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '32px' },
  statCard: { backgroundColor: '#fff', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '20px' },
  iconBox: { padding: '14px', borderRadius: '14px' },
  statLabel: { color: '#64748b', margin: 0, fontSize: '14px', fontWeight: '500' },
  statValue: { margin: 0, fontSize: '24px', fontWeight: '800', color: '#0f172a' },
  contentGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' },
  tablePanel: { backgroundColor: '#fff', borderRadius: '24px', border: '1px solid #e2e8f0', padding: '24px' },
  panelTitle: { display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 20px 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #f1f5f9', color: '#94a3b8', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' },
  tr: { borderBottom: '1px solid #f1f5f9' },
  td: { padding: '16px 12px', color: '#334155', fontSize: '14px' },
  badge: { backgroundColor: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '700' },
  emptyTd: { padding: '40px', textAlign: 'center', color: '#94a3b8' },
  loaderContainer: { display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  errorBanner: { padding: '20px', backgroundColor: '#fef2f2', color: '#991b1b', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', fontWeight: '500' },
  loginBtn: { marginLeft: 'auto', backgroundColor: '#991b1b', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }
};

export default InstructorDashboard;