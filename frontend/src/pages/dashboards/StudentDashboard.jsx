import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  PlayCircle, BookOpen, Loader2, 
  User, Mail, LogOut, ChevronRight, 
  Layout, MapPin, Edit3, Save, Search,
  Sparkles, Phone, Globe, Heart
} from 'lucide-react';

const styles = {
  appContainer: { display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fdfdff', color: '#1e293b', fontFamily: 'Inter, sans-serif' },
  dashboardWrapper: { display: 'flex', flex: 1 },
  sidebar: { width: '280px', backgroundColor: '#fff', borderRight: '1px solid #f1f5f9', padding: '30px 20px', position: 'fixed', height: '100vh', display: 'flex', flexDirection: 'column', zIndex: 100 },
  logoSection: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 10px' },
  logoIcon: { width: '40px', height: '40px', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' },
  logoText: { fontSize: '22px', fontWeight: '800', margin: '0', letterSpacing: '-0.5px' },
  sidebarNav: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navItem: { display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderRadius: '14px', cursor: 'pointer', color: '#64748b', fontWeight: '600', transition: '0.3s' },
  navActive: { background: '#f5f7ff', color: '#6366f1' },
  sidebarFooter: { marginTop: 'auto', borderTop: '1px solid #f1f5f9', paddingTop: '20px' },
  logoutBtn: { display: 'flex', alignItems: 'center', gap: '8px', color: '#f43f5e', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '700', padding: '10px', width: '100%', borderRadius: '10px', transition: '0.2s' },
  mainContent: { flex: 1, marginLeft: '280px', padding: '30px 50px', backgroundColor: '#fcfcfd' },
  topBar: { display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: '40px' },
  searchBar: { display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '15px', padding: '10px 20px', width: '400px', gap: '10px' },
  searchInput: { border: 'none', outline: 'none', width: '100%', fontSize: '14px' },
  heroSection: { background: 'linear-gradient(110deg, #1e293b 0%, #334155 100%)', padding: '40px', borderRadius: '30px', color: '#fff', marginBottom: '40px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' },
  welcomeTitle: { fontSize: '32px', margin: '0 0 10px 0' },
  welcomeSub: { fontSize: '16px', opacity: 0.8 },
  gridContainer: { display: 'flex', gap: '30px' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  sectionTitle: { fontSize: '20px', fontWeight: '800' },
  glassCard: { background: '#fff', border: '1px solid #f1f5f9', padding: '24px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginBottom: '15px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', transition: 'transform 0.2s' },
  courseIconBox: { width: '50px', height: '50px', borderRadius: '15px', background: '#f5f7ff', color: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  cardTitle: { margin: '0', fontSize: '17px', fontWeight: '700' },
  cardSub: { margin: '5px 0 0', fontSize: '13px', color: '#94a3b8' },
  actionBtn: { background: '#1e293b', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
  profileHeaderBanner: { display: 'flex', alignItems: 'center', gap: '25px', background: '#fff', padding: '40px', borderRadius: '30px', border: '1px solid #e2e8f0', marginBottom: '30px' },
  largeAvatar: { width: '100px', height: '100px', borderRadius: '25px', background: 'linear-gradient(135deg, #f5f7ff 0%, #e2e8f0 100%)', color: '#6366f1', display:'flex', alignItems:'center', justifyContent:'center' },
  bannerInfo: { flex: 1 },
  bannerName: { fontSize: '28px', margin: '0', fontWeight: '800' },
  bannerSub: { color: '#64748b', fontSize: '16px', marginTop: '4px' },
  profileFormGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' },
  formCard: { background: '#fff', padding: '30px', borderRadius: '25px', border: '1px solid #e2e8f0' },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  formTitle: { fontSize: '18px', fontWeight: '800', margin: 0 },
  inputGroup: { marginBottom: '20px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#64748b', marginBottom: '8px', display: 'block' },
  formInput: { width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '14px', boxSizing: 'border-box', transition: '0.2s' },
  editBtn: { background: '#f1f5f9', border: 'none', padding: '12px 25px', borderRadius: '12px', fontWeight: '700', cursor:'pointer', display:'flex', gap:'8px', alignItems:'center' },
  saveBtn: { background: '#10b981', color: '#fff', border: 'none', padding: '12px 25px', borderRadius: '12px', fontWeight: '700', cursor:'pointer', display:'flex', gap:'8px', alignItems:'center' },
  footer: { marginLeft: '280px', padding: '0 50px 40px' },
  footerLine: { height: '1px', background: '#e2e8f0', marginBottom: '20px' },
  footerContent: { display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8' },
  footerLinks: { display: 'flex', gap: '25px', fontWeight: '600' },
  loaderContainer: { height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' },
  emptyMsg: { color: '#94a3b8', fontSize: '14px', fontStyle: 'italic', padding: '20px' }
};

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isEditing, setIsEditing] = useState(false);
  
  const [profile, setProfile] = useState({
    name: '', phone: '', email: '', city: '', state: '', education: '', specialization: '', hobbies: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/login');
      
      const config = { headers: { Authorization: `Bearer ${token}` } };
      setLoading(true);

      try {
        const [courseRes, profileRes] = await Promise.allSettled([
          axios.get('http://localhost:5000/api/courses/enrolled/me', config),
          axios.get('http://localhost:5000/api/users/profile', config)
        ]);

        if (courseRes.status === 'fulfilled') {
          // DEBUG: Check this console log in your browser (F12)
          console.log("Course Data Received:", courseRes.value.data);
          const courseData = courseRes.value.data;
          // Handles both [courseObj] and { enrolledCourses: [courseObj] }
          setEnrolledCourses(Array.isArray(courseData) ? courseData : (courseData.enrolledCourses || []));
        }

        if (profileRes.status === 'fulfilled') {
          const data = profileRes.value.data;
          setProfile({
            name: data.name || '',
            email: data.email || '',
            phone: data.phone || '',
            city: data.city || 'Agra',
            state: data.state || 'Uttar Pradesh',
            education: data.education || 'B.Tech CS - 3rd Year',
            specialization: data.specialization || 'Full-Stack (MERN)',
            hobbies: data.hobbies || 'Interested in Sketching and Creative Design.'
          });
        }
      } catch (err) {
        console.error("Dashboard Sync Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handleUpdateProfile = async () => {
    if (profile.phone && profile.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put('http://localhost:5000/api/users/profile', profile, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) { 
        alert(err.response?.data?.message || "Failed to update profile.");
    } finally { 
        setSaving(false); 
    }
  };

  const filteredCourses = enrolledCourses.filter(course => 
    course?.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return (
    <div style={styles.loaderContainer}>
      <Loader2 className="animate-spin" size={48} color="#6366f1" />
      <p style={{fontWeight: '600', color: '#475569'}}>Syncing your learning path...</p>
    </div>
  );

  return (
    <div style={styles.appContainer}>
      <div style={styles.dashboardWrapper}>
        <aside style={styles.sidebar}>
          <div style={styles.logoSection}>
            <div style={styles.logoIcon}><Sparkles size={20} /></div>
            <h2 style={styles.logoText}>AI<span style={{color: '#6366f1'}}>-LMS</span></h2>
          </div>

          <nav style={styles.sidebarNav}>
            <div 
              style={{ ...styles.navItem, ...(activeTab === 'dashboard' ? styles.navActive : {}) }} 
              onClick={() => setActiveTab('dashboard')}
            >
              <Layout size={20} /> <span>Learning Hub</span>
            </div>
            <div 
              style={{ ...styles.navItem, ...(activeTab === 'profile' ? styles.navActive : {}) }} 
              onClick={() => setActiveTab('profile')}
            >
              <User size={20} /> <span>Personal Space</span>
            </div>
            <div style={styles.navItem} onClick={() => navigate('/courses')}>
              <BookOpen size={20} /> <span>Explore Path</span>
            </div>
          </nav>

          <div style={styles.sidebarFooter}>
            <button style={styles.logoutBtn} onClick={() => {localStorage.clear(); navigate('/login');}}>
              <LogOut size={18} /> <span>Sign Out</span>
            </button>
          </div>
        </aside>

        <main style={styles.mainContent}>
          <header style={styles.topBar}>
            <div style={styles.searchBar}>
              <Search size={18} color="#94a3b8" />
              <input 
                type="text" 
                placeholder="Search your modules..." 
                style={styles.searchInput} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </header>

          {activeTab === 'dashboard' ? (
            <div>
              <section style={styles.heroSection}>
                <div>
                  <h1 style={styles.welcomeTitle}>Welcome back, {profile.name?.split(' ')[0] || 'Scholar'}!</h1>
                  <p style={styles.welcomeSub}>You have {enrolledCourses.length} active modules in your curriculum.</p>
                </div>
              </section>

              <div style={styles.gridContainer}>
                <div style={{flex: 1}}>
                  <div style={styles.sectionHeader}>
                    <h2 style={styles.sectionTitle}>In-Progress Modules</h2>
                  </div>
                  
                  <div>
                    {filteredCourses.length > 0 ? filteredCourses.map(course => (
                      <div key={course._id} style={styles.glassCard}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                          <div style={styles.courseIconBox}><PlayCircle size={28} /></div>
                          <div>
                            <h4 style={styles.cardTitle}>{course.title}</h4>
                            <p style={styles.cardSub}>Instructor: {course.instructor?.name || 'Academic Expert'}</p>
                          </div>
                        </div>
                        <button 
                          style={styles.actionBtn} 
                          onClick={() => navigate(`/course-player/${course._id}`)}
                        >
                          Resume <ChevronRight size={16} />
                        </button>
                      </div>
                    )) : (
                      <div style={{textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1'}}>
                        <p style={styles.emptyMsg}>
                          {searchQuery ? "No modules match your search." : "No active courses found."}
                        </p>
                        {!searchQuery && <button style={{...styles.actionBtn, margin: '20px auto'}} onClick={() => navigate('/courses')}>Browse Courses</button>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div style={styles.profileHeaderBanner}>
                <div style={styles.largeAvatar}><User size={48} /></div>
                <div style={styles.bannerInfo}>
                    <h2 style={styles.bannerName}>{profile.name || 'Student Name'}</h2>
                    <p style={styles.bannerSub}><MapPin size={16} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}} /> {profile.city}, {profile.state}</p>
                </div>
                {!isEditing ? (
                  <button style={styles.editBtn} onClick={() => setIsEditing(true)}><Edit3 size={16}/> Edit Profile</button>
                ) : (
                  <button style={styles.saveBtn} onClick={handleUpdateProfile} disabled={saving}>
                    {saving ? <Loader2 className="animate-spin" size={16}/> : <Save size={16}/>} Save Profile
                  </button>
                )}
              </div>

              <div style={styles.profileFormGrid}>
                <div style={styles.formCard}>
                    <div style={styles.cardHeader}>
                        <User size={18} color="#6366f1" />
                        <h3 style={styles.formTitle}>Identification</h3>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input disabled={!isEditing} value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} style={styles.formInput} />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Phone Number</label>
                        <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
                             <Phone size={16} color="#94a3b8" style={{position: 'absolute', left: '12px'}} />
                             <input 
                                disabled={!isEditing} 
                                value={profile.phone} 
                                onChange={(e) => setProfile({...profile, phone: e.target.value.replace(/\D/g,'')})} 
                                style={{...styles.formInput, paddingLeft: '40px'}} 
                                maxLength={10}
                             />
                        </div>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
                             <Mail size={16} color="#94a3b8" style={{position: 'absolute', left: '12px'}} />
                             <input disabled value={profile.email} style={{...styles.formInput, paddingLeft: '40px', background: '#f8fafc'}} />
                        </div>
                    </div>
                </div>

                <div style={styles.formCard}>
                    <div style={styles.cardHeader}>
                        <Globe size={18} color="#6366f1" />
                        <h3 style={styles.formTitle}>Academic & Location</h3>
                    </div>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>City</label>
                            <input disabled={!isEditing} value={profile.city} onChange={(e) => setProfile({...profile, city: e.target.value})} style={styles.formInput} />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>State</label>
                            <input disabled={!isEditing} value={profile.state} onChange={(e) => setProfile({...profile, state: e.target.value})} style={styles.formInput} />
                        </div>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Education</label>
                        <input disabled={!isEditing} value={profile.education} onChange={(e) => setProfile({...profile, education: e.target.value})} style={styles.formInput} />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Specialization</label>
                        <input disabled={!isEditing} value={profile.specialization} onChange={(e) => setProfile({...profile, specialization: e.target.value})} style={styles.formInput} />
                    </div>
                </div>

                <div style={{...styles.formCard, gridColumn: 'span 2'}}>
                    <div style={styles.cardHeader}>
                        <Heart size={18} color="#f43f5e" />
                        <h3 style={styles.formTitle}>Creative Outlet</h3>
                    </div>
                    <textarea 
                      disabled={!isEditing} 
                      value={profile.hobbies} 
                      onChange={(e) => setProfile({...profile, hobbies: e.target.value})} 
                      style={{...styles.formInput, minHeight: '100px'}} 
                    />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer style={styles.footer}>
        <div style={styles.footerLine}></div>
        <div style={styles.footerContent}>
          <p>© 2026 AI-LMS • Unified Learning for {profile.name || 'Scholar'}</p>
          <div style={styles.footerLinks}><span>Support</span><span>Privacy</span></div>
        </div>
      </footer>
    </div>
  );
};

export default StudentDashboard;