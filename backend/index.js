// index.js
// This is the main server file that connects everything together

const express = require('express');
const cors = require('cors');
const { isRestaurantRelated } = require('./roleGuard');
const { askOllama } = require('./ollamaClient');

const app = express();
app.use(cors());
app.use(express.json());

// This message is sent when user asks something off-topic
const REFUSAL_MESSAGE = `I'm Spice Garden's assistant and I can only help with 
restaurant related questions like our menu, reservations, 
opening hours, or location. How can I help you today?`;

// This is our main chat endpoint
app.post('/chat', async (req, res) => {
  
  const { message, history = [] } = req.body;

  // Check if message is empty
  if (!message || message.trim() === '') {
    return res.status(400).json({ error: 'Please type a message' });
  }

  // Run the role guard check first
  if (!isRestaurantRelated(message)) {
    return res.json({
      reply: REFUSAL_MESSAGE,
      blocked: true
    });
  }

  // If message passed the guard, send it to Ollama
  try {
    const reply = await askOllama(message, history);
    res.json({ 
      reply: reply, 
      blocked: false 
    });
  } catch (error) {
    console.error('Ollama error:', error);
    res.status(500).json({ 
      error: 'Something went wrong. Please try again.' 
    });
  }

});

// Start the server on port 3001
app.listen(3001, () => {
  console.log('Backend server is running on http://localhost:3001');
});