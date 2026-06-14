// roleGuard.js
// This file decides if a user's message is restaurant-related or not

const ALLOWED_TOPICS = [
  'menu', 'food', 'drink', 'order', 'reservation', 'table', 'booking',
  'hours', 'open', 'close', 'location', 'address', 'price', 'cost',
  'chef', 'cuisine', 'dish', 'meal', 'lunch', 'dinner', 'breakfast',
  'allergy', 'vegetarian', 'vegan', 'gluten', 'delivery', 'takeaway',
  'parking', 'wifi', 'staff', 'waiter', 'special', 'today', 'restaurant',
  'eat', 'hungry', 'taste', 'spicy', 'dessert', 'soup', 'salad', 'drink',
  'water', 'juice', 'coffee', 'tea', 'beer', 'wine', 'hi', 'hello', 'hey',
  'help', 'thanks', 'thank'
];

const BLOCKED_TOPICS = [
  'code', 'python', 'javascript', 'program', 'script', 'hack',
  'essay', 'story', 'poem', 'translate', 'math', 'calculate',
  'news', 'politics', 'weather', 'sport', 'movie', 'song',
  'homework', 'assignment', 'exam', 'study', 'explain', 'define',
  'history', 'science', 'technology', 'finance', 'stock', 'crypto'
];

function isRestaurantRelated(message) {
  const lower = message.toLowerCase();

  // Check blocked topics first
  for (const blocked of BLOCKED_TOPICS) {
    if (lower.includes(blocked)) return false;
  }

  // Check allowed topics
  for (const allowed of ALLOWED_TOPICS) {
    if (lower.includes(allowed)) return true;
  }

  // Allow short messages like "yes", "no", "okay"
  if (lower.split(' ').length <= 3) return true;

  // Block everything else
  return false;
}

module.exports = { isRestaurantRelated };