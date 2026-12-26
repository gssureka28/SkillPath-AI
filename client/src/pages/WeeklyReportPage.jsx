import { useEffect, useState } from 'react';
import { CalendarRange, Printer, Clock, BookOpen, CheckCircle2 } from 'lucide-react';
import { learningApi } from '../services/api';
import StatCard from '../components/StatCard';

export default function WeeklyReportPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    learningApi.getDashboard().then(setData);
  }, []);

  if (!data) return <div style={{ color: 'var(--text-secondary)' }}>Generating weekly report...</div>;

  const { student, stats, weeklyActivity, courseProgress, weakTopics } = data;
  const totalLessonsWeek = weeklyActivity.reduce((s, d) => s + Number(d.lessons_completed || 0), 0);
  const totalQuestionsWeek = weeklyActivity.reduce((s, d) => s + Number(d.questions_solved || 0), 0);
  const maxHours = Math.max(1, ...weeklyActivity.map((d) => Number(d.study_hours || 0)));

  return (
    <div>
      <div className="page-header no-print">
        <div>
          <h1 className="page-title">Weekly Progress Report</h1>
          <p className="page-subtitle">
            Summary for <strong>{student?.full_name}</strong> • Target Role: {student?.target_role}
          </p>
        </div>
        <button onClick={() => window.print()} className="btn btn-primary btn-sm">
          <Printer size={15} /> Print / Save Report
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <StatCard icon={Clock} label="Weekly Study Hours" value={`${stats.weeklyHours} hrs`} hint="Consistent daily effort" />
        <StatCard icon={BookOpen} label="Lessons Completed" value={totalLessonsWeek} hint="This week" />
        <StatCard icon={CheckCircle2} label="Questions Solved" value={totalQuestionsWeek} hint={`Avg Quiz Score: ${stats.averageScore}%`} />
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Daily Activity Bar Chart */}
        <div className="card">
          <h2 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarRange size={18} color="var(--primary)" /> Daily Study Hours
          </h2>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 200, gap: 10, paddingTop: 10 }}>
            {weeklyActivity.map((day) => {
              const hrs = Number(day.study_hours || 0);
              const barHeight = Math.max(12, Math.round((hrs / maxHours) * 145));
              return (
                <div key={day.day_label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>{hrs}h</span>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: 40,
                      height: barHeight,
                      background: 'var(--primary)',
                      borderRadius: '8px 8px 4px 4px',
                      transition: 'height 0.3s ease',
                    }}
                  />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{day.day_label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strengths & Next Week Plan */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Strengths & Next Week Plan</h2>
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>Strongest Tracks</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {courseProgress
                .filter((c) => c.percentage > 0)
                .map((c) => (
                  <span key={c.slug} className="badge badge-green">
                    {c.title} ({c.percentage}%)
                  </span>
                ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>Focus Areas for Next Week</div>
            {weakTopics.length ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {weakTopics.map((w) => (
                  <span key={w} className="badge badge-warning">{w}</span>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Continue advancing through DSA and SQL assessments to maintain momentum.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
