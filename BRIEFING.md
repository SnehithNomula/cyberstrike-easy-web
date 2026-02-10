# 🎯 CyberStrike CTF - Mission Briefing

## 📋 Classified Security Assessment Report

**CLASSIFICATION**: CONFIDENTIAL  
**DATE**: February 10, 2026  
**OPERATION**: Project CyberStrike  
**STATUS**: Active Investigation

---

## 🕵️ The Mission

You are a junior penetration tester assigned to assess a critical web application for a major organization. This application, codenamed **CyberStrike**, handles user authentication, access control, and profile management. Your mission is to identify and document all security vulnerabilities before attackers do.

Intelligence reports suggest the development team was under time pressure and may have overlooked critical security controls. Your job is to find them, exploit them responsibly, and demonstrate the real-world impact of poor security practices.

---

## 📡 Intelligence Brief

During your initial reconnaissance, our security team has discovered that the CyberStrike web application contains **at least 10 distinct security vulnerabilities** spanning multiple vulnerability categories. The following attack surface has been identified:

### **🔴 CRITICAL VULNERABILITIES SUSPECTED**

The application is believed to suffer from a sophisticated combination of vulnerabilities that, when chained together, could allow an attacker to:

1. **Gain unauthorized access** to administrative functions
2. **Extract sensitive information** from user profiles and source code
3. **Bypass authentication mechanisms** using weak credential defaults
4. **Escalate privileges** by manipulating client-side security controls
5. **Access data belonging to other users** through direct object references
6. **Reveal hidden functionality** via parameter manipulation

---

## 📊 Vulnerability Categories Identified

### **VULNERABILITY #1: Information Disclosure via HTML Comments**
**Severity**: 🟡 MEDIUM  
**Description**: Developers often leave sensitive information in HTML comments. These are visible in the page source code and can be discovered by any user with basic web knowledge. The CyberStrike application is suspected to contain flags and hints embedded in HTML comments throughout multiple pages.

**Real-World Impact**: Credentials, API keys, database information, and debugging information have been discovered in HTML comments on production websites. Your task: Find the hidden messages left by careless developers.

---

### **VULNERABILITY #2: Exposure of Backup Files**
**Severity**: 🔴 CRITICAL  
**Description**: Development teams create backup files (`.bak`, `.old`, `.tmp`) for safety, but often leave them accessible in web directories. These files are rarely protected and can contain outdated but sensitive information—sometimes with credentials, configuration data, or old code.

**Real-World Impact**: This was the vector for major breaches including government websites and financial institutions. When `.bak` files are left accessible, attackers can retrieve entire database credentials, API keys, and source code.

**Your Challenge**: Discover backup files and extract their secrets.

---

### **VULNERABILITY #3: Path Enumeration via robots.txt**
**Severity**: 🟡 MEDIUM  
**Description**: The `robots.txt` file is meant to guide search engines on which pages NOT to crawl. However, attackers abuse this to discover restricted/hidden paths. The disallowed paths often indicate important sections like `/admin`, `/api`, `/config`. CyberStrike's robots.txt is suspected to contain hints about hidden directories.

**Real-World Impact**: Attackers and security researchers use robots.txt analysis as their first reconnaissance step. Paths listed here are essentially treasure maps for hackers. Many breaches have started with simple robots.txt enumeration.

**Your Challenge**: Read the robots.txt file and find the paths it's trying to hide.

---

### **VULNERABILITY #4: Missing Access Control**
**Severity**: 🔴 CRITICAL  
**Description**: Admin panels and sensitive pages should require authentication. CyberStrike is suspected to have an admin panel that is directly accessible without any login, password, or authorization check. Path obscurity alone does not provide security.

**Real-World Impact**: Hundreds of breaches occur annually due to accessible admin panels. Attackers routinely scan for `/admin`, `/admin.php`, `/administrator`, and similar paths. If found and unprotected, it's full compromise.

**Your Challenge**: Find the admin panel and access it without proper authorization.

---

### **VULNERABILITY #5: Client-Side Code Leakage**
**Severity**: 🟡 MEDIUM  
**Description**: JavaScript runs in the user's browser, meaning all source code is visible. Developers sometimes hardcode sensitive values, API endpoints, or credentials in JavaScript. CyberStrike is suspected to contain hidden flags and sensitive variables in its JavaScript files.

**Real-World Impact**: Security tokens, API keys, database URLs, and confidential information have been leaked through JavaScript source code. Users can view this by simply pressing F12 and opening the Sources or Console tab.

**Your Challenge**: Inspect the JavaScript source code and find hardcoded secrets.

---

### **VULNERABILITY #6: Weak Default Credentials**
**Severity**: 🔴 CRITICAL  
**Description**: Many applications are deployed with weak default credentials like `admin/admin`, `admin/password`, or `admin/admin123`. Users often forget to change these, or developers intentionally leave them for testing. CyberStrike is suspected to accept weak credentials.

**Real-World Impact**: Default credentials are among the most common attack vectors. Shodan and other scanners actively search for applications with default creds. This was a vector in countless IoT, router, and camera breaches.

**Your Challenge**: Guess the weak credentials and authenticate as admin.

---

### **VULNERABILITY #7: Insecure Cookie-Based Authorization**
**Severity**: 🔴 CRITICAL  
**Description**: Authorization should always be validated on the server-side using secure session tokens. CyberStrike is suspected to use client-side cookies for role-based authorization. Users can simply modify their cookies to elevate privileges—a fundamental security flaw.

**Real-World Impact**: This is one of the most exploited vulnerabilities. If an application trusts client-side cookies for authorization (especially without server validation), any user can become admin by setting `role=admin` in their cookies.

**Your Challenge**: Manipulate your browser cookie to gain admin access and bypass the authorization system.

---

### **VULNERABILITY #8: Insecure Direct Object Reference (IDOR)**
**Severity**: 🔴 CRITICAL  
**Description**: IDOR occurs when an application uses user-supplied input (like user IDs) to access objects without proper authorization checks. If you can access `/profile?id=1`, you likely can access `/profile?id=2`, `/profile?id=3`, etc.—potentially accessing other users' private data.

**Real-World Impact**: IDOR is one of the OWASP Top 10 vulnerabilities. Major breaches including Instacart, Capital One, and numerous dating apps suffered from IDOR. Millions of user records have been exposed through IDOR vulnerabilities.

**Your Challenge**: Access other users' profile data by manipulating the user ID parameter and potentially reach an admin profile with the ultimate flag.

---

### **VULNERABILITY #9: URL Parameter Exploitation**
**Severity**: 🟡 MEDIUM  
**Description**: Developers sometimes implement hidden functionality and control it via URL parameters like `?show=true`, `?debug=1`, or `?admin=yes`. These parameters are often forgotten in production and can reveal features that should be hidden.

**Real-World Impact**: URL parameter fuzzing is a common penetration testing technique. Attackers try hundreds of parameter combinations to reveal hidden functionality, bypass restrictions, and access premium features without payment.

**Your Challenge**: Discover the hidden URL parameter and reveal the hidden content/flag.

---

### **VULNERABILITY #10: Sensitive Data Exposure in Multiple Vectors**
**Severity**: 🔴 CRITICAL  
**Description**: Even with the above vulnerabilities controlled, data can leak through HTTP response headers, error messages, console logs, and metadata. CyberStrike is suspected to leak sensitive information through simulated HTTP headers in JavaScript, representing the practice of information leakage through headers.

**Real-World Impact**: HTTP response headers like `Server: Apache 2.4.41`, `X-Powered-By: PHP 7.4`, and custom debug headers leak valuable reconnaissance information. This helps attackers understand the technology stack and identify known vulnerabilities.

**Your Challenge**: Find the sensitive header information hidden in the JavaScript code.

---

## 🎯 Your Objectives

### **PRIMARY OBJECTIVE**: Capture All 10 Flags
Your mission is to:
1. Identify and exploit each of the 10 vulnerabilities
2. Extract the flag associated with each vulnerability
3. Document your methodology
4. Understand the root cause and impact of each vulnerability
5. Propose defensive countermeasures

### **SECONDARY OBJECTIVE**: Learn & Report
- Understand why each vulnerability is critical
- Identify how attackers exploit these weaknesses
- Document real-world examples of similar breaches
- Suggest remediation and prevention strategies

---

## 🔍 Investigation Timeline

**Phase 1 - Reconnaissance** (Start here)
- Navigate to the homepage
- Read the introduction and tips
- Understand the application structure

**Phase 2 - Passive Information Gathering**
- Check robots.txt for path hints
- View page source code for comments and metadata
- Inspect network requests

**Phase 3 - Active Exploitation**
- Attempt authentication bypass
- Manipulate cookies and parameters
- Access unauthorized resources
- Extract hidden data

**Phase 4 - Deep Analysis**
- Inspect JavaScript source code
- Check for hardcoded secrets
- Test authorization mechanisms
- Document findings

**Phase 5 - Reporting**
- Verify all 10 flags captured
- Read WRITEUP.md for detailed explanations
- Understand prevention strategies

---

## 🛠️ Tools & Techniques You'll Need

- **Browser Developer Tools** (F12) - For inspecting HTML, CSS, JavaScript, Network tab
- **Browser Console** - For executing JavaScript commands and setting cookies
- **View Source** (Ctrl+U) - For inspecting HTML and finding comments
- **Burp Suite** (optional) - For advanced network analysis
- **Basic Curl/Wget** (optional) - For testing requests
- **Regular Expressions** - For pattern matching in source code

---

## ⚠️ Rules of Engagement

✅ **AUTHORIZED ACTIVITIES**:
- Exploit vulnerabilities on this application
- Modify your browser cookies and parameters
- Access any pages or resources
- Extract and submit flags
- Read and analyze source code

❌ **PROHIBITED ACTIVITIES**:
- Use these techniques on real systems without authorization
- Share vulnerabilities responsibly (coordinate with vendor)
- Respect privacy laws and regulations
- Always get written permission before testing real systems

---

## 🏆 Success Criteria

**MISSION COMPLETE** when you have:
- ✅ Found and documented all 10 flags
- ✅ Understood each vulnerability type
- ✅ Identified real-world impact of each flaw
- ✅ Learned prevention and remediation strategies
- ✅ Proven you can think like an attacker and defender

---

## 📚 Intelligence Files Available

Your mission package includes:
- **README.md** - Project overview and flag reference
- **SETUP.md** - How to deploy the application locally
- **WRITEUP.md** - Detailed solutions and explanations
- **This BRIEFING.md** - Your mission briefing (you are here)

---

## 🚀 Mission Start

The target application is live and waiting for investigation. Your reconnaissance tools are ready. The vulnerabilities are active. The flags are hidden.

**Your mission begins now.**

> *"The difference between a good developer and a great one isn't knowing these vulnerabilities—it's knowing how to prevent them."*

---

**CLASSIFIED - For Authorized Security Professionals Only**  
**CyberStrike Security Assessment - Confidential**

---

## 📝 Quick Reference: The 10 Vulnerabilities at a Glance

| # | Vulnerability | Type | Severity | Location |
|---|---|---|---|---|
| 1 | HTML Comments | Information Disclosure | MEDIUM | Page source code |
| 2 | Backup Files | File Exposure | CRITICAL | .bak files |
| 3 | Path Enumeration | Reconnaissance | MEDIUM | robots.txt |
| 4 | Missing Access Control | Authorization Flaw | CRITICAL | /admin path |
| 5 | Client-Side Leakage | Code Exposure | MEDIUM | JavaScript source |
| 6 | Weak Credentials | Authentication | CRITICAL | Login form |
| 7 | Cookie Manipulation | Authorization Bypass | CRITICAL | Browser cookies |
| 8 | IDOR | Access Control | CRITICAL | URL parameters |
| 9 | Parameter Fuzzing | Logic Flaw | MEDIUM | URL parameters |
| 10 | Header Leakage | Information Disclosure | CRITICAL | JavaScript vars |

---

**Remember: In cybersecurity, the best defense is understanding the offense. Good luck, Agent! 🎯**
