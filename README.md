# 🚀 AI Resume Analyzer

A **full-stack AI-powered SaaS platform** that analyzes resumes, provides ATS scoring, recommends jobs, identifies skill gaps, and generates interview questions using **Google Gemini AI**.

---

## 📌 Overview

AI Resume Analyzer helps job seekers:

* Understand how ATS systems evaluate their resume
* Get AI-based job recommendations
* Identify skill gaps and improvement areas
* Prepare for interviews with personalized questions

It combines **FastAPI backend + React frontend + Gemini AI intelligence** into a modern SaaS-style dashboard.

---

## ✨ Features

### 📄 Resume Upload & Parsing

* Drag & drop PDF/DOCX upload
* Real-time upload progress
* Automatic text extraction

---

### 📊 ATS Resume Analysis

* ATS Score (0–100)
* Skills extraction (technical, tools, soft skills)
* Strengths & weaknesses detection
* Improvement suggestions

---

### 💼 AI Job Recommendations

* 5–7 relevant job roles
* Match score for each role
* Skill gap analysis
* Personalized career suggestions

---

### 🏆 Resume Ranking System

* Compare multiple resumes
* AI-based ranking scores
* Best candidate identification

---

### 🎤 Interview Preparation

* Technical questions
* Behavioral questions
* Project-based questions
* Difficulty level classification

---

## 🧠 AI Engine

Powered by:

* Google Gemini 2.5 Flash
* Structured JSON-based analysis
* Prompt-engineered career intelligence system

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Framer Motion
* Axios

### Backend

* FastAPI
* Uvicorn
* Pydantic
* Python

### AI / ML

* Google Generative AI (Gemini)
* NLP-based resume analysis

### File Processing

* pdfminer.six
* python-docx

---

## 🏗️ Project Structure

```
AI-Resume-Analyzer/
│
├── backend/
│   ├── app.py
│   ├── resume_parser.py
│   ├── gemini_analyzer.py
│   ├── requirements.txt
│   └── uploads/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── App.jsx
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/AmrutaKanchagar/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

---

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

### Run backend:

```bash
python -m uvicorn app:app --reload --port 8001
```

API will run at:

```
http://localhost:8001
```

Swagger Docs:

```
http://localhost:8001/docs
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔑 Environment Variables

Create `.env` file in backend:

```env
GEMINI_API_KEY=AQ.Ab8RN6Igf4DuOikhwFbTJ93fk8T4vkZVxYvyAqcUgJrphkWgOQ
DEMO_MODE=true
```

---

## 🔄 API Endpoints

| Method | Endpoint                        | Description         |
| ------ | ------------------------------- | ------------------- |
| GET    | `/`                             | Health check        |
| POST   | `/upload-resume`                | Upload resume       |
| POST   | `/analyze-resume`               | ATS analysis        |
| POST   | `/recommend-jobs`               | Job recommendations |
| POST   | `/rank-resumes`                 | Resume ranking      |
| POST   | `/generate-interview-questions` | Interview prep      |

---

## 📊 Architecture

```
Frontend (React)
      ↓ Axios
Backend (FastAPI)
      ↓
Gemini AI (Google)
      ↓
Structured JSON Response
```

---

## 🎯 Key Highlights

* ⚡ Real-time resume analysis
* 🧠 AI-powered career intelligence
* 📈 ATS optimization scoring system
* 💼 Job role prediction engine
* 🏆 Candidate ranking system
* 🎤 Interview question generator
* 🎨 Modern SaaS UI with animations

---

## 🚀 Future Improvements

* Authentication system (Login/Signup)
* Save resume history
* Export reports as PDF
* LinkedIn job integration
* Resume builder feature
* Multi-user dashboard

---

## 👨‍💻 Author

**Amruta Kanchagar**

---

## ⭐ Show Your Support

If you like this project:

* ⭐ Star the repository
* 🍴 Fork it
* 🚀 Share it with others

---

## 📌 Summary

AI Resume Analyzer is a **production-style AI SaaS project** that simulates real-world ATS systems, recruiter workflows, and career intelligence platforms using modern full-stack technologies.



