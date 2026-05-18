import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  ChevronLeft, 
  Loader2, 
  AlertCircle, 
  BookOpen, 
  Video,
  HelpCircle
} from 'lucide-react';

// Import the new QuizView component
import QuizView from "../QuizView";

const CoursePlayer = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getYoutubeEmbedUrl = (url) => {
    if (!url || typeof url !== 'string' || url.includes('placeholder')) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      const videoId = match[2];
      return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`;
    }
    return url.includes('youtube.com/embed/') ? url : null;
  };

  const fetchCourseDetails = useCallback(async () => {
    if (!courseId || courseId === 'undefined' || courseId.length < 12) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:5000' : ''; 
      const res = await axios.get(`${API_BASE}/api/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data) {
        setCourse(res.data);
        if (res.data.modules?.[0]?.lessons?.[0]) {
          setActiveLesson(res.data.modules[0].lessons[0]);
        }
      }
    } catch (err) {
      setError(err.response?.data?.msg || "Unable to load course content.");
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    if (courseId && courseId !== 'undefined') {
      fetchCourseDetails();
    }
  }, [courseId, fetchCourseDetails]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#f8fafc' }}>
        <Loader2 className="animate-spin" size={42} color="#4f46e5" />
        <p style={{ marginTop: '16px', color: '#64748b', fontWeight: '500' }}>Entering Classroom...</p>
      </div>
    );
  }

  const embedUrl = getYoutubeEmbedUrl(activeLesson?.videoUrl);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Navigation Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <button 
            onClick={() => navigate('/student/dashboard')} 
            style={{ 
              display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', 
              background: 'white', border: '1px solid #e2e8f0', padding: '10px 20px', 
              borderRadius: '12px', fontWeight: '600', color: '#1e293b'
            }}
          >
            <ChevronLeft size={20} /> Back to Dashboard
          </button>
        </div>

        {course && !error ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
            
            {/* LEFT COLUMN: Player / Quiz View */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={{ 
                borderRadius: '20px', backgroundColor: '#fff', border: '1px solid #e2e8f0',
                minHeight: '520px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
              }}>
                
                {activeLesson?.type === 'quiz' ? (
                  /* QUIZ COMPONENT */
                  <QuizView 
                    quizData={activeLesson.quizData || []} 
                    title={activeLesson.title} 
                  />
                ) : (
                  /* VIDEO INTERFACE */
                  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, backgroundColor: '#000' }}>
                    {embedUrl ? (
                      <iframe
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                        src={embedUrl}
                        title={activeLesson?.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
                        <AlertCircle size={48} color="#f87171" style={{ marginBottom: '16px' }}/>
                        <h3>Video content is currently unavailable</h3>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                  {activeLesson?.title || course.title}
                </h1>
                <p style={{ color: '#64748b', fontSize: '16px' }}>{course.description}</p>
              </div>
            </div>

            {/* RIGHT COLUMN: Sidebar Navigation */}
            <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 'fit-content' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', background: '#f1f5f9' }}>
                <h3 style={{ fontWeight: '700', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={18} /> Course Content
                </h3>
              </div>
              
              <div style={{ overflowY: 'auto', maxHeight: '70vh' }}>
                {course.modules?.map((module, mIdx) => (
                  <div key={mIdx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ padding: '12px 20px', background: '#f8fafc', fontWeight: '700', fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {module.moduleName}
                    </div>
                    {module.lessons?.map((lesson, lIdx) => (
                      <div 
                        key={lIdx}
                        onClick={() => setActiveLesson(lesson)}
                        style={{ 
                          padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer',
                          backgroundColor: activeLesson?._id === lesson._id ? '#eef2ff' : 'transparent',
                          borderLeft: activeLesson?._id === lesson._id ? '4px solid #4f46e5' : '4px solid transparent',
                          transition: 'all 0.2s'
                        }}
                      >
                        {lesson.type === 'quiz' ? (
                          <HelpCircle size={18} color={activeLesson?._id === lesson._id ? "#4f46e5" : "#94a3b8"} />
                        ) : (
                          <Video size={18} color={activeLesson?._id === lesson._id ? "#4f46e5" : "#94a3b8"} />
                        )}
                        <span style={{ fontSize: '14px', fontWeight: activeLesson?._id === lesson._id ? '700' : '500', color: activeLesson?._id === lesson._id ? '#4f46e5' : '#334155' }}>
                          {lesson.title}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px' }}>
             <AlertCircle size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
             <h2>Course not found</h2>
             <button onClick={() => navigate('/student/dashboard')}>Go Back</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursePlayer;