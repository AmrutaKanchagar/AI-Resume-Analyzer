import os
import re
from docx import Document
from pdfminer.high_level import extract_text as extract_pdf_text


def extract_text(file_path: str) -> str:
    if not os.path.exists(file_path):
        raise ValueError("Resume file does not exist.")

    extension = os.path.splitext(file_path)[1].lower()
    if extension == ".pdf":
        raw_text = extract_pdf_text(file_path)
    elif extension == ".docx":
        raw_text = _extract_docx_text(file_path)
    else:
        raise ValueError("Unsupported file type. Only PDF and DOCX are supported.")

    cleaned_text = _normalize_text(raw_text)
    if not cleaned_text:
        raise ValueError("No text could be extracted from the resume.")

    return cleaned_text


def _extract_docx_text(file_path: str) -> str:
    document = Document(file_path)
    paragraphs = [paragraph.text for paragraph in document.paragraphs if paragraph.text.strip()]
    return "\n".join(paragraphs)


def _normalize_text(text: str) -> str:
    if not text:
        return ""

    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"\n{2,}", "\n\n", text)
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()
