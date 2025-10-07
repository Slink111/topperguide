import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useState } from 'react';
const ClassSelector = React.lazy(() => import('./components/ClassSelector'));
const ContentTypeSelector = React.lazy(() => import('./components/ContentTypeSelector'));
const AdminPanel = React.lazy(() => import('./components/AdminPanel'));
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import SubjectCard from './components/SubjectCard';
import ClassSelector from './components/ClassSelector';
import ContentTypeSelector from './components/ContentTypeSelector';
import AdminPanel from './components/AdminPanel';

function MainApp() {
  const [selectedBoard, setSelectedBoard] = useState('CBSE');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedContentType, setSelectedContentType] = useState(null);

  const boards = ['CBSE', 'ICSE'];
  const subjects = [
    {
      id: 'physics',
      name: 'Physics',
      icon: '⚛️',
      description: 'Comprehensive physics study materials for all classes'
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      icon: '🧪',
      description: 'Detailed chemistry notes and practice questions'
    },
    {
      id: 'biology',
      name: 'Biology',
      description: 'Biology concepts and diagrams for better understanding'
    },
    {
      id: 'computer',
      name: 'Computer Science',
      icon: '💻',
      description: 'Programming concepts and computer fundamentals'
    }
  ];

  const handleBoardSelect = (board) => {
    setSelectedBoard(board);
  };

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
    setSelectedClass(null);
    setSelectedContentType(null);
  };

  const handleClassSelect = (classNum) => {
    setSelectedClass(classNum);
    setSelectedContentType(null);
  };

  const handleContentTypeSelect = (contentType) => {
    setSelectedContentType(contentType);
    // This will load the actual content in the future
    console.log(`Selected ${contentType.name} for ${selectedSubject.name} Class ${selectedClass} (${selectedBoard})`);
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
    setSelectedClass(null);
    setSelectedContentType(null);
  };

  const handleBackToClasses = () => {
    setSelectedClass(null);
    setSelectedContentType(null);
  };

  const handleBackToContentTypes = () => {
    setSelectedContentType(null);
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);
  };
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  return (
    <div className="App">
      <button className="dark-mode-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
      <Header selectedBoard={selectedBoard} onBoardSelect={handleBoardSelect} />

      <main className="container">
        {!selectedSubject && (
          <div className="subject-grid">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onSelect={handleSubjectSelect}
              />
            ))}
          </div>
        )}

        {selectedSubject && !selectedClass && (
          <ClassSelector
            selectedBoard={selectedBoard}
            selectedSubject={selectedSubject}
            onClassSelect={handleClassSelect}
            onBack={handleBackToSubjects}
          />
        )}

        {selectedSubject && selectedClass && !selectedContentType && (
          <ContentTypeSelector
            selectedBoard={selectedBoard}
            selectedSubject={selectedSubject}
            selectedClass={selectedClass}
            onContentTypeSelect={handleContentTypeSelect}
            onBack={handleBackToClasses}
          />
        )}

        {selectedContentType && (
          <div className="content-display">
            <h2>Content for {selectedSubject.name} Class {selectedClass} ({selectedBoard}) - {selectedContentType.name}</h2>
            <p>This is where the actual content will be displayed.</p>
            <button onClick={handleBackToContentTypes} className="back-btn">
              Back to Content Types
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}

export default App;