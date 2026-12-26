import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { learningApi } from '../services/api';

export default function LearnPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    learningApi
      .getCourses()
      .then((res) => setCourses(res.courses))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: 'var(--text-secondary)' }}>Loading programming tracks...</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Programming Learning Tracks</h1>
          <p className="page-subtitle">
            Structured lessons with simple explanations, code examples, expected outputs, and practice questions.
          </p>
        </div>
      </div>

      <div className="grid-3">
        {courses.map((course) => (
          <div key={course.slug} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-green">{course.category}</span>
              <span className="badge badge-neutral">{course.difficulty}</span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code2 size={18} color="var(--primary)" />
                {course.title}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                {course.description}
              </p>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> {course.estimatedHours} hrs
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={14} color="var(--primary)" /> {course.completedTopics}/{course.totalTopics} topics
              </span>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                <span>Progress</span>
                <strong>{course.progressPercent}%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${course.progressPercent}%` }} />
              </div>
            </div>

            <Link to={`/learn/${course.slug}`} className="btn btn-primary btn-sm" style={{ marginTop: 'auto' }}>
              Open Track <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
