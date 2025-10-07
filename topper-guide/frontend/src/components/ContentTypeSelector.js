import React from 'react';

const ContentTypeSelector = ({ selectedBoard, selectedSubject, selectedClass, onContentTypeSelect, onBack }) => {
  const contentTypes = [
    {
      id: 'mcqs',
      name: 'MCQs',
      icon: '❓',
      description: 'Multiple Choice Questions with answers'
    },
    {
      id: 'long-notes',
      name: 'Long Answer Notes',
      icon: '📝',
      description: 'Detailed notes and explanations'
    },
    {
      id: 'hots',
      name: 'HOTS Questions',
      icon: '🧠',
      description: 'Higher Order Thinking Skills questions'
    }
  ];

  return (
    <div className="content-type-selector">
      <div className="navigation-header">
        <button onClick={onBack} className="back-btn">
          ← Back to Classes
        </button>
        <h2 className="selector-title">
          Select Content Type for {selectedSubject.name} Class {selectedClass} ({selectedBoard})
        </h2>
      </div>
      <div className="content-type-grid">
        {contentTypes.map((type) => (
          <div
            key={type.id}
            className="content-type-card"
            onClick={() => onContentTypeSelect(type)}
          >
            <div className="content-type-icon">{type.icon}</div>
            <h3 className="content-type-title">{type.name}</h3>
            <p className="content-type-description">{type.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentTypeSelector;