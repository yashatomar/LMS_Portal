import React, { useState } from 'react';
import { HelpCircle, Award, CheckCircle2, RefreshCw } from 'lucide-react';

const QuizView = ({ quizData, title }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSubmit = () => {
    let currentScore = 0;
    quizData.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) currentScore++;
    });
    setScore(currentScore);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 40px' }}>
        <Award size={64} color="#f59e0b" style={{ margin: '0 auto 20px' }} />
        <h2 style={{ fontSize: '32px', fontWeight: '900' }}>Quiz Completed!</h2>
        <p style={{ fontSize: '18px', color: '#64748b' }}>
          You scored <strong>{score}</strong> out of <strong>{quizData.length}</strong> correct.
        </p>
        <button 
          onClick={() => { setSubmitted(false); setAnswers({}); }}
          style={{ marginTop: '24px', background: '#f1f5f9', color: '#1e293b', padding: '12px 24px', borderRadius: '10px', fontWeight: '600', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={18} /> Retry Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <HelpCircle size={28} color="#4f46e5" />
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>{title}</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {quizData.map((q, qIdx) => (
          <div key={qIdx} style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <p style={{ fontWeight: '700', marginBottom: '16px', fontSize: '16px' }}>{qIdx + 1}. {q.question}</p>
            <div style={{ display: 'grid', gap: '10px' }}>
              {q.options.map((opt, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => setAnswers({ ...answers, [qIdx]: oIdx })}
                  style={{
                    padding: '14px 20px', borderRadius: '10px', border: '2px solid',
                    borderColor: answers[qIdx] === oIdx ? '#4f46e5' : '#f1f5f9',
                    textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
                    background: answers[qIdx] === oIdx ? '#f5f7ff' : 'white',
                    color: answers[qIdx] === oIdx ? '#4f46e5' : '#475569',
                    fontWeight: '600'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
        
        <button 
          onClick={handleSubmit}
          disabled={Object.keys(answers).length < quizData.length}
          style={{ 
            background: Object.keys(answers).length < quizData.length ? '#cbd5e1' : '#4f46e5', 
            color: 'white', padding: '18px', borderRadius: '14px', fontWeight: '700', border: 'none', 
            cursor: Object.keys(answers).length < quizData.length ? 'not-allowed' : 'pointer'
          }}
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
};

export default QuizView;