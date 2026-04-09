window.ChatbotApp = (() => {
    function init() {
      ChatUI.init();
      ChatUI.addMessage(
        'bot',
        'Hi! I can help with events, weather, widgets, and dashboard modes.'
      );
    }
  
    function processMessage(message) {
      const parsed = ChatParser.parse(message);
      const response = ChatActions.handle(parsed);
      ChatUI.addMessage('bot', response);
    }
  
    return { init, processMessage };
  })();
  
  document.addEventListener('DOMContentLoaded', () => {
    window.ChatbotApp.init();
  });