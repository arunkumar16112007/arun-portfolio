# Arun Kumar S – Personal Portfolio & AWS CloudFront Static Deployment

> **Internship Project:** Host a Static Portfolio on AWS S3 + Serve via CloudFront (HTTPS)  
> **Author:** Arun Kumar S  
> **Role:** Cloud Computing & AWS Intern, Main Crafts Technology  
> **Academic Degree:** B.E. in Computer Science & Engineering (2025–2029) | Sri Shakthi Institute of Engineering and Technology, Coimbatore  
> **Live Production URL:** [https://d3l98qzq8k11cb.cloudfront.net/](https://d3l98qzq8k11cb.cloudfront.net/)  
> **GitHub Repository:** [https://github.com/arunkumar16112007/arun-portfolio](https://github.com/arunkumar16112007/arun-portfolio)  

---

## 🚀 Project Overview

This repository contains the complete source code, visual assets, documentation, and cloud architecture configuration for the personal developer portfolio of **Arun Kumar S**.

The website features an ultra-clean **Cinematic Monochrome** visual identity, an interactive **3D Rotating Bitmoji Character** in the hero section, authentic project showcases (including **SafePath AI** with 12 genuine interface screenshots and research acceptance certificate, and **SpendWise AI** smart expense tracker), verified academic milestones (**NPTEL Cloud Computing Elite + Silver** from IIT Kharagpur), and full static compliance deployed to **Amazon Web Services (AWS)** using **Amazon S3** and **Amazon CloudFront** over secure **HTTPS**.

---

## 🎨 Visual Identity & Architecture

* **Theme:** Premium Cinematic Monochrome with layered charcoal surfaces, silver rim lighting, and clean typography.
* **Exact Color Palette:**
  * Primary Background: `#090B0E`
  * Secondary Background: `#191B1F`
  * Card Background: `#25272B`
  * Elevated Surface: `#383A3E`
  * Primary Text: `#F2F2F2`
  * Secondary Text: `#A5A5A5`
  * Muted Text: `#777777`
  * Borders: `#45474B`
  * Highlight: `#D8D8D8`
  * Hover Background: `#FFFFFF` (with `#090B0E` dark text)
* **Typography:** Space Grotesk (Headings), Inter (Body & UI), JetBrains Mono (Badges & Code).
* **3D Character Avatar:** Interactive 3D rotating Bitmoji character with smooth perspective tracking, gentle ambient floating oscillation, dynamic silver light sheen, and graceful accessibility handling for reduced-motion preferences.
* **Static Architecture:** 100% client-side HTML5, modern CSS3, and vanilla JavaScript. Zero server dependencies, fully compatible with AWS S3 Object Storage and CloudFront CDN.

---

## 🛠️ Technologies & Tools Used

* **Frontend:** HTML5, CSS3 (Custom properties, Flexbox, Grid, CSS 3D Transforms), JavaScript (ES6+)
* **Typography & Icons:** Font Awesome 6.5, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)
* **Cloud Infrastructure & Production Deployment:**
  * **Amazon S3:** Static website hosting (Bucket: `arun-portfolio-2026`, Region: `ap-south-1` Mumbai, Public Website Endpoint / HTTP Origin)
  * **Amazon CloudFront:** Global Content Delivery Network (CDN) with low-latency edge caching
  * **CloudFront TLS:** HTTPS transport security between CloudFront and worldwide visitors (Viewer Protocol: Redirect HTTP to HTTPS)
* **Performance & Audits:** Google Lighthouse Incognito Scores (Performance: 95, Accessibility: 91, Best Practices: 100, SEO: 100)
* **Version Control:** Git, GitHub

---

## 📂 Project Directory Structure

```text
portfolio/
├── index.html                               # Primary single-page semantic HTML structure (3 project cards)
├── styles.css                               # Cinematic monochrome design system & responsive layout
├── script.js                                # 3D rotating Bitmoji avatar, typewriter, scrollspy, modal gallery, form
├── Arun_Kumar_S_Resume.pdf                  # Verified resume file for direct one-click download
├── README.md                                # Comprehensive project & AWS deployment documentation
└── assets/
    ├── docs/
    │   └── Arun_Kumar_S_Resume.pdf
    └── images/
        ├── arun-bitmoji.jpg                 # 3D Bitmoji character reference
        ├── safepath-hero-banner.jpg         # SafePath AI landing banner & proposition
        ├── safepath-route-intelligence.jpg  # 3-route corridor comparison (Sri Sakthi to Gandhipuram)
        ├── safepath-local-services.jpg      # Local verified hospitals, clinics & pharmacies
        ├── safepath-emergency-helpline.jpg  # 24/7 National Emergency Helplines (112, 100, 108, etc.)
        ├── safepath-emergency-directory.jpg # Emergency facilities directory with direct calling
        ├── safepath-emergency-map.jpg       # Emergency facilities 5km interactive map radius
        ├── safepath-safety-radar.jpg        # Live safety & crime radar (NCRB, State Police feeds)
        ├── safepath-verified-incidents.png  # Live incident feed & verified regional news stream
        ├── safepath-incident-pin.jpg        # Incident reporting with map coordinate pinning
        ├── safepath-incident-broadcast.jpg  # Incident severity assessment & grid broadcast
        ├── safepath-saved-history.png       # Travel audit trail & saved route history
        ├── safepath-auth.jpg                # User authentication & account access interface
        ├── nptel-cloud-computing-certificate.jpg # Genuine NPTEL Certificate (IIT Kharagpur, 85%)
        └── ijarpr-acceptance-certificate.jpg     # Genuine IJARPR Certificate of Acceptance & Publication
```

---

## 🌟 Featured Projects (3 Responsive Cards)

### 1. SafePath AI – AI-Powered Safety Navigation System
* **Status:** Prototype – Ongoing • Collaborative Team Project
* **Arun's Contribution:** Co-developed the interactive frontend interface, designed safety navigation controls, integrated Leaflet map route corridors (including Sri Sakthi Institute to Gandhipuram Central Bus Stand), contributed to the 24/7 emergency facilities directory, and collaborated on research documentation. *(Not developed as a solo project).*
* **Core Implemented Features:**
  * 3-Route intelligence comparison (Safest Route, Moderate, and Elevated Risk corridors).
  * Live crime radar proximity scanner connected to verified police bulletins and regional news streams.
  * 1-Tap National Emergency helplines (112, 100, 108, 101, 1091) and localized 5km hospital/police locator.
  * Community safety incident reporting with live map coordinate pinning and severity classification.
* **Technologies Used:** HTML5, CSS3, JavaScript, Node.js, Express.js, MongoDB, Mongoose, Leaflet Maps, Nominatim API.
* **Research Publication:** Official Certificate of Acceptance & Publication in **International Journal of Advance Research Publication and Reviews (IJARPR)**, Vol. 3, Issue 10, Certificate No: `IJARPR 101299-1`, ISSN: `3049-0103`.
* **Interactive Gallery:** Inspect 12 high-resolution genuine interface screenshots via modal viewer.

### 2. AWS S3 + CloudFront – Secure Static Portfolio Deployment
* **Status:** Deployment Completed • Internship Project (Main Crafts Technology)
* **Architecture:** Amazon S3 Static Website Endpoint (**HTTP Origin**) connected to Amazon CloudFront CDN, delivering content over global edge locations with SSL/TLS encryption (**HTTPS**).
* **AWS Production Details:**
  * **Live Website URL:** [https://d3l98qzq8k11cb.cloudfront.net/](https://d3l98qzq8k11cb.cloudfront.net/)
  * **GitHub Repository:** [https://github.com/arunkumar16112007/arun-portfolio](https://github.com/arunkumar16112007/arun-portfolio)
  * **S3 Bucket Name:** `arun-portfolio-2026`
  * **AWS Region:** `ap-south-1` (Asia Pacific - Mumbai)
  * **Origin Configuration:** Public S3 Static Website Endpoint (`HTTP Origin`)
  * **Viewer Protocol:** Viewer Protocol Policy set to `Redirect HTTP to HTTPS`
* **Lighthouse Incognito Scores:**
  * **Performance:** 95
  * **Accessibility:** 91
  * **Best Practices:** 100
  * **SEO:** 100
* **Technologies Used:** AWS S3, AWS CloudFront, HTTP Origin, HTTPS / TLS, HTML5, CSS3, JavaScript, Git & GitHub.

### 3. SpendWise AI – Smart Expense Tracker
* **Status:** In Development • Personal Project – Developer
* **Availability:** Local development project
* **Overview:** A personal finance management application designed to help users track income, expenses, and savings, while improving daily financial awareness and discipline through intuitive data organization.
* **Implemented Features:**
  * Income and expense tracking.
  * Savings management and goal monitoring.
  * Interactive financial summary dashboard.
  * Expense and income input data validation.
* **Planned Enhancements (Upcoming Phase):**
  * **AI-Powered Insights:** Intelligent spending analysis, automated categorization patterns, and proactive budgeting suggestions.
* **Technologies Used:** HTML5, CSS3, JavaScript, Data Validation, Local Storage.

---

## 🎓 Education & Certifications

* **Bachelor of Engineering (B.E.) in Computer Science & Engineering**
  * Institution: Sri Shakthi Institute of Engineering and Technology, Coimbatore
  * Duration: 2025 – 2029 (Currently in 2nd Year / 4th Sem)
* **Higher Secondary Certificate (HSC - Class 12)**
  * School: Zamindar Higher Secondary School
  * Percentage: **87.83%**
* **Secondary School Leaving Certificate (SSLC - Class 10)**
  * School: Zamindar Higher Secondary School
  * Percentage: **92.6%**
* **NPTEL Certification – Cloud Computing**
  * Institution: Indian Institute of Technology Kharagpur (IIT KGP)
  * Score: **85%** (Distinction: **Elite + Silver**)
  * Roll Number: `NPTEL26CS150S668401973`
* **Research Publication**
  * Journal: International Journal of Advance Research Publication and Reviews (IJARPR)
  * Title: *SafePath AI – AI-Powered Safety Navigation System*
  * Certificate No: `IJARPR 101299-1` | ISSN: `3049-0103` | Vol. 3, Issue 10

---

## 💻 How to Run Locally

Because the project is built with static web standards, no compilation or build steps are required.

### Option 1: Direct File Opening
Double-click `index.html` in your file explorer to open it in any web browser.

### Option 2: Local HTTP Server (Python)
Open a terminal in the project directory:
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

### Option 3: VS Code Live Server
1. Open the project folder in **Visual Studio Code**.
2. Right-click `index.html` and click **"Open with Live Server"**.

---

## ☁️ AWS Cloud Deployment Architecture

This portfolio is deployed in production using Amazon Web Services with a two-tier static hosting architecture:

```text
Visitor (Browser)
       │
       ▼ (HTTPS / TLS 1.3)
[Amazon CloudFront CDN]  (Global Edge Caching, SSL Termination, HTTP -> HTTPS Redirect)
       │
       ▼ (HTTP Origin)
[Amazon S3 Website Endpoint] (Bucket: arun-portfolio-2026, Region: ap-south-1 Mumbai)
       │
       ▼
Static Web Assets (index.html, styles.css, script.js, PDF resume, assets/images/)
```

### 1. Storage & Origin Tier (Amazon S3)
* **Bucket Name:** `arun-portfolio-2026`
* **AWS Region:** `ap-south-1` (Asia Pacific – Mumbai)
* **Static Website Hosting:** Enabled on the S3 bucket with index document set to `index.html`.
* **Origin Type:** Configured as an **HTTP Origin** using the public S3 static website endpoint.

### 2. Global Edge Delivery & Security Tier (Amazon CloudFront)
* **Distribution Domain:** `https://d3l98qzq8k11cb.cloudfront.net/`
* **Edge Acceleration:** CloudFront globally caches assets at edge locations for low-latency worldwide delivery.
* **Viewer Protocol Policy:** Configured to **Redirect HTTP to HTTPS** so all visitors access the site through an encrypted SSL/TLS connection.
* **Default Root Object:** `index.html`.

---

## 📬 Contact Information

* **Name:** Arun Kumar S
* **Email:** [arunkumar16112007@gmail.com](mailto:arunkumar16112007@gmail.com)
* **LinkedIn:** [linkedin.com/in/arun-kumar-928a41421](https://www.linkedin.com/in/arun-kumar-928a41421/)
* **GitHub:** [github.com/arunkumar16112007](https://github.com/arunkumar16112007)
