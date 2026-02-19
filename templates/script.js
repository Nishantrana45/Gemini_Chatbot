
// Auto-scroll to bottom
function scrollToBottom() {
  const container = document.getElementById('chatMessages');
  container.scrollTop = container.scrollHeight;
}

// On page load
window.addEventListener('load', () => {
  scrollToBottom();
});

// Quick send from suggestion buttons
function quickSend(text) {
  const input = document.getElementById('chatInput');
  input.value = text;
  document.getElementById('chatForm').submit();
}

// Handle form submit with animation
function handleSubmit(e) {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();

  if (!message) {
    e.preventDefault();
    return;
  }

  // Hide empty state
  const emptyState = document.getElementById('emptyState');
  if (emptyState) {
    emptyState.style.display = 'none';
  }

  // Create user message bubble immediately
  const messagesContainer = document.getElementById('chatMessages');
  const now = new Date();
  const timeStr = now.getHours().toString().padStart(2, '0') + ':' +
    now.getMinutes().toString().padStart(2, '0');

  const userMsg = document.createElement('div');
  userMsg.className = 'message-group user';
  userMsg.innerHTML = `
            <div class="msg-avatar user">
                <i class="fas fa-user"></i>
            </div>
            <div class="msg-content">
                <div class="msg-bubble user">${escapeHtml(message)}</div>
                <div class="msg-time">You &bull; ${timeStr}</div>
            </div>
        `;
  messagesContainer.insertBefore(userMsg, document.getElementById('typingIndicator'));

  // Show typing indicator
  document.getElementById('typingIndicator').classList.add('show');

  scrollToBottom();

  // Let the form submit naturally after a brief moment
  // (If using AJAX, you'd prevent default and handle it here)
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// Clear chat
function clearChat() {
  if (confirm('Clear all messages?')) {
    window.location.href = '/';
  }
}

// Enable/disable send button based on input
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

chatInput.addEventListener('input', () => {
  sendBtn.disabled = !chatInput.value.trim();
});

// Initial state
sendBtn.disabled = !chatInput.value.trim();



