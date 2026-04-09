const ChatData = (() => {
    function getCurrentMode() {
      const params = new URLSearchParams(window.location.search);
      return params.get('mode') || 'campus';
    }
  
    function getStoredEvents() {
      return JSON.parse(localStorage.getItem('events') || '[]');
    }
  
    function getHiddenWidgets() {
      return JSON.parse(localStorage.getItem('hidden_widgets') || '[]');
    }
  
    function getCommercialSections() {
      return JSON.parse(localStorage.getItem('commercial_sections') || '[]');
    }
  
    function getTodayEvents() {
      const today = new Date().toDateString();
      return getStoredEvents().filter(ev => {
        return new Date(ev.date).toDateString() === today;
      });
    }
  
    function getWeatherSnapshot() {
      return {
        temp: document.getElementById('cc-temp')?.textContent || '--',
        desc: document.getElementById('cc-desc')?.textContent || 'Unavailable'
      };
    }
  
    return {
      getCurrentMode,
      getStoredEvents,
      getHiddenWidgets,
      getCommercialSections,
      getTodayEvents,
      getWeatherSnapshot
    };
  })();