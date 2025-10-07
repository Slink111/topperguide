import React from 'react';

const ClassSelector = ({ selectedBoard, selectedSubject, onClassSelect, onBack }) => {
  const classes = [7, 8, 9, 10, 11, 12];

  return (
    <div className="class-selector">
      <div className="navigation-header">
        <button onClick={onBack} className="back-btn">
          ← Back to Subjects
        </button>
        <h2 className="selector-title">
          Select Class for {selectedSubject.name} ({selectedBoard})
        </h2>
      </div>
      <div className="class-grid">
        {classes.map((classNum) => (
          <div
            key={classNum}
            className="class-card"
            onClick={() => onClassSelect(classNum)}
          >
            <div className="class-icon">📚</div>
            <h3 className="class-title">Class {classNum}</h3>
            <p className="class-description">
              {selectedBoard} {selectedSubject.name} for Class {classNum}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassSelector;