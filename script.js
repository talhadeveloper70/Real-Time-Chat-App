// ===== DOM Elements =====
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearChat');

// ===== Constants =====
const STORAGE_KEY = 'chatMessages';

// ===== Chatbot Responses =====
const botResponses = {
    greetings: [
        "Hello! 👋 How can I help you today?",
        "Hi there! Nice to chat with you! 😊",
        "Hey! What's on your mind?",
        "Greetings! How are you doing today?"
    ],
    howAreYou: [
        "I'm doing great, thanks for asking! How about you? 😊",
        "I'm functioning perfectly! Ready to chat! 🤖",
        "All systems operational! How can I assist you?"
    ],
    help: [
        "I'm here to help! You can ask me about:\n• The weather\n• Tell me a joke\n• General questions\n• Or just have a casual chat! 💬"
    ],
    weather: [
        "I can't check real weather, but I hope it's sunny where you are! ☀️",
        "I wish I could look outside! Is it nice weather today? 🌤️"
    ],
    jokes: [
        "Why don't scientists trust atoms? Because they make up everything! 😄",
        "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
        "What do you call a fake noodle? An impasta! 🍝",
        "Why don't eggs tell jokes? They'd crack each other up! 🥚",
        "What do you call a bear with no teeth? A gummy bear! 🐻"
    ],
    thanks: [
        "You're welcome! Happy to help! 😊",
        "Anytime! That's what I'm here for! 🤖",
        "My pleasure! Let me know if you need anything else!"
    ],
    goodbye: [
        "Goodbye! Have a great day! 👋",
        "See you later! Take care! 😊",
        "Bye! It was nice chatting with you!"
    ],
    name: [
        "I'm ChatBot, your friendly AI assistant! 🤖",
        "You can call me ChatBot! Nice to meet you! 😊"
    ],
    default: [
        "That's interesting! Tell me more about it. 🤔",
        "I see! What else is on your mind?",
        "Hmm, I'm not sure about that, but I'm always learning! 📚",
        "Interesting perspective! Can you elaborate?",
        "That's a great point! What made you think of that?"
    ]
};

// ===== Utility Functions =====

/**
 * Get current time formatted as HH:MM AM/PM
 */
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
}

/**
 * Get a random item from an array
 */
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

/**
 * Scroll chat to bottom smoothly
 */
function scrollToBottom() {
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
}

/**
 * Save messages to localStorage
 */
function saveMessages(messages) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

/**
 * Load messages from localStorage
 */
function loadMessages() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
}

/**
 * Create a message element
 */
function createMessageElement(text, type, time) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = time;

    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeSpan);

    return messageDiv;
}

/**
 * Create typing indicator element
 */
function createTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'typingIndicator';
    
    for (let i = 0; i < 3; i++) {
        indicator.appendChild(document.createElement('span'));
    }
    
    return indicator;
}

/**
 * Show empty state when no messages
 */
function showEmptyState() {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.id = 'emptyState';
    emptyState.innerHTML = `
        <span class="emoji">💬</span>
        <p>No messages yet. Say hello to start a conversation!</p>
    `;
    chatMessages.appendChild(emptyState);
}

/**
 * Remove empty state
 */
function removeEmptyState() {
    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
        emptyState.remove();
    }
}

// ===== Chatbot Logic =====

/**
 * Analyze user message and generate appropriate response
 */
function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();

    // Check for greetings
    if (/^(hi|hello|hey|hola|greetings|good morning|good afternoon|good evening)/i.test(message)) {
        return getRandomResponse(botResponses.greetings);
    }

    // Check for "how are you"
    if (/how are you|how('s| is) it going|what('s| is) up|how do you do/i.test(message)) {
        return getRandomResponse(botResponses.howAreYou);
    }

    // Check for help request
    if (/help|what can you do|commands|features/i.test(message)) {
        return getRandomResponse(botResponses.help);
    }

    // Check for weather
    if (/weather|temperature|rain|sunny|cloudy|forecast/i.test(message)) {
        return getRandomResponse(botResponses.weather);
    }

    // Check for joke request
    if (/joke|funny|make me laugh|humor/i.test(message)) {
        return getRandomResponse(botResponses.jokes);
    }

    // Check for thanks
    if (/thank|thanks|appreciate|grateful/i.test(message)) {
        return getRandomResponse(botResponses.thanks);
    }

    // Check for goodbye
    if (/bye|goodbye|see you|take care|good night|gotta go/i.test(message)) {
        return getRandomResponse(botResponses.goodbye);
    }

    // Check for name question
    if (/your name|who are you|what are you/i.test(message)) {
        return getRandomResponse(botResponses.name);
    }

    // Default response
    return getRandomResponse(botResponses.default);
}

// ===== Message Handling =====

/**
 * Add a message to the chat
 */
function addMessage(text, type, saveToStorage = true) {
    removeEmptyState();
    
    const time = getCurrentTime();
    const messageElement = createMessageElement(text, type, time);
    chatMessages.appendChild(messageElement);
    
    scrollToBottom();

    if (saveToStorage) {
        const messages = loadMessages();
        messages.push({ text, type, time });
        saveMessages(messages);
    }
}

/**
 * Show typing indicator and then bot response
 */
function showBotResponse(userMessage) {
    // Show typing indicator
    const typingIndicator = createTypingIndicator();
    chatMessages.appendChild(typingIndicator);
    scrollToBottom();

    // Simulate typing delay (1-2 seconds)
    const delay = 1000 + Math.random() * 1000;

    setTimeout(() => {
        // Remove typing indicator
        typingIndicator.remove();
        
        // Generate and show bot response
        const botMessage = generateBotResponse(userMessage);
        addMessage(botMessage, 'received');
    }, delay);
}

/**
 * Send a message
 */
function sendMessage() {
    const text = messageInput.value.trim();
    
    if (text === '') return;

    // Add user message
    addMessage(text, 'sent');
    
    // Clear input
    messageInput.value = '';
    messageInput.focus();

    // Generate bot response
    showBotResponse(text);
}

/**
 * Load saved messages from localStorage
 */
function loadSavedMessages() {
    const messages = loadMessages();
    
    if (messages.length === 0) {
        showEmptyState();
        return;
    }

    messages.forEach(msg => {
        const messageElement = createMessageElement(msg.text, msg.type, msg.time);
        chatMessages.appendChild(messageElement);
    });

    scrollToBottom();
}

/**
 * Clear all messages
 */
function clearChat() {
    if (confirm('Are you sure you want to clear all messages?')) {
        chatMessages.innerHTML = '';
        localStorage.removeItem(STORAGE_KEY);
        showEmptyState();
    }
}

// ===== Event Listeners =====

// Send button click
sendBtn.addEventListener('click', sendMessage);

// Enter key press
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Clear chat button
clearBtn.addEventListener('click', clearChat);

// Disable/enable send button based on input
messageInput.addEventListener('input', () => {
    sendBtn.disabled = messageInput.value.trim() === '';
});

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    loadSavedMessages();
    sendBtn.disabled = true;
    messageInput.focus();
});
