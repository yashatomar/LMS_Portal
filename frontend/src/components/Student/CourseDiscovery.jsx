import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Search, IndianRupee, Loader2, User, PlayCircle, CheckCircle } from 'lucide-react';
import './Student.css';

const CourseDiscovery = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/courses";

  useEffect(() => {
    const fetchDiscoveryData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // 1. Fetch all available courses
        const res = await axios.get(API_URL);
        setCourses(Array.isArray(res.data) ? res.data : []);

        // 2. Fetch user's enrolled courses with safety checks
        if (token) {
          const enrolledRes = await axios.get(`${API_URL}/enrolled/me`, {
            headers: { Authorization: `Bearer ${token}` }
          });

          // Handle case where data might be nested or not an array
          const rawData = enrolledRes.data;
          const safeData = Array.isArray(rawData) ? rawData : (rawData.courses || []);
          
          // Extract IDs (handles both ID strings and populated objects)
          const ids = safeData.map(item => {
            const val = item.courseId || item._id || item;
            return typeof val === 'object' ? val._id : val;
          });
          
          setEnrolledCourseIds(ids);
        }
      } catch (err) {
        console.error("Discovery Error:", err.response?.data || err.message);
        // Fallback to empty if request fails
        setEnrolledCourseIds([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDiscoveryData();
  }, []);

  const handleEnroll = async (courseId) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("Please login to enroll in courses!");
      return navigate('/login');
    }

    if (enrolledCourseIds.includes(courseId)) {
      return navigate('/student/dashboard');
    }

    try {
      await axios.post(`${API_URL}/${courseId}/enroll`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Update local state instantly for better UX
      setEnrolledCourseIds(prev => [...prev, courseId]);
      
      // Redirect to dashboard to see the new course
      navigate('/student/dashboard');
    } catch (err) {
      alert(err.response?.data?.msg || "Enrollment failed. Please try again.");
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loader-container">
        <Loader2 className="spinner" size={48} />
        <p>Fetching the latest courses for you...</p>
      </div>
    );
  }

  return (
    <div className="discovery-container animate-fade-in">
      <header className="discovery-header">
        <div className="header-text">
          <h1>Master Skills with <span className="gradient-text">AI-LMS</span></h1>
          <p>Professional curriculum designed for industry readiness.</p>
        </div>
        <div className="search-bar-neo">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search for MERN, Java, Flutter..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {filteredCourses.length > 0 ? (
        <div className="course-grid">
          {filteredCourses.map(course => {
            const isEnrolled = enrolledCourseIds.includes(course._id);

            return (
              <div key={course._id} className="course-card-neo">
                <div className="card-image">
                  <PlayCircle size={40} color="white" strokeWidth={1.5} />
                  <div className="image-overlay"></div>
                </div>

                <div className="card-body">
                  <div className="card-top-row">
                    <span className="card-tag">{course.category || "General"}</span>
                  </div>
                  
                  <h3>{course.title}</h3>
                  
                  <div className="instructor-info">
                    <User size={14} />
                    <span>{course.instructor?.name || "Expert Instructor"}</span>
                  </div>
                  
                  <p className="course-brief">
                    {course.description 
                      ? `${course.description.substring(0, 70)}...` 
                      : "Click enroll to start learning this professional track."}
                  </p>
                </div>
                
                <div className="card-footer">
                  <div className="price-container">
                    <IndianRupee size={16} /> 
                    <span className="price-tag">
                      {course.price === 0 || !course.price ? "Free" : course.price}
                    </span>
                  </div>
                  <button 
                    className={isEnrolled ? "btn-enrolled-neo" : "btn-enroll-neo"} 
                    onClick={() => handleEnroll(course._id)}
                  >
                    {isEnrolled ? (
                      <span className="flex-center-gap">
                        <CheckCircle size={16} /> Enrolled
                      </span>
                    ) : (
                      "Enroll Now"
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-discovery">
          <h3>No courses found matching "{searchTerm}"</h3>
          <p>Try searching for a different keyword or category.</p>
        </div>
      )}
    </div>
  );
};

export default CourseDiscovery;