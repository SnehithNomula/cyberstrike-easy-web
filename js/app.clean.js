// CyberStrike CTF - Modern Interactive Application JavaScript (clean copy)

// Hidden flags (client-side hints)
const hiddenFlag = "cyberstrike{cl13nt_js!leaks}";
const responseHeader = "cyberstrike{resp_head3r!hidden}";

document.addEventListener('DOMContentLoaded', () => {
  console.log('%c🎯 CyberStrike CTF Loaded', 'color: #00d4ff; font-size:16px; font-weight:bold;');
  console.log('%c💡 Tip: Check this console for hints!', 'color: #ffa500;');
  console.log('%c[FLAG #5] ' + hiddenFlag, 'color: #00ff41; font-family: monospace;');
  console.log('%c[HEADER] ' + responseHeader, 'color: #00ff41; font-family: monospace;');

  addLinkAnimations();

  // Login handler (weak credentials)
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      if (username === 'admin' && password === 'admin') {
        localStorage.setItem('authenticated', 'true');
        localStorage.setItem('username', username);
        showNotification('✅ Login successful! Welcome ' + username, 'success');
        setTimeout(() => (window.location.href = 'dashboard.html'), 900);
      } else {
        showNotification('❌ Invalid credentials!', 'error');
      }
    });
  }

  // Role detection (cookie) on dashboard
  const roleAlert = document.getElementById('roleAlert');
  if (roleAlert) {
    const cookies = document.cookie.split(';').map(c => c.trim());
    const roleCookie = cookies.find(c => c.startsWith('role='));
    const role = roleCookie ? roleCookie.split('=')[1] : 'user';
    if (role === 'admin') {
      roleAlert.style.display = 'block';
      roleAlert.innerHTML = `<div style="background: rgba(0,255,65,0.12); border:2px solid #00ff41; padding:1rem; border-radius:8px;"><h3 style="color:#00ff41">🎉 Admin Access Detected!</h3><p style="font-family: monospace; color:#00ff41; font-weight:bold;">cyberstrike{cook13_role!swap}</p></div>`;
    }
  }

  // Profile page (IDOR demo)
  const profileContent = document.getElementById('profileContent');
  if (profileContent) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || '1';
    let profile;
    if (id === '0') {
      profile = { username: '🔐 Admin User', email: 'admin@cyberstrike.com', score: 9999, rank: 'SuperAdmin', flag: 'cyberstrike{1dor_br0k3n!access}' };
    } else {
      profile = { username: `Player ${id}`, email: `player${id}@example.com`, score: 1500, rank: 'Gold' };
    }
    let html = `<div class="profile-card"><h3>${profile.username}</h3><p><strong>Email:</strong> ${profile.email}</p><p><strong>Score:</strong> ${profile.score} points</p><p><strong>Rank:</strong> ${profile.rank}</p>`;
    if (profile.flag) html += `<p style="font-family:monospace; color:#00ff41; margin-top:1rem; font-weight:bold;">${profile.flag}</p>`;
    html += `<button class="btn" style="margin-top:1rem;" onclick="alert('Try other ?id= values')">View Other Profiles</button></div>`;
    profileContent.innerHTML = html;
  }

  // URL parameter flag reveal
  const paramContent = document.getElementById('paramContent');
  if (paramContent) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('show') === 'true') {
      paramContent.innerHTML = `<div class="challenge-content" style="border:2px solid #00d4ff; background: rgba(0,255,65,0.06);"><h3 style="color:#00ff41">✓ Flag Unlocked</h3><p style="font-family:monospace;color:#00ff41;font-weight:bold;'>cyberstrike{url_param!toggled7}</p></div>`;
    } else {
      paramContent.innerHTML = `<div class="challenge-content"><p>💡 Try adding <code>?show=true</code> to the URL</p></div>`;
    }
  }

  // Flag submission
  const flagForm = document.getElementById('flagForm');
  if (flagForm) {
    flagForm.addEventListener('submit', e => {
      e.preventDefault();
      const flag = document.getElementById('flagInput').value.trim();
      if (flag.toLowerCase().includes('cyberstrike')) {
        showNotification('🎉 Correct! You captured the flag!', 'success');
        document.getElementById('flagInput').value = '';
      } else {
        showNotification('❌ Incorrect flag. Try again!', 'error');
      }
    });
  }

  // button ripple
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// Notification helper
function showNotification(msg, type = 'info') {
  const n = document.createElement('div');
  n.className = 'ctf-notification ' + type;
  n.textContent = msg;
  Object.assign(n.style, { position: 'fixed', top: '20px', right: '20px', padding: '0.8rem 1rem', borderRadius: '8px', zIndex: 10000, fontWeight: '700' });
  if (type === 'success') n.style.border = '2px solid #00ff41', n.style.background = 'rgba(0,255,65,0.08)', n.style.color = '#00ff41';
  else if (type === 'error') n.style.border = '2px solid #ff006e', n.style.background = 'rgba(255,0,110,0.06)', n.style.color = '#ff006e';
  else n.style.border = '2px solid #00d4ff', n.style.background = 'rgba(0,212,255,0.06)', n.style.color = '#00d4ff';
  document.body.appendChild(n);
  setTimeout(() => { n.style.opacity = '0'; setTimeout(() => n.remove(), 300); }, 3000);
}

// small utility
function addLinkAnimations() { document.querySelectorAll('a').forEach(a => a.addEventListener('mouseenter', () => a.style.transition = 'all 0.2s ease')); }

// append minimal styles for ripple/notifications
const _s = document.createElement('style');
_s.textContent = `
  .ripple{ position:absolute; border-radius:50%; background: rgba(255,255,255,0.4); transform:scale(0); animation:ripple 0.6s linear; pointer-events:none; }
  @keyframes ripple{ to{ transform:scale(4); opacity:0; } }
  .ctf-notification{ transition: opacity 0.3s ease; }
`;
document.head.appendChild(_s);
