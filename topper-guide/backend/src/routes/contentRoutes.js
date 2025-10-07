const express = require('express');
const router = express.Router();

// Mock data for demo - in production, this would come from Firebase
const mockContent = {
  'cbse': {
    '10': {
      'physics': {
        'mcqs': [
          {
            id: 'phy_mcq_1',
            question: 'What is the SI unit of force?',
            options: ['Newton', 'Joule', 'Watt', 'Pascal'],
            correctAnswer: 'Newton',
            explanation: 'Force is measured in Newtons (N) in the SI system.',
            chapter: 'Force and Laws of Motion'
          }
        ],
        'notes': [
          {
            id: 'phy_note_1',
            title: 'Laws of Motion',
            content: 'Newton\'s first law: An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.',
            chapters: ['Chapter 1: Motion', 'Chapter 2: Forces']
          }
        ],
        'hots': [
          {
            id: 'phy_hot_1',
            question: 'Explain the principle of conservation of momentum with examples.',
            answer: 'The principle states that the total momentum of a closed system remains constant unless acted upon by external forces. Example: When two ice skaters push off each other, their momenta are equal and opposite.'
          }
        ]
      }
    }
  },
  'icse': {
    '10': {
      'physics': {
        'mcqs': [
          {
            id: 'phy_mcq_icse_1',
            question: 'What is the unit of pressure?',
            options: ['Pascal', 'Newton', 'Joule', 'Watt'],
            correctAnswer: 'Pascal',
            explanation: 'Pressure is measured in Pascals (Pa) in the SI system.',
            chapter: 'Pressure in Fluids'
          }
        ]
      }
    }
  }
};

// Get content by board, class, subject, and type
router.get('/:board/:class/:subject/:type', (req, res) => {
  const { board, class: classNum, subject, type } = req.params;

  // Validate parameters
  if (!['cbse', 'icse'].includes(board.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid board. Must be: cbse or icse' });
  }

  if (!['7', '8', '9', '10', '11', '12'].includes(classNum)) {
    return res.status(400).json({ error: 'Invalid class. Must be: 7, 8, 9, 10, 11, or 12' });
  }

  if (!['physics', 'chemistry', 'biology', 'computer'].includes(subject.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid subject. Must be: physics, chemistry, biology, or computer' });
  }

  if (!['mcqs', 'notes', 'hots'].includes(type.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid content type. Must be: mcqs, notes, or hots' });
  }

  // Get content from mock data (in production, this would query Firebase)
  const content = mockContent[board.toLowerCase()]?.[classNum]?.[subject.toLowerCase()]?.[type.toLowerCase()];

  if (!content) {
    return res.status(404).json({ error: 'Content not found for the specified parameters' });
  }

  res.json({
    board,
    class: classNum,
    subject,
    type,
    content,
    totalItems: content.length,
    lastUpdated: new Date().toISOString()
  });
});

// Get all chapters for a subject and class
router.get('/chapters/:board/:class/:subject', (req, res) => {
  const { board, class: classNum, subject } = req.params;

  // Mock chapter data - in production, this would come from Firebase
  const chapters = {
    'physics': ['Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound'],
    'chemistry': ['Matter', 'Atoms and Molecules', 'Structure of Atom', 'Periodic Classification'],
    'biology': ['Cell', 'Tissues', 'Diversity in Living Organisms', 'Life Processes'],
    'computer': ['Computer Systems', 'Programming', 'Networking', 'Database Management']
  };

  res.json({
    board,
    class: classNum,
    subject,
    chapters: chapters[subject.toLowerCase()] || [],
    totalChapters: (chapters[subject.toLowerCase()] || []).length
  });
});

// Search content
router.get('/search', (req, res) => {
  const { q, board, class: classNum, subject, type } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Search query is required' });
  }

  // Mock search results
  const results = [
    {
      id: 'search_1',
      title: 'Force and Motion MCQs',
      type: 'mcqs',
      subject: 'physics',
      class: '10',
      board: 'cbse',
      relevance: 0.95
    },
    {
      id: 'search_2',
      title: 'Chemical Reactions Notes',
      type: 'notes',
      subject: 'chemistry',
      class: '10',
      board: 'cbse',
      relevance: 0.88
    }
  ];

  res.json({
    query: q,
    filters: { board, class: classNum, subject, type },
    results,
    totalResults: results.length
  });
});

module.exports = router;