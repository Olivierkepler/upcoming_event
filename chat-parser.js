const ChatParser = (() => {
    function parse(message) {
      const text = message.toLowerCase();
  
      if (text.includes('weather')) {
        return { intent: 'ask_weather' };
      }
  
      if (text.includes('today') && text.includes('event')) {
        return { intent: 'ask_events_today' };
      }
  
      if (text.includes('hide') && text.includes('weather')) {
        return { intent: 'hide_widget', widget: 'clock' };
      }
  
      if (text.includes('show') && text.includes('weather')) {
        return { intent: 'show_widget', widget: 'clock' };
      }
  
      if (text.includes('hide') && text.includes('event')) {
        return { intent: 'hide_widget', widget: 'events' };
      }
  
      if (text.includes('show') && text.includes('event')) {
        return { intent: 'show_widget', widget: 'events' };
      }
  
      if (text.includes('switch to gym')) {
        return { intent: 'switch_mode', mode: 'gym' };
      }
  
      if (text.includes('switch to dining')) {
        return { intent: 'switch_mode', mode: 'dining' };
      }
  
      if (text.includes('switch to campus')) {
        return { intent: 'switch_mode', mode: 'campus' };
      }
  
      if (text.includes('switch to entertainment')) {
        return { intent: 'switch_mode', mode: 'entertainment' };
      }
  
      return { intent: 'fallback' };
    }
  
    return { parse };
  })();