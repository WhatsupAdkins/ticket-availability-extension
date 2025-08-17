// content.js
(function() {
  'use strict';
  
  // Wait for page to fully load
  function waitForElement(selector, timeout = 5000) {
    return new Promise((resolve, reject) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }
      
      const observer = new MutationObserver((mutations, obs) => {
        const element = document.querySelector(selector);
        if (element) {
          obs.disconnect();
          resolve(element);
        }
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      
      setTimeout(() => {
        observer.disconnect();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    });
  }
  
  // Display remaining tickets information
  function displayRemainingTickets(remaining) {
    // Check if remaining tickets info is already displayed
    if (document.getElementById('frida-tickets-remaining')) {
      return;
    }
    
    const infoDiv = document.createElement('div');
    infoDiv.id = 'frida-tickets-remaining';
    infoDiv.style.cssText = `
      padding: 8px 12px;
      background: linear-gradient(135deg, #fdf2c0 0%, #fef3c7 100%);
      color: #333;
      margin: 8px 0;
      border-radius: 6px;
      border: 1px solid #f59e0b;
      font-weight: 500;
      font-size: 14px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    
    // Add icon
    const icon = document.createElement('span');
    icon.innerHTML = '🎫';
    icon.style.fontSize = '16px';
    
    const text = document.createElement('span');
    text.textContent = `Remaining Tickets: ${remaining}`;
    
    infoDiv.appendChild(icon);
    infoDiv.appendChild(text);
    
    // Try to insert at appropriate position
    const selectSection = document.querySelector('.ticket-quantity') || 
                         document.querySelector('.quantity-selector') ||
                         document.querySelector('form') ||
                         document.body;
    
    if (selectSection) {
      selectSection.insertBefore(infoDiv, selectSection.firstChild);
    } else {
      document.body.insertBefore(infoDiv, document.body.firstChild);
    }
  }
  
  // Main function
  async function main() {
    try {
      // Wait for page to load completely
      await new Promise(resolve => {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', resolve);
        } else {
          resolve();
        }
      });
      
      // Find showtime ID
      let showtimeId = null;
      
      // Method 1: Find hidden sid input field
      const sidInput = document.querySelector('input[name="sid"]');
      if (sidInput && sidInput.value) {
        showtimeId = sidInput.value;
      }
      
      // Method 2: Extract ID from URL
      if (!showtimeId) {
        const urlMatch = window.location.pathname.match(/\/purchase\/(\d+)/);
        if (urlMatch) {
          showtimeId = urlMatch[1];
        }
      }
      
      // Method 3: Find other elements that might contain ID
      if (!showtimeId) {
        const idElements = document.querySelectorAll('[data-showtime-id], [data-id]');
        for (const element of idElements) {
          const id = element.dataset.showtimeId || element.dataset.id;
          if (id && /^\d+$/.test(id)) {
            showtimeId = id;
            break;
          }
        }
      }
      
      if (!showtimeId) {
        console.log('Frida Tickets Checker: Showtime ID not found');
        return;
      }
      
      console.log('Frida Tickets Checker: Found showtime ID:', showtimeId);
      
      // Send message to background script to request remaining tickets info
      chrome.runtime.sendMessage(
        { action: "getRemaining", id: showtimeId },
        function(response) {
          if (chrome.runtime.lastError) {
            console.error('Frida Tickets Checker: Message send failed:', chrome.runtime.lastError);
            return;
          }
          
          if (!response || response.error) {
            console.error('Frida Tickets Checker: Failed to get remaining tickets info:', response?.error);
            return;
          }
          
          console.log('Frida Tickets Checker: Remaining tickets info:', response);
          displayRemainingTickets(response.remaining);
        }
      );
      
    } catch (error) {
      console.error('Frida Tickets Checker: Execution error:', error);
    }
  }
  
  // Start main function
  main();
})(); 