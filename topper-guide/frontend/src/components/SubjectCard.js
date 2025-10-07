import React, { lazy, Suspense } from 'react';
const LargeImage = lazy(() => import('./LargeImage'));


const SubjectCard = ({ subject, onSelect }) => {
  const getIcon = (subjectId) => {
    const icons = {
      physics: '⚛️',
      chemistry: '🧪',
      biology: '🧬',
      computer: '💻'
    };
    return icons[subjectId] || '📚';
  };

  return (
    <div className="subject-card" onClick={() => onSelect(subject)}>
      <div className="subject-icon">{getIcon(subject.id)}</div>
      <h2 className="subject-title">{subject.name}</h2>
      <p className="subject-description">{subject.description}</p>
    </div>
  );
};

export default SubjectCard;