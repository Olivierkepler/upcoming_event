const ChatActions = (() => {
    function handle(intentObj) {
      switch (intentObj.intent) {
        case 'ask_weather':
          return answerWeather();
  
        case 'ask_events_today':
          return answerTodayEvents();
  
        case 'hide_widget':
          return hideDashboardWidget(intentObj.widget);
  
        case 'show_widget':
          return showDashboardWidget(intentObj.widget);
  
        case 'switch_mode':
          return switchMode(intentObj.mode);
  
        default:
          return "I can help with weather, today's events, widgets, and dashboard modes.";
      }
    }
  
    function answerWeather() {
      const weather = ChatData.getWeatherSnapshot();
      return `The current weather is ${weather.temp} and ${weather.desc}.`;
    }
  
    function answerTodayEvents() {
      const events = ChatData.getTodayEvents();
  
      if (!events.length) {
        return 'There are no custom events scheduled for today.';
      }
  
      const lines = events.map(ev => {
        const parts = [ev.title, ev.time, ev.meta].filter(Boolean);
        return parts.join(' at ');
      });
  
      return `Today's events: ${lines.join('; ')}.`;
    }
  
    function hideDashboardWidget(widget) {
      if (typeof hideWidget === 'function') {
        hideWidget(widget);
        return `${widget} widget hidden.`;
      }
      return `I couldn't hide the ${widget} widget.`;
    }
  
    function showDashboardWidget(widget) {
      if (typeof showWidget === 'function') {
        showWidget(widget);
        return `${widget} widget shown.`;
      }
      return `I couldn't show the ${widget} widget.`;
    }
  
    function switchMode(mode) {
      const params = new URLSearchParams(window.location.search);
      params.set('mode', mode);
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.location.href = newUrl;
      return `Switching to ${mode} mode...`;
    }
  
    return { handle };
  })();