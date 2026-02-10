# CyberStrike Web CTF Challenge

A modern, interactive Capture The Flag (CTF) web security challenge platform designed to teach real-world cybersecurity skills through hands-on vulnerability exploitation.

## 🎯 Project Overview

CyberStrike is a web-based CTF challenge that simulates a real-world vulnerable web application. Participants must identify and exploit various security vulnerabilities to capture **10 hidden flags** across multiple challenge categories. Perfect for learning web security, OWASP Top 10, and ethical hacking techniques.

## 📋 Challenge Goals

- **Identify Vulnerabilities**: Discover common web security flaws across 5+ vulnerability categories
- **Exploit Vulnerabilities**: Use multiple techniques to gain unauthorized access and extract sensitive data
- **Capture All 10 Flags**: Extract hidden flags distributed across HTML, JavaScript, cookies, URLs, and more
- **Learn Ethical Hacking**: Understand OWASP Top 10 vulnerabilities and defensive security practices

## 📁 Files and Structure

```
cyberstrike-web-ctf/
├── index.html              - Landing page (normal site, no spoilers)
├── login.html              - Login form (weak credentials: admin/admin)
├── dashboard.html          - Challenge dashboard (cookie-based role detection)
├── profile.html            - User profile viewer (IDOR vulnerability)
├── admin.html              - Hidden admin panel
├── page.html               - URL parameter challenge
├── secret-area.html        - Restricted area (robots.txt hint)
├── index.html.bak          - Backup file (sensitive data leak)
├── robots.txt              - Crawler directives (path enumeration hints)
├── css/
│   └── style.css          - Modern interactive stylesheet
├── js/
│   └── app.clean.js       - Main interactive JavaScript (handles challenges)
├── README.md              - This file
├── WRITEUP.md             - Detailed solutions for all challenges
└── SETUP.md               - Local setup & preview instructions
```

## 🚀 The 10 Flags

| # | Flag | Location | Technique |
|---|------|----------|-----------|
| 1 | `cyberstrike{html_c0mm3nt!leak}` | HTML comment in index.html | View page source |
| 2 | `cyberstrike{b4ckup_f1le!leak}` | index.html.bak | Access backup file |
| 3 | `cyberstrike{r0bots_expos3!paths}` | secret-area.html | Follow robots.txt hints |
| 4 | `cyberstrike{h1dden_path!found}` | admin.html | Direct path access |
| 5 | `cyberstrike{cl13nt_js!leaks}` | Browser console | Check F12 console logs |
| 6 | `cyberstrike{resp_head3r!hidden}` | Browser console | Inspect JavaScript vars |
| 7 | `cyberstrike{cook13_role!swap}` | dashboard.html | Set role=admin cookie |
| 8 | `cyberstrike{1dor_br0k3n!access}` | profile.html?id=0 | IDOR via URL parameter |
| 9 | `cyberstrike{url_param!toggled7}` | page.html?show=true | URL parameter exploitation |
| 10 | (Enumeration hint) | robots.txt | Path discovery technique |

## 🔑 Key Vulnerabilities to Explore

1. **Information Disclosure** (Flags #1, #2, #5, #6)
   - HTML comments in source code
   - Backup files left on server
   - Console logs and sensitive variables

2. **Path Enumeration** (Flags #3, #4)
   - robots.txt path hints
   - Hidden directories and predictable paths
   - Direct path guessing

3. **Weak Authentication** (Flag #7)
   - Default credentials (admin/admin)
   - Cookie-based role without server validation

4. **IDOR (Insecure Direct Object Reference)** (Flag #8)
   - Accessing other users via URL parameters
   - No authorization checks on object access

5. **URL Parameter Vulnerabilities** (Flag #9)
   - Query string manipulation
   - Revealing hidden functionality

## ⚡ Quick Start

**Option 1: Using Python HTTP Server (Recommended)**
```bash
cd cyberstrike-web-ctf
python3 -m http.server 8000
# Then open: http://localhost:8000
```

**Option 2: Using Node.js**
```bash
cd cyberstrike-web-ctf
npx http-server -p 8000
# Then open: http://localhost:8000
```

See `SETUP.md` for detailed instructions and troubleshooting.

## 🎮 How to Play

1. **Start at the homepage** - Read the welcome message and instructions
2. **Explore systematically**:
   - Visit each page (login, dashboard, profile, admin, etc.)
   - Check the page source code (right-click → View Page Source)
   - Look for HTML comments and hidden elements
3. **Use Browser Developer Tools** (F12):
   - **Console Tab**: Check for logged hints and captured flags
   - **Sources Tab**: Inspect JavaScript (`js/app.clean.js`)
   - **Network Tab**: Monitor HTTP requests
   - **Storage Tab**: Inspect cookies and local storage
4. **Exploit vulnerabilities**:
   - Try weak credentials
   - Modify URL parameters
   - Change cookie values
   - Access unauthorized pages
5. **Capture all 10 flags**
6. **Read `WRITEUP.md`** for detailed solutions

## 💡 Hunting Tips

- **View Source**: Right-click → View Page Source (or press Ctrl+U)
- **Open Console**: Press F12, click "Console" tab
- **Check Cookies**: F12 → Storage/Application → Cookies
- **Try admin/admin**: Weak default credentials often work
- **Modify URLs**: Change `?id=1` to `?id=0`, `?show=false` to `?show=true`
- **Set Cookies**: Type in console: `document.cookie = 'role=admin'`
- **Check Backups**: Look for `.bak`, `.old`, `.tmp` files
- **Read robots.txt**: Visit `/robots.txt` for path hints
- **Try Sequential IDs**: If you find user 5, try users 0, 1, 4, 6, etc.
- **Check Network Requests**: See what data is actually being sent/received

## 🎓 Learning Objectives

This CTF teaches practical skills in:
- ✅ **OWASP Top 10** Web vulnerabilities
- ✅ **Information Disclosure** techniques
- ✅ **Authentication & Authorization** bypasses
- ✅ **Insecure Direct Object Reference (IDOR)**
- ✅ **Client-side security** limitations
- ✅ **Cookie manipulation** attacks
- ✅ **URL parameter** exploitation
- ✅ **Web path enumeration** techniques
- ✅ **Browser developer tools** for security testing
- ✅ **Ethical hacking** methodology

## ⚖️ Security & Ethical Statement

**This project is designed for EDUCATIONAL PURPOSES ONLY.**

- ✓ All vulnerabilities are intentional for learning
- ✓ Use techniques ONLY on authorized systems
- ✓ Never attack systems you don't own or have written permission for
- ✓ The goal is to develop **defensive** security skills
- ✓ Always get written authorization before any penetration testing
- ✓ Respect privacy and legal boundaries

## 📚 Related Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Web Security Academy](https://portswigger.net/web-security)
- [HackTheBox](https://www.hackthebox.com/)
- [TryHackMe](https://tryhackme.com/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

## 📖 Documentation

- **SETUP.md** - Complete local setup instructions and troubleshooting
- **WRITEUP.md** - Step-by-step solutions and detailed explanations
- **README.md** - This file (overview and getting started)

## 🤝 Contributing

Found a bug? Want to add more challenges? Improvements welcome! This is an educational resource for the community.

## 📄 License

**Educational Use Only** - Do not distribute, modify, or use maliciously without authorization.

---

**Ready to hunt for flags?** 🎯 Start by opening `index.html` in a local HTTP server and begin your cybersecurity journey!

**Remember**: The best hackers understand both attack and defense. 🚩
