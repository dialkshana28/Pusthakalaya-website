/* === PUSTHALAYA PDF BOT - MAIN JAVASCRIPT === */
/* ⚠️ SECURITY WARNING: Bot token exposed in client-side code is not secure for production */

// TELEGRAM BOT CONFIGURATION
const TELEGRAM_BOT_TOKEN = '7660738099:AAHjHLigaHM7PsfbMaPI2-FInBY-swBkrnE';
const TELEGRAM_CHAT_ID = '1667542409';

// Google Apps Script URL for Lookup (Replace with your actual URL)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwWSFOexO7cfpkhNKHoIin29sYX0M-uyFQe4F0C8UAQ27I6jVSFKftNe_Vxzb9rl9N2/exec';

// === MOBILE MENU TOGGLE ===
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Initialize page-specific functions
  initFAQ();
  initPremiumPage();
  initRequestPage();
  initLookupPage();
  initBankDetails();
});

// === FAQ ACCORDION ===
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });
        item.classList.toggle('active');
      });
    }
  });
}

// === PREMIUM ID VALIDATION ===
function validatePremiumId(id) {
  // Must be exactly 8 characters
  if (id.length !== 8) {
    return false;
  }
  // Second character must be 'd'
  if (id.charAt(1) !== 'd') {
    return false;
  }
  // Sixth character must be '8'
  if (id.charAt(5) !== '8') {
    return false;
  }
  // All characters must be alphanumeric
  if (!/^[a-zA-Z0-9]+$/.test(id)) {
    return false;
  }
  return true;
}

// === PREMIUM PAGE ===
function initPremiumPage() {
  const planCards = document.querySelectorAll('.plan');
  const selectedPlanInput = document.getElementById('selectedPlan');
  const orderForm = document.getElementById('orderForm');
  const dashboard = document.getElementById('dashboard');
  const loginIdInput = document.getElementById('loginId');
  const loginIdError = document.getElementById('loginIdError');

  if (planCards.length > 0) {
    planCards.forEach(card => {
      card.addEventListener('click', () => {
        planCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        if (selectedPlanInput) {
          selectedPlanInput.value = card.dataset.plan;
        }
      });
    });
  }

  // Real-time Premium ID validation
  if (loginIdInput) {
    loginIdInput.addEventListener('input', () => {
      const value = loginIdInput.value.trim();
      if (value.length > 0 && !validatePremiumId(value)) {
        loginIdError.style.display = 'block';
        loginIdError.textContent = 'Invalid Premium ID format';
      } else {
        loginIdError.style.display = 'none';
      }
    });
  }

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('fullName').value;
      const phone = document.getElementById('phoneNumber').value;
      const loginId = document.getElementById('loginId').value.trim();
      const transactionId = document.getElementById('transactionId').value;
      const terms = document.getElementById('terms')?.checked;

      // Validation
      if (!name || !phone || !loginId || !transactionId) {
        alert('Please fill in all required fields');
        return;
      }

      // Premium ID Validation
      if (!validatePremiumId(loginId)) {
        loginIdError.style.display = 'block';
        loginIdError.textContent = 'Invalid Premium ID format. Please check and try again.';
        alert('Invalid Premium ID format. Please check your ID and try again.');
        return;
      }

      if (!terms) {
        alert('You must agree to the terms and conditions');
        return;
      }

      // Show dashboard (simulate successful submission)
      if (dashboard) {
        dashboard.style.display = 'block';
        
        document.getElementById('dashName').textContent = name;
        document.getElementById('dashPhone').textContent = phone;
        document.getElementById('dashPlan').textContent = selectedPlanInput?.value || 'Monthly';
        document.getElementById('dashLoginId').textContent = loginId;
        
        const orderId = generateOrderId();
        document.getElementById('dashOrderId').textContent = orderId;
        
        const plan = selectedPlanInput?.value || 'Monthly';
        const dates = calculateDates(plan);
        document.getElementById('dashStartDate').textContent = dates.start;
        document.getElementById('dashEndDate').textContent = dates.end;
        
        dashboard.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  const copyBtn = document.getElementById('copyCommand');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const command = document.getElementById('activationCommand').textContent;
      navigator.clipboard.writeText(command).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied!';
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      });
    });
  }

  initStarRatings();
}

// === STAR RATINGS ===
function initStarRatings() {
  const ratingSections = document.querySelectorAll('.stars');
  
  ratingSections.forEach(section => {
    const stars = section.querySelectorAll('span');
    
    stars.forEach((star, index) => {
      star.addEventListener('click', () => {
        stars.forEach((s, i) => {
          if (i <= index) {
            s.classList.add('active');
            s.textContent = '★';
          } else {
            s.classList.remove('active');
            s.textContent = '★';
          }
        });
      });

      star.addEventListener('mouseover', () => {
        stars.forEach((s, i) => {
          s.style.color = i <= index ? 'var(--gold)' : '#ddd';
        });
      });

      star.addEventListener('mouseout', () => {
        stars.forEach((s, i) => {
          s.style.color = s.classList.contains('active') ? 'var(--gold)' : '#ddd';
        });
      });
    });
  });

  const ratingForm = document.getElementById('ratingForm');
  if (ratingForm) {
    ratingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your rating!');
      ratingForm.reset();
      document.querySelectorAll('.stars span').forEach(s => {
        s.classList.remove('active');
      });
    });
  }
}

// === REQUEST PAGE - TELEGRAM INTEGRATION ===
function initRequestPage() {
  const requestForm = document.getElementById('pdfRequestForm');
  const successMessage = document.getElementById('successMessage');

  if (requestForm) {
    requestForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = requestForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<div class="spinner"></div> Sending...';
      submitBtn.disabled = true;

      try {
        const formData = {
          name: document.getElementById('reqName').value,
          phone: document.getElementById('reqPhone').value,
          email: document.getElementById('reqEmail').value,
          pdfTitle: document.getElementById('pdfTitle').value,
          author: document.getElementById('author').value,
          category: document.getElementById('category').value,
          description: document.getElementById('description').value,
          priority: document.querySelector('input[name="priority"]:checked').value
        };

        const requestId = generateRequestId();

        // Send to Telegram
        await sendToTelegram(formData, requestId);

        // Also send to Google Sheets (optional)
        // await sendToGoogleSheets(formData, requestId);

        document.getElementById('requestIdDisplay').textContent = requestId;
        requestForm.style.display = 'none';
        if (successMessage) {
          successMessage.style.display = 'block';
        }

      } catch (error) {
        console.error('Error:', error);
        alert('Failed to submit request. Please try again or contact support on Telegram.');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
}

// === SEND TO TELEGRAM ===
async function sendToTelegram(data, requestId) {
  const message = `
📚 *NEW PDF REQUEST*

🆔 *Request ID:* ${requestId}
👤 *Name:* ${data.name}
📱 *Phone:* ${data.phone}
📧 *Email:* ${data.email || 'Not provided'}
📖 *PDF Title:* ${data.pdfTitle}
✍️ *Author:* ${data.author || 'Not specified'}
📂 *Category:* ${data.category}
📝 *Description:* ${data.description || 'None'}
⚡ *Priority:* ${data.priority}
🕐 *Date:* ${new Date().toLocaleString('en-GB')}

────────────────────
@teamceylon PDF Bot
  `.trim();

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'Markdown'
    })
  });

  if (!response.ok) {
    throw new Error('Telegram API error');
  }

  return await response.json();
}

// === SEND TO GOOGLE SHEETS (Optional) ===
async function sendToGoogleSheets(data, requestId) {
  const url = APPS_SCRIPT_URL;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      action: 'request',
      ...data,
      requestId: requestId
    })
  });

  return await response.json();
}

function resetRequestForm() {
  const requestForm = document.getElementById('pdfRequestForm');
  const successMessage = document.getElementById('successMessage');
  
  if (requestForm && successMessage) {
    requestForm.reset();
    requestForm.style.display = 'block';
    successMessage.style.display = 'none';
  }
}

// === LOOKUP PAGE ===
function initLookupPage() {
  const lookupBtn = document.querySelector('.lookup-btn');
  
  if (lookupBtn) {
    lookupBtn.addEventListener('click', lookupUser);
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        lookupUser();
      }
    });
  }
}

async function lookupUser() {
  const searchInput = document.getElementById('searchInput');
  const searchType = document.querySelector('input[name="searchType"]:checked');
  
  if (!searchInput || !searchInput.value.trim()) {
    alert('Please enter a phone number or order ID');
    return;
  }

  const searchValue = searchInput.value.trim();
  const type = searchType ? searchType.value : 'phone';

  const loadingSpinner = document.getElementById('loadingSpinner');
  const errorMessage = document.getElementById('errorMessage');
  const resultsCard = document.getElementById('resultsCard');

  if (errorMessage) errorMessage.style.display = 'none';
  if (resultsCard) resultsCard.style.display = 'none';
  if (loadingSpinner) loadingSpinner.style.display = 'block';

  try {
    // Fetch from Google Sheets
    const fetchUrl = `${APPS_SCRIPT_URL}?search=${encodeURIComponent(searchValue)}&type=${type}`;
    const response = await fetch(fetchUrl);
    const data = await response.json();

    if (data.error || !data['Name']) {
      throw new Error('Not found');
    }

    // Display results
    if (resultsCard) {
      document.getElementById('userName').textContent = data['Name'] || '-';
      document.getElementById('userPhone').textContent = data['Phone'] || '-';
      document.getElementById('userPlan').textContent = data['Plan'] || '-';
      document.getElementById('startDate').textContent = formatDate(data['StartDate']);
      document.getElementById('endDate').textContent = formatDate(data['EndDate']);
      document.getElementById('orderId').textContent = data['OrderID'] || '-';

      const statusBadge = document.getElementById('statusBadge');
      const isActive = data['Status'] === 'Active' || new Date(data['EndDate']) > new Date();
      
      statusBadge.textContent = isActive ? 'Active' : 'Expired';
      statusBadge.className = `status-badge ${isActive ? 'active' : 'expired'}`;

      resultsCard.style.display = 'block';
    }

  } catch (error) {
    console.error('Error:', error);
    if (errorMessage) {
      errorMessage.style.display = 'block';
    }
  } finally {
    if (loadingSpinner) {
      loadingSpinner.style.display = 'none';
    }
  }
}

// === BANK DETAILS PAGE ===
function initBankDetails() {
  const copyBtn = document.getElementById('copyAccountBtn');
  
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const accountNumber = '002200160093696';
      navigator.clipboard.writeText(accountNumber).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied!';
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      });
    });
  }
}

// === UTILITY FUNCTIONS ===
function generateOrderId() {
  const date = new Date();
  const dateStr = date.toISOString().slice(0,10).replace(/-/g,'');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${dateStr}-${random}`;
}

function generateRequestId() {
  const date = new Date();
  const dateStr = date.toISOString().slice(0,10).replace(/-/g,'');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `REQ-${dateStr}-${random}`;
}

function calculateDates(plan) {
  const today = new Date();
  const startDate = today.toLocaleDateString('en-GB');
  
  let endDate = new Date(today);
  if (plan === 'Monthly') {
    endDate.setMonth(endDate.getMonth() + 1);
  } else if (plan === 'Yearly') {
    endDate.setFullYear(endDate.getFullYear() + 1);
  } else if (plan === 'Lifetime') {
    endDate.setFullYear(endDate.getFullYear() + 50);
  }
  
  return {
    start: startDate,
    end: endDate.toLocaleDateString('en-GB')
  };
}

function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}