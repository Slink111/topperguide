const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const express = require('express');
const router = express.Router();

// Middleware to check admin authentication
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  const token = authHeader.substring(7);
  
  // Simple check for demo - in production, use Firebase Auth or JWT
  if (token !== 'tojodeepmaker111') {
    return res.status(403).json({ error: 'Invalid admin credentials' });
  }
  
  next();
};

// Admin login endpoint
router.post('/login', (req, res) => {
  const { username } = req.body;
  
  if (username === 'tojodeepmaker111') {
    // In production, this would return a JWT token
    res.json({ 
      success: true, 
      message: 'Login successful',
      token: 'tojodeepmaker111' // Demo token
    });
  } else {
    res.status(401).json({ error: 'Invalid admin credentials' });
  }
});

// Get admin dashboard stats
router.get('/stats', authenticateAdmin, (req, res) => {
  // Mock stats for demo
  res.json({
    totalContent: 150,
    approvedContent: 120,
    pendingApproval: 30,
    totalUsers: 500,
    mostViewedSubject: 'Physics',
    recentActivity: [
      { action: 'Content approved', subject: 'Physics Class 10 MCQs', time: '2 hours ago' },
      { action: 'New content uploaded', subject: 'Chemistry Class 12 Notes', time: '4 hours ago' }
    ]
  });
});

// Approve content
router.post('/approve/:contentId', authenticateAdmin, (req, res) => {
  const { contentId } = req.params;
  // In production, this would update the content status in Firebase
  res.json({ 
    success: true, 
    message: `Content ${contentId} approved successfully` 
  });
});

// Reject content
router.post('/reject/:contentId', authenticateAdmin, (req, res) => {
  const { contentId } = req.params;
  // In production, this would update the content status in Firebase
  res.json({ 
    success: true, 
    message: `Content ${contentId} rejected` 
  });
});

// Upload new content
router.post('/upload', authenticateAdmin, (req, res) => {
  const { board, class: classNum, subject, type, content } = req.body;
  
  // Validate required fields
  if (!board || !classNum || !subject || !type || !content) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // In production, this would save to Firebase
  res.json({ 
    success: true, 
    message: 'Content uploaded successfully',
    contentId: `content_${Date.now()}`
  });
});

module.exports = router;