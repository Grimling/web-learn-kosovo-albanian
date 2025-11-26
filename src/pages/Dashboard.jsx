import React from 'react';
import { Link } from 'react-router-dom';
import { userStats, lessons } from '../data/lessons';

const Dashboard = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Welcome back!</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <span className="card" style={{ padding: '0.5rem 1rem' }}>🔥 {userStats.streak} Day Streak</span>
                    <span className="card" style={{ padding: '0.5rem 1rem' }}>⭐ {userStats.xp} XP</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Continue Learning</h3>
                    {lessons.length > 0 && (
                        <>
                            <p style={{ marginBottom: '0.5rem', fontWeight: '600' }}>{lessons[0].title}</p>
                            <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>{lessons[0].description}</p>
                            <Link to={`/lesson/${lessons[0].id}`} className="btn btn-primary" style={{ width: '100%' }}>
                                Start Lesson
                            </Link>
                        </>
                    )}
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Daily Goal</h3>
                    <p>{userStats.dailyProgress} / {userStats.dailyGoal} words learned today</p>
                    <div style={{ height: '8px', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-full)', marginTop: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ width: `${(userStats.dailyProgress / userStats.dailyGoal) * 100}%`, height: '100%', backgroundColor: 'var(--color-secondary)' }}></div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>All Lessons</h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {lessons.map(lesson => (
                        <div key={lesson.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4 style={{ marginBottom: '0.25rem' }}>{lesson.title}</h4>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{lesson.description}</p>
                            </div>
                            <Link to={`/lesson/${lesson.id}`} className="btn" style={{ border: '1px solid var(--color-border)' }}>
                                Start
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
