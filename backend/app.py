from fastapi import FastAPI, UploadFile, File
from resume_parser import extract_text
import shutil

app = FastAPI()

@app.get("/")
def home():
    return {"message": "AI Resume Analyzer Running"}

@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    text = extract_text(file_path)

    return {
        "filename": file.filename,
        "resume_preview": text[:1000]
    }