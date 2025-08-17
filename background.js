// background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getRemaining") {
    const showtimeId = request.id;
    
    if (!showtimeId || !/^\d+$/.test(showtimeId)) {
      sendResponse({ error: "Invalid showtime ID" });
      return;
    }
    
    const url = `https://thefridacinema.org/wp-json/nj/v1/showtime/${showtimeId}`;
    
    console.log('Frida Tickets Checker: Requesting remaining tickets info, URL:', url);
    
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Frida Tickets Checker: API response data:', data);
        
        // Parse ticket data
        const initial = parseInt(data._initial_qty) || 0;
        const sold = parseInt(data._sold_qty) || 0;
        const reserved = parseInt(data._reserved_qty) || 0;
        
        // Calculate remaining tickets
        const remaining = Math.max(0, initial - sold - reserved);
        
        console.log('Frida Tickets Checker: Calculated remaining tickets:', {
          initial,
          sold,
          reserved,
          remaining
        });
        
        sendResponse({ 
          remaining,
          details: {
            initial,
            sold,
            reserved
          }
        });
      })
      .catch((err) => {
        console.error('Frida Tickets Checker: Request failed:', err);
        sendResponse({ 
          error: err.message || 'Network request failed',
          details: err.toString()
        });
      });
    
    // Return true to indicate async response
    return true;
  }
});

// Extension installation initialization
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Frida Tickets Checker: Extension installed/updated', details);
});

// Extension startup initialization
chrome.runtime.onStartup.addListener(() => {
  console.log('Frida Tickets Checker: Extension started');
}); 