const ChatUI = (() => {
    const els = {};
  
    function init() {
      els.toggleBtn = document.getElementById('chatbot-toggle');
      els.panel = document.getElementById('chatbot-panel');
      els.closeBtn = document.getElementById('chatbot-close');
      els.messages = document.getElementById('chatbot-messages');
      els.input = document.getElementById('chatbot-input');
      els.sendBtn = document.getElementById('chatbot-send');
  
      els.toggleBtn.addEventListener('click', togglePanel);
      els.closeBtn.addEventListener('click', closePanel);
      els.sendBtn.addEventListener('click', handleSend);
      els.input.addEventListener('keydown', e => {
        if (e.key === 'Enter') handleSend();
      });
    }
  
    function togglePanel() {
      els.panel.classList.toggle('hidden');
    }
  
    function closePanel() {
      els.panel.classList.add('hidden');
    }
  
    function addMessage(role, text) {
      const msg = document.createElement('div');
      msg.className = `chat-msg ${role}`;
      msg.textContent = text;
      els.messages.appendChild(msg);
      els.messages.scrollTop = els.messages.scrollHeight;
    }
  
    function getInput() {
      return els.input.value.trim();
    }
  
    function clearInput() {
      els.input.value = '';
    }
  
    function handleSend() {
      const text = getInput();
      if (!text) return;
      addMessage('user', text);
      clearInput();
  
      if (window.ChatbotApp) {
        window.ChatbotApp.processMessage(text);
      }
    }
  
    return { init, addMessage };
  })();