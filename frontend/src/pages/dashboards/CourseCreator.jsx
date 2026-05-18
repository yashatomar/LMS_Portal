import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  Video, ChevronRight, ChevronLeft, 
  Trash2, CheckCircle2, HelpCircle, Loader2, 
  Layers, Plus, X 
} from 'lucide-react';
import './CourseCreator.css';

const CourseCreator = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const isEditMode = Boolean(id);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  
  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Web Development', 
    modules: [] // Structure: { moduleName, lessons: [{ title, type, videoUrl, quizData }] }
  });

  // --- MODULE & LESSON ACTIONS ---
  const addModule = () => {
    const newModule = {
      id: Date.now().toString(),
      moduleName: '',
      lessons: []
    };
    setCourseData(prev => ({ ...prev, modules: [...prev.modules, newModule] }));
  };

  const addLesson = (modId, type) => {
    setCourseData(prev => ({
      ...prev,
      modules: prev.modules.map(mod => {
        if ((mod._id || mod.id) === modId) {
          const newLesson = {
            id: Date.now().toString(),
            title: '',
            type: type,
            videoUrl: '',
            quizData: type === 'quiz' ? [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }] : []
          };
          return { ...mod, lessons: [...mod.lessons, newLesson] };
        }
        return mod;
      })
    }));
  };

  const updateLesson = (modId, lessonIdx, field, value) => {
    setCourseData(prev => ({
      ...prev,
      modules: prev.modules.map(mod => {
        if ((mod._id || mod.id) === modId) {
          const updatedLessons = [...mod.lessons];
          updatedLessons[lessonIdx] = { ...updatedLessons[lessonIdx], [field]: value };
          return { ...mod, lessons: updatedLessons };
        }
        return mod;
      })
    }));
  };

  // --- QUIZ LOGIC ---
  const addQuestion = (modId, lessonIdx) => {
    setCourseData(prev => ({
      ...prev,
      modules: prev.modules.map(mod => {
        if ((mod._id || mod.id) === modId) {
          const updatedLessons = [...mod.lessons];
          updatedLessons[lessonIdx].quizData.push({ question: '', options: ['', '', '', ''], correctAnswer: 0 });
          return { ...mod, lessons: updatedLessons };
        }
        return mod;
      })
    }));
  };

  const updateQuizField = (modId, lessonIdx, qIdx, field, value, optIdx = null) => {
    setCourseData(prev => ({
      ...prev,
      modules: prev.modules.map(mod => {
        if ((mod._id || mod.id) === modId) {
          const updatedLessons = [...mod.lessons];
          const quiz = updatedLessons[lessonIdx].quizData;
          if (field === 'options') {
            quiz[qIdx].options[optIdx] = value;
          } else {
            quiz[qIdx][field] = value;
          }
          return { ...mod, lessons: updatedLessons };
        }
        return mod;
      })
    }));
  };

  // --- FETCH & SAVE ---
  useEffect(() => {
    if (isEditMode) {
      const fetchCourseDetails = async () => {
        try {
          const token = localStorage.getItem('token');
          const response = await axios.get(`http://localhost:5000/api/courses/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setCourseData({
            ...response.data,
            price: response.data.price?.toString() || '',
          });
        } catch (err) { navigate('/instructor/dashboard'); }
        finally { setLoading(false); }
      };
      fetchCourseDetails();
    }
  }, [id, isEditMode, navigate]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const finalPayload = {
        ...courseData,
        price: Number(courseData.price) || 0,
        modules: courseData.modules.map(mod => ({
          moduleName: mod.moduleName || "Untitled Module",
          lessons: mod.lessons.map(l => ({
            title: l.title || "Untitled Lesson",
            type: l.type,
            videoUrl: l.videoUrl,
            quizData: l.type === 'quiz' ? l.quizData : []
          }))
        }))
      };

      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/courses/${id}`, finalPayload, config);
      } else {
        await axios.post('http://localhost:5000/api/courses', finalPayload, config);
      }
      navigate('/instructor/dashboard');
    } catch (err) { alert("Save failed: " + err.message); }
    finally { setSaving(false); }
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  if (loading) return <div className="creator-loader"><Loader2 className="spinner" /></div>;

  return (
    <div className="creator-wrapper">
      <div className="creator-container">
        <header className="creator-header">
          <div className="header-text">
            <h1>{isEditMode ? "Update Course" : "Create New Course"}</h1>
            <p>Admin Dashboard » Curriculum Designer</p>
          </div>
          <div className="stepper-bar">
            {['Details', 'Curriculum', 'Review'].map((label, i) => (
              <div key={i} className={`step-node ${step >= i + 1 ? 'active' : ''}`}>
                <div className="node-circle">{i + 1}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="creator-card">
          {step === 1 && (
            <div className="step-content">
              <div className="grid-form">
                <div className="input-field full">
                  <label>Course Title</label>
                  <input value={courseData.title} onChange={(e) => setCourseData({...courseData, title: e.target.value})} />
                </div>
                <div className="input-field">
                  <label>Category</label>
                  <select value={courseData.category} onChange={(e) => setCourseData({...courseData, category: e.target.value})}>
                    <option value="Web Development">Web Development</option>
                    <option value="App Development">App Development</option>
                  </select>
                </div>
                <div className="input-field">
                  <label>Price (₹)</label>
                  <input type="number" value={courseData.price} onChange={(e) => setCourseData({...courseData, price: e.target.value})} />
                </div>
                <div className="input-field full">
                  <label>Description</label>
                  <textarea rows="4" value={courseData.description} onChange={(e) => setCourseData({...courseData, description: e.target.value})} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <button className="add-module-master" onClick={addModule}><Plus size={16}/> Add New Module</button>
              <div className="builder-canvas">
                {courseData.modules.map((mod, mIdx) => (
                  <div key={mod._id || mod.id} className="module-card">
                    <input 
                      className="module-name-input" 
                      placeholder="Module Name (e.g. Introduction)" 
                      value={mod.moduleName} 
                      onChange={(e) => {
                        const newMods = [...courseData.modules];
                        newMods[mIdx].moduleName = e.target.value;
                        setCourseData({...courseData, modules: newMods});
                      }}
                    />
                    
                    <div className="lessons-list">
                      {mod.lessons.map((lesson, lIdx) => (
                        <div key={lIdx} className="lesson-item">
                          <div className="lesson-header">
                            <span>{lesson.type.toUpperCase()}</span>
                            <input placeholder="Lesson Title" value={lesson.title} onChange={(e) => updateLesson(mod._id || mod.id, lIdx, 'title', e.target.value)} />
                          </div>

                          {lesson.type === 'video' && (
                            <input className="url-input" placeholder="YouTube URL" value={lesson.videoUrl} onChange={(e) => updateLesson(mod._id || mod.id, lIdx, 'videoUrl', e.target.value)} />
                          )}

                          {lesson.type === 'quiz' && (
                            <div className="quiz-builder">
                              {lesson.quizData.map((q, qIdx) => (
                                <div key={qIdx} className="q-box">
                                  <input placeholder="Question Text" value={q.question} onChange={(e) => updateQuizField(mod._id || mod.id, lIdx, qIdx, 'question', e.target.value)} />
                                  {q.options.map((opt, oIdx) => (
                                    <div key={oIdx} className="opt-row">
                                      <input type="radio" checked={q.correctAnswer === oIdx} onChange={() => updateQuizField(mod._id || mod.id, lIdx, qIdx, 'correctAnswer', oIdx)} />
                                      <input value={opt} onChange={(e) => updateQuizField(mod._id || mod.id, lIdx, qIdx, 'options', e.target.value, oIdx)} />
                                    </div>
                                  ))}
                                </div>
                              ))}
                              <button onClick={() => addQuestion(mod._id || mod.id, lIdx)}>+ Add Question</button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="module-actions">
                      <button onClick={() => addLesson(mod._id || mod.id, 'video')}>+ Video</button>
                      <button onClick={() => addLesson(mod._id || mod.id, 'quiz')}>+ Quiz</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content">
              <h3>Review Course: {courseData.title}</h3>
              <p>{courseData.modules.length} Modules configured.</p>
            </div>
          )}

          <footer className="creator-footer">
            <button className="btn-secondary" onClick={prevStep} disabled={step === 1}><ChevronLeft size={18}/> Back</button>
            {step === 3 ? (
              <button className="btn-primary launch" onClick={handleSave} disabled={saving}>
                {saving ? "Publishing..." : (isEditMode ? "Update Course" : "Publish Course")}
              </button>
            ) : (
              <button className="btn-primary" onClick={nextStep}>Continue <ChevronRight size={18}/></button>
            )}
          </footer>
        </div>
      </div>
    </div>
  );
};

export default CourseCreator;