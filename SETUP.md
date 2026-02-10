# CyberStrike CTF - Local Setup & Preview Guide

## Quick Start

This is a static web application (HTML, CSS, JavaScript) with **no backend server required**. You can preview it locally using a simple HTTP server.

## Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- `python` or `python3` (most systems have this pre-installed)
- Terminal/Command Prompt access

## Method 1: Python HTTP Server (Recommended)

### For Python 3.x (Most Common):
```bash
cd /path/to/cyberstrike-web-ctf
python3 -m http.server 8000
```

### For Python 2.7:
```bash
cd /path/to/cyberstrike-web-ctf
python -m SimpleHTTPServer 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

## Method 2: Node.js HTTP Server

If you have Node.js installed:

```bash
npm install -g http-server
cd /path/to/cyberstrike-web-ctf
http-server -p 8000
```

Then open: `http://localhost:8000`

## Method 3: Direct File Opening (Limited)

You can also open `index.html` directly in your browser:
```bash
open index.html  # macOS
start index.html  # Windows
xdg-open index.html  # Linux
```

**Note:** Some features may not work properly without a local server due to browser security restrictions (CORS, etc.). The HTTP server method is strongly recommended.

## Navigation

Once running locally, you'll see the homepage with instructions:

1. **Home** (`index.html`) - Start here to learn about the CTF
2. **Login** (`login.html`) - Login with credentials (see hints on the page)
3. **Dashboard** (`dashboard.html`) - Access challenge information
4. **Profile** (`profile.html`) - User profile viewer (test with different URL params)
5. **Admin Panel** (`admin.html`) - Hidden admin area (find the path!)
6. **Secret Area** (`secret-area.html`) - Look for hints in robots.txt

## Challenge Exploration Tips

### Use Browser Developer Tools (F12)
- **Console Tab**: Look for logged hints and flags
- **Source Tab**: Inspect JavaScript code (`js/app.clean.js`)
- **Application Tab**: Check cookies, local storage
- **Network Tab**: Monitor requests and responses

### Key Areas to Explore
1. **robots.txt** - Check what paths are disallowed
2. **HTML Comments** - Page source may contain hints
3. **JavaScript Console** - Flags are logged here
4. **URL Parameters** - Try modifying query strings
5. **Cookies** - Inspect and modify browser cookies
6. **Backup Files** - Look for `.bak` extensions

## Stopping the Server

Press `Ctrl+C` in the terminal to stop the HTTP server.

## Troubleshooting

**Port 8000 Already in Use?**
```bash
python3 -m http.server 9000  # Use a different port
```
Then visit: `http://localhost:9000`

**Cannot Connect?**
- Ensure the server is running
- Check that you're using the correct port
- Try `http://127.0.0.1:8000` if `localhost` doesn't work
- Check firewall settings

**JavaScript Not Working?**
- Ensure you're using an HTTP server (not opening the file directly)
- Check browser console (F12) for error messages
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete on macOS)

## File Structure

```
cyberstrike-web-ctf/
├── index.html           # Landing page
├── login.html           # Login form
├── dashboard.html       # Challenge dashboard
├── profile.html         # User profile (IDOR challenge)
├── admin.html           # Admin panel
├── page.html            # URL parameter challenge
├── secret-area.html     # Hidden area challenge
├── index.html.bak       # Backup file (hint!)
├── robots.txt           # Crawler directives (hint!)
├── css/
│   └── style.css        # Modern interactive stylesheet
├── js/
│   └── app.clean.js     # Interactive JavaScript (handles challenges)
├── README.md            # Challenge documentation
├── WRITEUP.md           # Solution guide
└── SETUP.md             # This file
```

## What Each Challenge Tests

1. **HTML Comments** - Information disclosure in source code
2. **Backup Files** - Finding unintended exposed files
3. **Robots.txt Enumeration** - Web scraping and path discovery
4. **Path Traversal** - Finding hidden admin paths
5. **Authentication Weaknesses** - Weak credentials (admin/admin)
6. **IDOR (Insecure Direct Object Reference)** - Accessing other users' data via URL params
7. **Cookie Manipulation** - Modifying cookies to bypass restrictions
8. **URL Parameters** - Exposing hidden functionality via query strings
9. **Client-Side Leakage** - Sensitive data in JavaScript source code
10. **Response Headers** - Information leakage in HTTP headers (simulated in JS)

## Questions or Issues?

Refer to `WRITEUP.md` for detailed solutions and explanations of each challenge.

---

**Happy Hacking! Remember: The goal is to learn ethical cybersecurity practices.**
