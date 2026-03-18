# 🏥 MediCare General Hospital — Static Website

A fully responsive hospital services website built with pure **HTML, CSS, and JavaScript**, containerised with **Docker + Nginx**.

---

## 📁 Project Structure

```
hospital-website/
├── index.html          ← Main HTML (all sections)
├── css/
│   └── style.css       ← All styles & responsive rules
├── js/
│   └── main.js         ← Interactivity (nav, modals, form, counters)
├── Dockerfile          ← Docker image definition
├── nginx.conf          ← Nginx server config
├── .dockerignore       ← Files excluded from Docker image
└── README.md           ← This file
```

---

## 🚀 Quick Start

### Option 1 — Open directly in browser
```bash
open index.html
```

### Option 2 — Docker (recommended)

**Build the image:**
```bash
docker build -t hospital-website .
```

**Run the container:**
```bash
docker run -d -p 8080:80 --name hospital-site hospital-website
```

**Open in browser:**
```
http://localhost:8080
```

---

## 🐳 Docker Commands

| Action | Command |
|--------|---------|
| Build  | `docker build -t hospital-website .` |
| Run    | `docker run -d -p 8080:80 --name hospital-site hospital-website` |
| Stop   | `docker stop hospital-site` |
| Remove | `docker rm hospital-site` |
| Logs   | `docker logs hospital-site` |
| Rebuild & run | `docker build -t hospital-website . && docker run -d -p 8080:80 hospital-website` |

---

## ✨ Features

- Fixed navigation with mobile hamburger menu
- Animated hero section with stat cards
- Animated counter stats bar
- 8 service cards with detail modals
- Doctors section with availability tags
- Appointment booking form with validation
- Emergency contact bar
- Responsive footer
- Scroll-triggered reveal animations
- Fully responsive (mobile / tablet / desktop)

---

## 🛠 Tech Stack

| Layer    | Technology           |
|----------|----------------------|
| Markup   | HTML5                |
| Styling  | CSS3 (custom props)  |
| Logic    | Vanilla JavaScript   |
| Server   | Nginx (Alpine Linux) |
| Container| Docker               |
