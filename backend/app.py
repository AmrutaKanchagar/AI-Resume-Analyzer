import os
import shutil
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from resume_parser import extract_text

# Load environment variables from .env file
load_dotenv()

# Demo mode - set to True to use mock responses instead of calling Gemini
DEMO_MODE = os.getenv("DEMO_MODE", "false").lower() == "true"

from gemini_analyzer import (
    analyze_resume,
    recommend_jobs_from_resume,
    rank_resumes_for_role,
    generate_interview_questions,
)

BASE_DIR = os.path.dirname(__file__)
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")

os.makedirs(UPLOAD_DIR, exist_ok=True)

# ============= MOCK RESPONSES FOR DEMO MODE =============
def get_mock_analyze_response():
    return {
        "ats_score": 78,
        "summary": "Experienced Software Engineer with strong background in full-stack development and cloud technologies. Demonstrated leadership ability and proven track record of delivering scalable solutions.",
        "skills": ["Python", "JavaScript", "React", "Node.js", "AWS", "Docker", "PostgreSQL", "Git", "REST APIs", "Agile"],
        "strengths": [
            "Strong technical foundation across multiple programming languages and frameworks",
            "Experience with modern cloud infrastructure and containerization",
            "Proven ability to lead teams and mentor junior developers",
            "Good documentation and communication skills"
        ],
        "weaknesses": [
            "Limited experience with machine learning or AI technologies",
            "No mention of Kubernetes or advanced DevOps practices",
            "Could benefit from more specific quantifiable achievements",
            "Missing soft skills beyond leadership"
        ],
        "improvement_suggestions": [
            "Add metrics to achievements (e.g., 'improved performance by 40%')",
            "Include experience with modern tools: Kubernetes, CI/CD pipelines, monitoring",
            "Highlight specific projects and their business impact",
            "Add certifications or continuous learning initiatives"
        ]
    }

def get_mock_recommend_jobs_response():
    return {
        "recommended_jobs": [
            {
                "role": "Senior Software Engineer",
                "match_score": 92,
                "why_this_role": "Your extensive backend and full-stack experience perfectly aligns with senior engineering requirements.",
                "required_skills_to_improve": ["System Design", "Mentoring", "Advanced DevOps"]
            },
            {
                "role": "Full Stack Developer",
                "match_score": 88,
                "why_this_role": "Strong expertise in both frontend and backend technologies makes you ideal for full-stack roles.",
                "required_skills_to_improve": ["UI/UX Principles", "Performance Optimization", "Advanced CSS"]
            },
            {
                "role": "Backend Engineer",
                "match_score": 85,
                "why_this_role": "Your backend development skills and cloud platform knowledge are highly valuable for backend-focused positions.",
                "required_skills_to_improve": ["Microservices Architecture", "Message Queues", "GraphQL"]
            },
            {
                "role": "Cloud Engineer",
                "match_score": 82,
                "why_this_role": "AWS and containerization experience position you well for cloud infrastructure roles.",
                "required_skills_to_improve": ["Infrastructure as Code", "Kubernetes", "Cost Optimization"]
            },
            {
                "role": "DevOps Engineer",
                "match_score": 75,
                "why_this_role": "Your deployment and infrastructure knowledge provides a strong foundation for DevOps positions.",
                "required_skills_to_improve": ["Terraform", "Kubernetes", "Monitoring Tools", "CI/CD Pipelines"]
            },
            {
                "role": "Technical Lead",
                "match_score": 80,
                "why_this_role": "Leadership experience combined with strong technical skills qualify you for technical lead positions.",
                "required_skills_to_improve": ["Strategic Planning", "Advanced Architecture", "Team Management"]
            }
        ]
    }

def get_mock_interview_questions_response():
    return {
        "technical_questions": [
            "Tell us about a complex system you designed. What were the architectural decisions and trade-offs?",
            "How do you approach optimizing a slow API endpoint? Walk us through your debugging process.",
            "Describe your experience with containerization. How have you used Docker in production?",
            "How would you design a system to handle 1 million concurrent users?",
            "Explain microservices architecture and when you would choose it over monolithic design."
        ],
        "behavioral_questions": [
            "Tell us about a time you had to work with a difficult team member. How did you resolve it?",
            "Describe a project that failed. What did you learn from it?",
            "How do you handle tight deadlines and competing priorities?",
            "Tell us about a time you mentored or helped a junior developer grow.",
            "Give an example of when you had to say 'no' to a request. How did you handle it?"
        ],
        "project_based_questions": [
            "Walk us through your most complex project from start to finish. What was your specific role?",
            "Describe a time you optimized a system. What metrics improved and by how much?",
            "Tell us about a project where you had to learn a new technology. How did you approach it?",
            "Describe a project where you had to refactor legacy code. What challenges did you face?"
        ],
        "difficulty_level": "Hard"
    }

def get_mock_rank_resumes_response():
    return {
        "ranking": [
            {
                "candidate_id": 1,
                "score": 92,
                "strength_reason": "Excellent match with 10+ years in role. Strong technical leadership.",
                "weakness_reason": "Limited experience with newer cloud technologies."
            },
            {
                "candidate_id": 2,
                "score": 78,
                "strength_reason": "Good foundational skills with modern tech stack.",
                "weakness_reason": "Less team leadership experience. Shorter tenure in similar roles."
            },
            {
                "candidate_id": 3,
                "score": 85,
                "strength_reason": "Relevant experience with proven track record of delivery.",
                "weakness_reason": "Some gaps in specific domain expertise."
            }
        ],
        "best_candidate": 1
    }

# ============= END MOCK RESPONSES =============

app = FastAPI(
    title="AI Career Intelligence Platform",
    description="Advanced career assistant with resume analysis, job recommendations, resume ranking, and interview question generation.",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResumeTextPayload(BaseModel):
    resume_text: str = Field(..., min_length=1)


class RecommendJobsPayload(ResumeTextPayload):
    pass


class RankResumesPayload(BaseModel):
    resume_texts: list[str] = Field(..., min_items=1)
    target_job_role: str = Field(..., min_length=1)


class InterviewPayload(BaseModel):
    resume_text: str = Field(..., min_length=1)
    job_role: str = Field(..., min_length=1)


@app.get("/")
def home():
    return {"message": "AI Career Intelligence Platform is running"}


@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    filename = os.path.basename(file.filename or "")
    if not filename:
        raise HTTPException(status_code=400, detail="A valid resume file is required.")

    extension = os.path.splitext(filename)[1].lower()
    if extension not in {".pdf", ".docx"}:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported.")

    destination_path = os.path.join(UPLOAD_DIR, filename)

    try:
        with open(destination_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Unable to save uploaded file: {exc}")

    try:
        resume_text = extract_text(destination_path)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to extract text from resume: {exc}")

    return {"filename": filename, "resume_text": resume_text}


@app.post("/analyze-resume")
def analyze_resume_endpoint(payload: ResumeTextPayload):
    try:
        import logging
        logger = logging.getLogger(__name__)
        logger.info(f"Analyze resume called with text length: {len(payload.resume_text)}")
        
        if DEMO_MODE:
            logger.info("Using DEMO MODE - returning mock response")
            result = get_mock_analyze_response()
        else:
            result = analyze_resume(payload.resume_text)
        
        logger.info(f"Analysis successful: {result}")
        return result
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        import traceback
        import logging
        logger = logging.getLogger(__name__)
        logger.error(f"Error: {exc}\n{traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Resume analysis failed: {str(exc)}")


@app.post("/recommend-jobs")
def recommend_jobs_endpoint(payload: RecommendJobsPayload):
    try:
        import logging
        logger = logging.getLogger(__name__)
        
        if DEMO_MODE:
            logger.info("Using DEMO MODE - returning mock job recommendations")
            return get_mock_recommend_jobs_response()
        else:
            return recommend_jobs_from_resume(payload.resume_text)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Job recommendation failed: {exc}")


@app.post("/rank-resumes")
def rank_resumes_endpoint(payload: RankResumesPayload):
    try:
        import logging
        logger = logging.getLogger(__name__)
        
        if DEMO_MODE:
            logger.info("Using DEMO MODE - returning mock ranking")
            return get_mock_rank_resumes_response()
        else:
            return rank_resumes_for_role(payload.resume_texts, payload.target_job_role)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Resume ranking failed: {exc}")


@app.post("/generate-interview-questions")
def generate_interview_questions_endpoint(payload: InterviewPayload):
    try:
        import logging
        logger = logging.getLogger(__name__)
        
        if DEMO_MODE:
            logger.info("Using DEMO MODE - returning mock interview questions")
            return get_mock_interview_questions_response()
        else:
            return generate_interview_questions(payload.resume_text, payload.job_role)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Interview question generation failed: {exc}")
