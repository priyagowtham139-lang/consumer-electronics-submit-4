// ===== PRELOADER =====
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active', 'visible');
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.animate-on-scroll, .animate-left, .animate-right, .animate-scale, .reveal')
    .forEach(el => observer.observe(el));
});

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('header');
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }

  // Back to top button
  if (window.scrollY > 500) {
    backToTop?.classList.add('show');
  } else {
    backToTop?.classList.remove('show');
  }
});

// Back to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== MOBILE HAMBURGER =====
function toggleMenu() {
  const sidebar = document.querySelector('.dash-sidebar');
  const hamburger = document.querySelector('.hamburger');
  if (sidebar) {
    sidebar.classList.toggle('open');
    hamburger?.classList.toggle('active');
  } else {
    const nav = document.querySelector('.nav-links');
    nav?.classList.toggle('open');
    hamburger?.classList.toggle('active');
  }
}

// Close nav/sidebar on link click (mobile)
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links')?.classList.remove('open');
      document.querySelector('.hamburger')?.classList.remove('active');
    });
  });
  const sidebarLinks = document.querySelectorAll('.dash-nav a');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.dash-sidebar')?.classList.remove('open');
      document.querySelector('.hamburger')?.classList.remove('active');
    });
  });
});

// ===== EXPANDABLE FOOTER (Mobile) =====
document.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth <= 768) {
    document.querySelectorAll('.footer-col h3').forEach(heading => {
      heading.addEventListener('click', () => {
        heading.parentElement.classList.toggle('active');
      });
    });
  }
});

// ===== AUTH: ROLE SELECTOR =====
function selectRole(role, element) {
  document.querySelectorAll('.role-option').forEach(el => el.classList.remove('active'));
  element.classList.add('active');
  const roleInput = document.getElementById('roleInput');
  if (roleInput) roleInput.value = role;
}

// ===== LOGIN HANDLER =====
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('email')?.value;
  const password = document.getElementById('password')?.value;
  const role = document.getElementById('roleInput')?.value || 'user';
  const remember = document.getElementById('remember')?.checked;

  if (!email || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }

  if (!email.endsWith('@gmail.com')) {
    alert('Only Gmail addresses are allowed');
    return;
  }

  const btn = event.target.querySelector('.auth-btn');
  btn.innerHTML = '<span class="spinner"></span> Signing in...';
  btn.disabled = true;

  setTimeout(() => {
    if (remember) {
      localStorage.setItem('rememberedEmail', email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userRole', role);

    if (role === 'admin') {
      window.location.href = 'dashboard-admin.html';
    } else {
      window.location.href = 'dashboard-user.html';
    }
  }, 1200);
}

// ===== PASSWORD EYE TOGGLE =====
function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash eye-toggle';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye eye-toggle';
  }
}

// ===== SIGNUP VALIDATION =====
function validateName(e) {
  if (e.charCode >= 48 && e.charCode <= 57) {
    alert('Only use alphabets to enter a full name');
    return false;
  }
  return true;
}
function validateEmail(input) {
  const val = input.value.trim();
  if (val && !val.endsWith('@gmail.com')) {
    alert('Enter only Gmail address');
    input.value = '';
    input.focus();
    return false;
  }
  return true;
}
function checkPasswordStrength(input) {
  const val = input.value;
  const el = document.getElementById('password-strength');
  if (!val) { el.innerHTML = ''; return; }
  let score = 0;
  if (val.length >= 8) score++;
  if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score++;
  if (/\d/.test(val)) score++;
  if (/[^a-zA-Z0-9]/.test(val)) score++;
  if (score < 2) {
    el.innerHTML = '<span style="color:#e53935;"><i class="fas fa-exclamation-circle"></i> Weak — use 8+ chars, upper & lowercase, a number & a symbol</span>';
  } else if (score < 3) {
    el.innerHTML = '<span style="color:var(--secondary);"><i class="fas fa-exclamation-triangle"></i> Medium — add a symbol or number to strengthen</span>';
  } else {
    el.innerHTML = '<span style="color:var(--accent);"><i class="fas fa-check-circle"></i> Strong password</span>';
  }
}
function checkPasswordMatch(input) {
  const pw = document.getElementById('signup-password')?.value;
  const el = document.getElementById('confirm-match');
  if (!input.value) { el.innerHTML = ''; return; }
  if (input.value === pw) {
    el.innerHTML = '<span style="color:var(--accent);"><i class="fas fa-check-circle"></i> Passwords match</span>';
  } else {
    el.innerHTML = '<span style="color:#e53935;"><i class="fas fa-times-circle"></i> Passwords do not match</span>';
  }
}

// ===== SIGNUP HANDLER =====
function handleSignup(event) {
  event.preventDefault();
  const password = document.getElementById('signup-password')?.value;
  const confirm = document.getElementById('signup-confirm')?.value;

  if (password !== confirm) {
    showToast('Passwords do not match', 'error');
    return;
  }

  const terms = document.getElementById('terms')?.checked;

  if (!terms) {
    alert('Read Terms and conditions and accept it');
    return;
  }

  const btn = event.target.querySelector('.auth-btn');
  btn.innerHTML = '<span class="spinner"></span> Creating account...';
  btn.disabled = true;

  setTimeout(() => {
    window.location.href = '404.html';
  }, 1200);
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  toast.style.cssText = `
    position: fixed; top: 30px; right: 30px;
    padding: 16px 24px; border-radius: 12px;
    color: white; font-weight: 600; font-size: 14px;
    z-index: 99999; animation: slideDown 0.4s ease;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    background: ${type === 'error' ? '#e53935' : type === 'success' ? '#43a047' : '#1a73e8'};
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ===== REMEMBERED EMAIL (Login page) =====
document.addEventListener('DOMContentLoaded', () => {
  const remembered = localStorage.getItem('rememberedEmail');
  if (remembered) {
    const emailInput = document.getElementById('email');
    if (emailInput) {
      emailInput.value = remembered;
      document.getElementById('remember') && (document.getElementById('remember').checked = true);
    }
  }
});

// ===== DASHBOARD: SHOW USER NAME =====
document.addEventListener('DOMContentLoaded', () => {
  const userNameEl = document.getElementById('dashUserName');
  const userEmailEl = document.getElementById('dashUserEmail');
  const email = localStorage.getItem('userEmail') || 'guest@example.com';
  const role = localStorage.getItem('userRole') || 'user';

  if (userNameEl) {
    const name = email.split('@')[0];
    userNameEl.textContent = name.charAt(0).toUpperCase() + name.slice(1);
  }
  if (userEmailEl) {
    userEmailEl.textContent = email;
  }

  // Show initials in avatar
  const avatar = document.querySelector('.dash-avatar');
  if (avatar && email) {
    avatar.textContent = email.charAt(0).toUpperCase();
  }

  // Admin-specific content
  if (role === 'admin') {
    document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
  }

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    window.location.href = 'login.html';
  });
});

// ===== COUNTDOWN TIMER =====
function initCountdown(prefix = '') {
  const daysEl = document.getElementById(prefix + 'days');
  const hoursEl = document.getElementById(prefix + 'hours');
  const minsEl = document.getElementById(prefix + 'mins');
  const secsEl = document.getElementById(prefix + 'secs');

  if (!daysEl) return null;

  let countDownDate = new Date();
  countDownDate.setDate(countDownDate.getDate() + 14);

  const container = daysEl.closest('.countdown');
  const items = container ? container.querySelectorAll('.countdown-item') : document.querySelectorAll('.countdown-item');
  const NUM_MAP = { days: daysEl, hours: hoursEl, mins: minsEl, secs: secsEl };
  const prev = { days: '--', hours: '--', mins: '--', secs: '--' };

  function triggerFlip(el) {
    el.classList.remove('flip');
    void el.offsetWidth;
    el.classList.add('flip');
  }

  function updateUrgency(days) {
    items.forEach(item => item.classList.toggle('urgent', days < 3));
  }

  function updateTimer() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    if (distance < 0) {
      countDownDate = new Date();
      countDownDate.setDate(countDownDate.getDate() + 14);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const vals = { days, hours, mins: minutes, secs: seconds };

    Object.keys(vals).forEach((key, i) => {
      const el = NUM_MAP[key];
      const str = String(vals[key]).padStart(2, '0');
      if (str !== prev[key]) {
        el.textContent = str;
        prev[key] = str;
        if (items[i]) triggerFlip(items[i]);
      }
    });

    updateUrgency(days);
  }

  updateTimer();
  return setInterval(updateTimer, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initCountdown('flash-');
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = Math.max(1, Math.floor(target / 60));
  let current = 0;

  const update = () => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      return;
    }
    el.textContent = current;
    requestAnimationFrame(update);
  };
  update();
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
});

// ===== CART SYSTEM =====
function getCart() {
  try { return JSON.parse(localStorage.getItem('techstore_cart')) || []; } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('techstore_cart', JSON.stringify(cart));
  updateCartCount();
}
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart!`, 'success');
}
function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage();
}
function updateQuantity(index, delta) {
  const cart = getCart();
  cart[index].quantity = Math.max(1, cart[index].quantity + delta);
  saveCart(cart);
  renderCartPage();
}
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.auth-buttons a[href="cart.html"]').forEach(link => {
    let badge = link.querySelector('.cart-count');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'cart-count';
      link.appendChild(badge);
    }
    badge.textContent = total;
    badge.style.display = total > 0 ? 'inline-flex' : 'none';
  });
}
function renderCartPage() {
  const container = document.getElementById('cart-container');
  if (!container) return;
  const cart = getCart();
  const emptyEl = document.getElementById('cart-empty');
  const itemsEl = document.getElementById('cart-items');
  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    itemsEl.style.display = 'none';
    return;
  }
  emptyEl.style.display = 'none';
  itemsEl.style.display = 'block';
  const list = itemsEl.querySelector('.cart-list');
  const totalEl = itemsEl.querySelector('.cart-total-amount');
  let total = 0;
  list.innerHTML = cart.map((item, i) => {
    const priceNum = parseInt(item.price.replace(/[^\d]/g, '')) || 0;
    total += priceNum * item.quantity;
    return `<div class="cart-item"><div class="cart-item-info"><h4>${item.name}</h4><span class="cart-item-price">${item.price}</span></div><div class="cart-item-qty"><button class="qty-btn" onclick="updateQuantity(${i},-1)">-</button><span>${item.quantity}</span><button class="qty-btn" onclick="updateQuantity(${i},1)">+</button></div><div class="cart-item-subtotal">₹${(priceNum * item.quantity).toLocaleString()}</div><button class="cart-remove" onclick="removeFromCart(${i})"><i class="fas fa-trash"></i></button></div>`;
  }).join('');
  totalEl.textContent = '₹' + total.toLocaleString();
}

// ===== PRODUCT CARDS ADD TO CART =====
function handleAddToCart(btn) {
  const card = btn.closest('.product-card, .deal-card');
  if (card) {
    const name = card.querySelector('h3')?.textContent?.trim() || 'Product';
    const price = card.querySelector('.price')?.textContent?.trim() || '₹0';
    const img = card.querySelector('.product-img')?.getAttribute('src') || '';
    addToCart({ name, price, img });
  }
  location.href = 'cart.html';
}

// ===== CART COUNT ON LOAD & CART PAGE RENDER =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  if (window.location.pathname.includes('cart.html')) {
    renderCartPage();
  }
});

// ===== NEWSLETTER SUBMIT =====
document.addEventListener('DOMContentLoaded', () => {
  const newsletterForm = document.querySelector('.newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (!input?.value) return;
    if (!input.value.endsWith('@gmail.com')) {
      alert('Only Gmail addresses are allowed');
      return;
    }
    showToast('Subscribed successfully!', 'success');
    input.value = '';
  });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ===== DASHBOARD TAB SWITCHING =====
  document.querySelectorAll('.dash-nav a[data-tab]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.dash-nav a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
      document.querySelectorAll('.dash-tab').forEach(tab => tab.style.display = 'none');
      const target = document.getElementById('tab-' + link.dataset.tab);
      if (target) target.style.display = 'block';
    });
  });

  // ===== DASHBOARD MOBILE NAV TAB SWITCHING =====
  window.switchDashTab = function(tab) {
    document.querySelector('.nav-links')?.classList.remove('open');
    document.querySelector('.dash-sidebar')?.classList.remove('open');
    document.querySelector('.hamburger')?.classList.remove('active');
    const sidebarLink = document.querySelector(`.dash-nav a[data-tab="${tab}"]`);
    if (sidebarLink) {
      document.querySelectorAll('.dash-nav a').forEach(a => a.classList.remove('active'));
      sidebarLink.classList.add('active');
    }
    document.querySelectorAll('.dash-tab').forEach(t => t.style.display = 'none');
    const target = document.getElementById('tab-' + tab);
    if (target) target.style.display = 'block';
  };
});
