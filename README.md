# 🚀 AI Resume Analyzer

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-green?logo=fastapi)
![Gemini](https://img.shields.io/badge/Google-Gemini_AI-orange?logo=google)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow)

</p>

An **AI-powered Resume Analyzer** built using **React, FastAPI, and Google Gemini AI**. It analyzes resumes, calculates ATS scores, recommends job roles, identifies skill gaps, ranks resumes, and generates personalized interview questions.

---

# 📌 Overview

AI Resume Analyzer helps job seekers by:

- 📄 Uploading PDF/DOCX resumes
- 📊 Calculating ATS Resume Score
- 🧠 Extracting skills using AI
- 💼 Recommending suitable job roles
- 📈 Identifying skill gaps
- 🏆 Ranking multiple resumes
- 🎤 Generating interview questions

The application combines a **React frontend**, **FastAPI backend**, and **Google Gemini AI** to provide an intelligent career assistance platform.

---

# 📷 Project Screenshots

## 🏠 Home Page

The landing page allows users to upload their resume and access AI-powered career tools.

<p align="center">
  <img width="1352" height="633" alt="ai pro" src="https://github.com/user-attachments/assets/905f3a03-2eb5-404c-9002-adb0fe958e12" />

</p>

---

## 📄 Resume Upload

Upload a PDF or DOCX resume, extract its content, and begin AI analysis.

<p align="center">
  <img width="1305" height="628" alt="ai pro2" src="https://github.com/user-attachments/assets/a18f9ae2-ef3a-4a5a-9131-4f32d778b228" />

</p>

---

## 💼 AI Job Recommendations

Receive personalized job recommendations with AI-generated match scores and improvement suggestions.

<p align="center">
  <img width="1320" height="630" alt="ai pro3" src="https://github.com/user-attachments/assets/37d20e26-2aad-4e28-9ad7-9bc50947181e" />

</p>

---

## 📈 More Job Matches

Explore additional job opportunities ranked by compatibility with your resume.

<p align="center">
  <img width="1320" height="630" alt="ai pro3" src="https://github.com/user-attachments/assets/51ddbf66-4d7b-40b0-b953-d1f52a5fa949" />

</p>

---

## 🏆 Resume Ranking

Compare multiple resumes for a selected job role and identify the strongest candidate.

<p align="center">
  <img width="1346" height="633" alt="ai pro4" src="https://github.com/user-attachments/assets/b16e3976-2bf5-4ffc-81bc-394d912687fa" />

</p>

---

## 🎤 AI Interview Question Generator

Generate personalized technical, behavioral, and project-based interview questions based on your resume and target role.

<p align="center">
  <img width="1314" height="613" alt="ai pro6" src="https://github.com/user-attachments/assets/558f9c24-d6b6-402a-a6b1-f30b0b6f9d49" />

</p>

---
---

# ✨ Features

## 📄 Resume Upload & Parsing

- Drag & Drop Resume Upload
- PDF & DOCX Support
- Automatic Resume Text Extraction
- Real-time Upload Progress

---

## 📊 ATS Resume Analysis

- ATS Score (0–100)
- Resume Summary
- Technical Skills Extraction
- Soft Skills Detection
- Strength Analysis
- Weakness Detection
- Resume Improvement Suggestions

---

## 💼 AI Job Recommendations

- AI-generated Job Roles
- Match Score
- Skill Gap Analysis
- Career Suggestions
- Learning Recommendations

---

## 🏆 Resume Ranking

- Compare Multiple Resumes
- Candidate Ranking
- Best Candidate Selection
- AI-Based Evaluation

---

## 🎤 Interview Preparation

- Technical Questions
- Behavioral Questions
- Project-Based Questions
- Difficulty Level Prediction

---

# 🤖 AI Features

Powered by **Google Gemini 2.5 Flash**

The application uses Prompt Engineering to generate structured JSON responses for:

- ATS Score
- Resume Summary
- Skills Extraction
- Strengths
- Weaknesses
- Improvement Suggestions
- Job Recommendations
- Resume Ranking
- Interview Questions

---

# 🛠 Tech Stack

## Frontend

- React (Vite)
- Tailwind CSS
- Axios
- Framer Motion

## Backend

- FastAPI
- Python
- Uvicorn
- Pydantic

## AI

- Google Gemini AI
- Prompt Engineering
- JSON Structured Responses

## Resume Processing

- pdfminer.six
- python-docx

---

# 🏗 Project Structure

```text
AI-Resume-Analyzer
│
├── backend
│   ├── app.py
│   ├── gemini_analyzer.py
│   ├── resume_parser.py
│   ├── uploads/
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│   ├── home.png
│   ├── upload.png
│   ├── ats-analysis.png
│   ├── jobs.png
│   ├── ranking.png
│   ├── interview.png
│   └── dashboard.png
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/AmrutaKanchagar/AI-Resume-Analyzer.git

cd AI-Resume-Analyzer
```

---

## Backend Setup

```bash
cd backend

python -m venv venv
```

### Activate

Windows

```bash
venv\Scripts\activate
```

Linux / GitHub Codespaces

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run Backend

```bash
python -m uvicorn app:app --reload --port 8001
```

Backend

```
http://localhost:8001
```

Swagger

```
http://localhost:8001/docs
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend

```
http://localhost:5173
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
DEMO_MODE=true
```

> **Do not commit your real API key to GitHub.**

---

# 🔄 API Endpoints

| Method | Endpoint | Description |
|----------|------------------------------|-----------------------|
| GET | `/` | Health Check |
| POST | `/upload-resume` | Upload Resume |
| POST | `/analyze-resume` | ATS Analysis |
| POST | `/recommend-jobs` | Job Recommendations |
| POST | `/rank-resumes` | Resume Ranking |
| POST | `/generate-interview-questions` | Interview Questions |

---

# 📊 Architecture

```text
                 User
                   │
                   ▼
         React + Tailwind Frontend
                   │
                Axios API
                   │
                   ▼
            FastAPI Backend
                   │
      Resume Parser (PDF/DOCX)
                   │
          Resume Text Extraction
                   │
                   ▼
        Google Gemini AI Engine
                   │
        Structured JSON Response
                   │
                   ▼
          Interactive Dashboard
     ├── ATS Score
     ├── Skills
     ├── Strengths
     ├── Weaknesses
     ├── Job Recommendations
     ├── Resume Ranking
     └── Interview Questions
```

---

# 💡 Skills Demonstrated

- Full Stack Development
- REST API Development
- FastAPI
- React
- Tailwind CSS
- Prompt Engineering
- AI Integration
- Resume Parsing
- JSON Processing
- API Integration
- Frontend Development
- Backend Development

---

# 🚀 Future Enhancements

- User Authentication
- Resume History
- Resume Builder
- LinkedIn Integration
- Export Reports as PDF
- Admin Dashboard
- User Profiles
- Cloud Storage
- Multi-language Support

---

# 👩‍💻 Author

**Amruta Kanchagar**

Computer Science Engineering Student

Full Stack Developer | AI Enthusiast

GitHub: https://github.com/AmrutaKanchagar

---

# ⭐ Support

If you found this project useful,

⭐ Star this repository

🍴 Fork this repository

🚀 Share it with others

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 📌 Summary

**AI Resume Analyzer** is a production-style AI SaaS application that simulates modern Applicant Tracking Systems (ATS) and recruiter workflows using **React**, **FastAPI**, and **Google Gemini AI**. It provides intelligent resume analysis, ATS scoring, job recommendations, resume ranking, and interview preparation through an intuitive, modern dashboard.
