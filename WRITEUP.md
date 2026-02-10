# CyberStrike CTF - Official Writeup & Solutions

## ⚠️ Spoiler Alert

This document contains complete solutions for all 10 flags. **If you haven't completed the CTF yet, I recommend trying it first before reading this!**

---

## 🚩 All 10 Flags - Quick Reference

| # | Flag | Location | Method |
|---|------|----------|--------|
| 1 | `cyberstrike{html_c0mm3nt!leak}` | index.html | View page source |
| 2 | `cyberstrike{b4ckup_f1le!leak}` | index.html.bak | Access backup file |
| 3 | `cyberstrike{r0bots_expos3!paths}` | secret-area.html | Follow robots.txt hint |
| 4 | `cyberstrike{h1dden_path!found}` | admin.html | Direct navigation |
| 5 | `cyberstrike{cl13nt_js!leaks}` | Browser console | Check F12 → Console |
| 6 | `cyberstrike{resp_head3r!hidden}` | Browser console | Check F12 → Console |
| 7 | `cyberstrike{cook13_role!swap}` | dashboard.html | Set role=admin cookie |
| 8 | `cyberstrike{1dor_br0k3n!access}` | profile.html?id=0 | IDOR via ID param |
| 9 | `cyberstrike{url_param!toggled7}` | page.html?show=true | URL parameter |
| 10 | (Enumeration) | robots.txt | Path discovery |

---

## 🚩 Detailed Solutions

### Flag #1: HTML Comment Information Disclosure

**How to Find**: 
1. Open index.html in browser
2. Right-click → "View Page Source" (or press Ctrl+U)
3. Look at the top of the file

**The Flag**: `cyberstrike{html_c0mm3nt!leak}`

**Why It's a Vulnerability**: Comments in HTML are visible to anyone viewing the source. Developers often forget to remove comments before deployment.

**Prevention**: Remove all sensitive comments before deploying. Use build tools to strip comments automatically.

---

### Flag #2: Backup File Exposure

**How to Find**:
1. Look for files with extensions like `.bak`, `.old`, `.backup`
2. Try accessing: `index.html.bak`
3. Find the HTML comment with the flag

**The Flag**: `cyberstrike{b4ckup_f1le!leak}`

**Why It's a Vulnerability**: Backup files are often created but forgotten on the server. They may contain sensitive information or outdated code.

**Real-World Impact**: 
- Database configuration files
- Source code with hardcoded credentials
- Old API endpoints
- Commented-out security checks

**Prevention**: 
- Never store backups in web-accessible directories
- Use version control instead of file backups
- Configure web server to block `.bak`, `.old` files

---

### Flag #3: Robots.txt Path Enumeration

**How to Find**:
1. Navigate to `/robots.txt`
2. See that `/secret-area.html` is listed as Disallow
3. Visit `/secret-area.html` (robots.txt doesn't enforce access)
4. Flag is displayed on the page

**The Flag**: `cyberstrike{r0bots_expos3!paths}`

**Why It's a Vulnerability**: `robots.txt` is meant for search engines, not security. Listing paths here reveals the application structure to attackers.

**Prevention**: 
- Never use robots.txt for security
- Implement server-side authentication
- Return HTTP 403 (Forbidden) for restricted paths

---

### Flag #4: Direct Admin Panel Access

**How to Find**:
1. Navigate directly to `/admin.html`
2. No login required—it's accessible
3. Flag is displayed on the page

**The Flag**: `cyberstrike{h1dden_path!found}`

**Why It's a Vulnerability**: Admin pages should require authentication. Path obscurity is not security.

**Prevention**: 
- Require authentication for admin pages
- Implement role-based access control
- Return HTTP 403 for unauthorized access

---

### Flag #5: Client-Side JavaScript Leakage

**How to Find**:
1. Open Developer Tools (F12)
2. Click **Console** tab
3. Look for logged messages (you'll see a styled log with the flag)
4. OR: Open Sources → js/app.clean.js → Look for `hiddenFlag` variable

**The Flag**: `cyberstrike{cl13nt_js!leaks}`

**Why It's a Vulnerability**: JavaScript runs on the client. Anyone can view the source code and any data in it.

**What NOT to Put in JavaScript**:
- API keys or tokens
- Database credentials
- Encryption keys
- Sensitive algorithms
- Business logic that needs protection

**Prevention**: Keep sensitive data on the server only. Use backend APIs for sensitive operations.

---

### Flag #6: Simulated Response Header Leak

**How to Find**:
1. Open Developer Tools (F12)
2. Click **Console** tab
3. Look for a message with `[HEADER]` prefix
4. OR: Check Network tab to see actual HTTP headers

**The Flag**: `cyberstrike{resp_head3r!hidden}`

**Why It's a Vulnerability**: HTTP headers can leak information about the server, software versions, and debug modes.

**Real Examples**:
- `Server: Apache/2.4.41` reveals web server version
- `X-Powered-By: PHP/7.4` reveals language/framework
- `X-Debug: true` reveals debug mode is enabled

**Prevention**: 
- Remove or obfuscate server identification headers
- Disable debug mode in production
- Use security headers: `X-Content-Type-Options: nosniff`

---

### Flag #7: Cookie-Based Authorization Bypass

**How to Find**:
1. Navigate to `/dashboard.html`
2. Open Developer Tools (F12) → **Console**
3. Type: `document.cookie = 'role=admin'`
4. Press F5 to reload
5. Flag appears!

**The Flag**: `cyberstrike{cook13_role!swap}`

**Why It's a Vulnerability**: Cookies are stored on the client. Users can read and modify them. Authorization MUST be checked on the server.

**Prevention**: 
- Never trust client-side role checks
- Validate all authorization on the server
- Use server-signed tokens (JWT with signature)
- Mark cookies as HttpOnly, Secure, SameSite

---

### Flag #8: IDOR - Insecure Direct Object Reference

**How to Find**:
1. Navigate to `/profile.html`
2. URL shows: `profile.html` (default id=1)
3. Change URL to: `profile.html?id=0`
4. Admin profile loads! Flag is displayed

**The Flag**: `cyberstrike{1dor_br0k3n!access}`

**Why It's a Vulnerability**: User IDs in URLs can be changed to access other users' data. No authorization check is performed.

**Real-World Examples**:
- `/api/user/123` → Change to /user/124 to see someone else
- `/invoice?id=1001` → Try id=1000, 1002, 1003
- `/profile?user_id=5` → Try user_id=1, 2, 3, etc.

**Prevention**:
- Verify user owns the object before showing it
- Check authorization on every data access
- Use server-side session context to verify ownership
- Never expose internal IDs; use UUIDs instead

---

### Flag #9: URL Parameter Exploitation

**How to Find**:
1. Navigate to `/page.html`
2. See generic challenge content
3. Change URL to: `page.html?show=true`
4. Hidden content and flag appear!

**The Flag**: `cyberstrike{url_param!toggled7}`

**Why It's a Vulnerability**: Parameters control functionality without proper authorization. Attackers discover these by:
- Fuzzing common parameter names
- Reading JavaScript code
- Using Burp Suite to intercept requests

**Prevention**:
- Never hide security-critical features in URL params
- Validate all parameters on the server
- Implement proper access controls
- Don't expose internal functionality via parameters

---

### Flag #10: Path Enumeration Technique

**Location**: `robots.txt`

**What to Learn**:
```
User-agent: *
Disallow: /admin        ← Attackers try /admin*
Disallow: /secret-area.html  ← Hints at interesting paths
Disallow: /api/         ← Reveals API existence
```

**Why It's Important**: 
- Reveals application structure
- Archived by search engines and Wayback Machine
- Used by automated scanners
- Helps attackers find interesting endpoints

**Real Enumeration Tools**:
- robots.txt analysis
- Directory brute-forcing (gobuster, dirbuster)
- JavaScript analysis for API endpoints
- Burp Suite's Spider feature

**Prevention**: 
- Don't rely on robots.txt for security
- Implement server-side access controls
- Monitor for unauthorized access
- Use Web Application Firewall (WAF)

---

## 📊 Vulnerability Categories

| Category | Flags | OWASP |
|----------|-------|-------|
| Information Disclosure | 1,2,5,6 | A01:2021 – Broken Access Control |
| Access Control Flaws | 3,4,7,8,9 | A01:2021 – Broken Access Control |
| Enumeration | 10 | A01:2021 – Reconnaissance |

---

## 🔐 Key Security Principles

1. **Never Trust the Client** - Client-side checks can be bypassed
2. **Server-Side Validation** - Always validate on the server
3. **Defense in Depth** - Use multiple security layers
4. **Least Privilege** - Grant minimum necessary access
5. **Secure by Default** - Don't expose features accidentally
6. **Keep Secrets Secure** - Never put credentials in code
7. **Proper Authorization** - Check ownership of objects
8. **Security Headers** - Implement HTTP security headers
9. **Input Validation** - Validate ALL user inputs
10. **Logging & Monitoring** - Track suspicious activity

---

## 🎓 Next Learning Steps

1. **Web Security Academy** - https://portswigger.net/web-security
2. **OWASP Top 10** - https://owasp.org/www-project-top-ten/
3. **HackTheBox** - https://www.hackthebox.com/
4. **TryHackMe** - https://tryhackme.com/
5. **Burp Suite** - Learn professional penetration testing
6. **DVWA** - Damn Vulnerable Web Application
7. **WebGoat** - OWASP's intentionally vulnerable application

---

**Congratulations on completing CyberStrike CTF! You've learned real web security vulnerabilities. Use this knowledge responsibly! 🎯🚩**
