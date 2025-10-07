const express = require('express');
const router = express.Router();
const deepSeekAI = require('../utils/deepseekUtils');

// Generate AI content using DeepSeek
const generateAIContent = async (board, classNum, subject, type) => {
  // Define prompts based on content type
  const prompts = {
    'mcqs': `Generate 5 multiple choice questions for ${board} Class ${classNum} ${subject}. Include options, correct answer, and explanation.`,
    'notes': `Generate comprehensive notes for ${board} Class ${classNum} ${subject}. Include key concepts, examples, and chapter-wise breakdown.`,
    'hots': `Generate 3 Higher Order Thinking Skills (HOTS) questions for ${board} Class ${classNum} ${subject}. Include detailed answers and explanations.`
  };

  const prompt = prompts[type];
  if (!prompt) {
    throw new Error('Invalid content type');
  }

  // Generate content using DeepSeek AI
  const result = await deepSeekAI.generateContent(prompt);
  
  if (!result.success) {
    throw new Error(result.error || 'Failed to generate content');
  }

  // Parse the generated content (assuming it's JSON string)
  let content;
  try {
    content = JSON.parse(result.content);
  } catch (e) {
    // If not JSON, use as is
    content = result.content;
  }

  return {
    success: true,
    content: content,
    generatedAt: new Date().toISOString(),
    aiModel: "DeepSeek-v3.1",
    usage: result.usage
  };
};

// Generate AI content
router.post('/generate', async (req, res) => {
  const { board, class: classNum, subject, type } = req.body;

  // Validate required fields
  if (!board || !classNum || !subject || !type) {
    return res.status(400).json({ error: 'Missing required fields: board, class, subject, type' });
  }

  // Validate content type
  const validTypes = ['mcqs', 'notes', 'hots'];
  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: 'Invalid content type. Must be: mcqs, notes, or hots' });
  }

  try {
    const result = await generateAIContent(board, classNum, subject, type);
    res.json(result);
  } catch (error) {
    console.error('AI generation error:', error);
    res.status(500).json({ error: 'Failed to generate AI content' });
  }
});

// Get AI generation status (for async operations)
router.get('/status/:jobId', (req, res) => {
  const { jobId } = req.params;
  // In production, this would check the status of an async AI job
  res.json({
    jobId,
    status: 'completed',
    progress: 100,
    result: { /* generated content would be here */ }
  });
});

// Get available AI models
router.get('/models', (req, res) => {
  res.json([
    {
      id: 'deepseek-v3.1',
      name: 'DeepSeek v3.1',
      description: 'Advanced AI model for educational content generation',
      capabilities: ['mcqs', 'notes', 'hots', 'explanations']
    },
    {
      id: 'gpt-4',
      name: 'GPT-4',
      description: 'General purpose AI model',
      capabilities: ['mcqs', 'notes', 'hots']
    }
  ]);
});

module.exports = router;