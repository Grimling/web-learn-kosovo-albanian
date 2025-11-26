import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { lessons } from '../data/lessons';

const Lesson = () => {
    const { id } = useParams();
    const lesson = lessons.find(l => l.id === parseInt(id));
    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    if (!lesson) {
        return <div className="container">Lesson not found</div>;
    }

    const currentExercise = lesson.exercises[currentExerciseIndex];
    const isLastExercise = currentExerciseIndex === lesson.exercises.length - 1;

    const handleOptionClick = (option) => {
        setSelectedOption(option);
        setShowResult(true);
    };

    const nextExercise = () => {
        setSelectedOption(null);
        setShowResult(false);
        if (!isLastExercise) {
            setCurrentExerciseIndex(prev => prev + 1);
        } else {
            // Handle lesson completion (mock)
            alert("Lesson Complete!");
        }
    };

    if (!currentExercise) {
        return (
            <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <h2>{lesson.title}</h2>
                <p>No exercises available for this lesson yet.</p>
                <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Dashboard</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <Link to="/dashboard" style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>&larr; Back to Dashboard</Link>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>{lesson.title}</h2>
                <div style={{ marginBottom: '2rem', height: '4px', background: 'var(--color-bg)', borderRadius: 'var(--radius-full)' }}>
                    <div style={{
                        width: `${((currentExerciseIndex + 1) / lesson.exercises.length) * 100}%`,
                        height: '100%',
                        background: 'var(--color-primary)',
                        transition: 'width 0.3s ease'
                    }}></div>
                </div>

                <p style={{ fontSize: '1.5rem', marginBottom: '3rem', fontWeight: 'bold' }}>{currentExercise.question}</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
                    <button className="btn" style={{ border: '1px solid var(--color-border)' }}>🔊 Male</button>
                    <button className="btn" style={{ border: '1px solid var(--color-border)' }}>🔊 Female</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {currentExercise.options.map((option, index) => (
                        <button
                            key={index}
                            className="btn"
                            onClick={() => !showResult && handleOptionClick(option)}
                            style={{
                                border: '1px solid var(--color-border)',
                                padding: '1rem',
                                backgroundColor: showResult && option === currentExercise.answer ? '#dcfce7' :
                                    showResult && option === selectedOption && option !== currentExercise.answer ? '#fee2e2' : 'white',
                                borderColor: showResult && option === currentExercise.answer ? '#22c55e' : 'var(--color-border)'
                            }}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {showResult && (
                    <div style={{ marginTop: '2rem' }}>
                        <p style={{ marginBottom: '1rem', color: selectedOption === currentExercise.answer ? 'var(--color-primary)' : 'var(--color-secondary)' }}>
                            {selectedOption === currentExercise.answer ? "Correct!" : `Incorrect. The answer is ${currentExercise.answer}`}
                        </p>
                        <button className="btn btn-primary" onClick={nextExercise}>
                            {isLastExercise ? "Finish Lesson" : "Next"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Lesson;
