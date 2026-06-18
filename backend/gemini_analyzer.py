import json
import os
import logging
import hashlib
import google.generativeai as genai
from functools import lru_cache

logger = logging.getLogger(__name__)

API_KEY_ENV_VAR = "GEMINI_API_KEY"
MODEL_NAME = "gemini-2.5-flash"

# Simple in-memory cache for API responses
_response_cache = {}


def _get_model() -> genai.GenerativeModel:
    api_key = os.getenv(API_KEY_ENV_VAR)
    if not api_key:
        logger.error(f"Environment variable {API_KEY_ENV_VAR} not found!")
        raise ValueError(f"Environment variable {API_KEY_ENV_VAR} is required for Gemini access.")

    logger.info(f"Using API key: {api_key[:10]}...")
    genai.configure(api_key=api_key)
    return genai.GenerativeModel(MODEL_NAME)


def _generate_json(prompt: str, max_tokens: int = 2000) -> dict:
    # Create a hash of the prompt for caching
    prompt_hash = hashlib.md5(prompt.encode()).hexdigest()
    
    # Check cache first
    if prompt_hash in _response_cache:
        logger.info(f"Cache hit! Using cached response for prompt hash: {prompt_hash}")
        return _response_cache[prompt_hash]
    
    model = _get_model()
    generation_config = genai.GenerationConfig(
        temperature=0.0,
        max_output_tokens=max_tokens,
        response_mime_type="application/json",
    )

    logger.info(f"Calling Gemini API for prompt hash: {prompt_hash}")
    response = model.generate_content(prompt, generation_config=generation_config)
    response_text = getattr(response, "text", None)
    if not response_text:
        raise ValueError("Gemini returned an empty response.")

    try:
        result = json.loads(response_text.strip())
        # Cache the result
        _response_cache[prompt_hash] = result
        logger.info(f"Cached response for prompt hash: {prompt_hash}")
        return result
    except json.JSONDecodeError as exc:
        raise ValueError(f"Gemini response was not valid JSON: {exc}\nResponse: {response_text}")


def analyze_resume(resume_text: str) -> dict:
    if not isinstance(resume_text, str) or not resume_text.strip():
        raise ValueError("resume_text must be a non-empty string.")

    prompt = (
        "You are an advanced AI career intelligence assistant. Read the resume text and return strict JSON only with these keys: "
        "ats_score, summary, skills, strengths, weaknesses, improvement_suggestions. "
        "The ats_score should be 0-100 and realistic based on skill match, formatting, experience relevance, and achievements. "
        "Do not include any additional text.\n\n"
        f"Resume:\n{resume_text}"
    )

    parsed = _generate_json(prompt)
    return {
        "ats_score": parsed.get("ats_score", 0),
        "summary": parsed.get("summary", ""),
        "skills": parsed.get("skills", []),
        "strengths": parsed.get("strengths", []),
        "weaknesses": parsed.get("weaknesses", []),
        "improvement_suggestions": parsed.get("improvement_suggestions", []),
    }


def recommend_jobs_from_resume(resume_text: str) -> dict:
    if not isinstance(resume_text, str) or not resume_text.strip():
        raise ValueError("resume_text must be a non-empty string.")

    prompt = (
        "You are an AI career intelligence engine. Analyze the resume text and recommend 5-7 modern LinkedIn-style job roles. "
        "Return strict JSON only with key recommended_jobs. Each job must include role, match_score (0-100), why_this_role, required_skills_to_improve. "
        "Use modern roles like AI Engineer, Data Analyst, Backend Developer, Full Stack Developer, DevOps Engineer, Machine Learning Engineer, Cloud Engineer, Product Analyst, and similar. "
        "Do not include any extra prose.\n\n"
        f"Resume:\n{resume_text}"
    )

    return _generate_json(prompt, max_tokens=4000)


def rank_resumes_for_role(resume_texts: list[str], target_job_role: str) -> dict:
    if not resume_texts or not isinstance(resume_texts, list):
        raise ValueError("resume_texts must be a non-empty list of resume text strings.")
    if not target_job_role or not isinstance(target_job_role, str):
        raise ValueError("target_job_role must be a non-empty string.")

    prompt = (
        "You are an AI resume ranking engine. Compare each resume against the target job role and return strict JSON only with keys ranking and best_candidate. "
        "ranking should be an array where each entry includes candidate_id, score (0-100), strength_reason, weakness_reason. "
        "best_candidate should be the id of the candidate with the best overall fit for the role. "
        "Score candidates fairly based on skill match, experience relevance, project accomplishments, and role keywords. "
        "Do not include any additional text.\n\n"
        f"Target job role: {target_job_role}\n\n"
        "Resumes:\n"
    )

    for index, text in enumerate(resume_texts, start=1):
        prompt += f"Candidate {index}:\n{text}\n\n"

    return _generate_json(prompt)


def generate_interview_questions(resume_text: str, job_role: str) -> dict:
    if not isinstance(resume_text, str) or not resume_text.strip():
        raise ValueError("resume_text must be a non-empty string.")
    if not isinstance(job_role, str) or not job_role.strip():
        raise ValueError("job_role must be a non-empty string.")

    prompt = (
        "You are an interview prep specialist. Based on the resume text and the selected job role, generate 8-12 relevant interview questions. "
        "Return strict JSON only with keys technical_questions, behavioral_questions, project_based_questions, difficulty_level. "
        "Questions must be specific to the candidate's experience and the role, not generic survey questions. "
        "Set difficulty_level as Easy, Medium, or Hard based on the role and likely candidate level. "
        "Do not include any additional text.\n\n"
        f"Role: {job_role}\n\nResume:\n{resume_text}"
    )

    return _generate_json(prompt, max_tokens=2500)
