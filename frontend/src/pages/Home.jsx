import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DragDropUpload from '../components/upload/DragDropUpload';
import UploadProgress from '../components/upload/UploadProgress';
import AtsGauge from '../components/dashboard/AtsGauge';
import JobCards from '../components/dashboard/JobCards';
import RankingBoard from '../components/dashboard/RankingBoard';
import InterviewTabs from '../components/dashboard/InterviewTabs';
import AnalysisCards from '../components/AnalysisCards';
import Loader from '../components/ui/Loader';
import Toast from '../components/ui/Toast';
import {
  uploadResume,
  analyzeResume,
  recommendJobs,
  rankResumes,
  generateInterviewQuestions,
} from '../services/api';
import { FaCloudUploadAlt, FaBriefcase } from 'react-icons/fa';

const initialAnalysis = {
  summary: '',
  skills: [],
  strengths: [],
  weaknesses: [],
  improvement_suggestions: [],
  ats_score: 0,
};

const initialInterview = {
  technical_questions: [],
  behavioral_questions: [],
  project_based_questions: [],
  difficulty_level: '',
};

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState(initialAnalysis);
  const [recommendations, setRecommendations] = useState([]);
  const [rankingResults, setRankingResults] = useState([]);
  const [interviewQuestions, setInterviewQuestions] = useState(initialInterview);
  const [targetRole, setTargetRole] = useState('Product Manager');
  const [competitorText, setCompetitorText] = useState('');
  const [interviewRole, setInterviewRole] = useState('Senior Product Manager');
  const [loading, setLoading] = useState({ upload: false, analyze: false, recommend: false, rank: false, interview: false });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [toast, setToast] = useState({ message: '', variant: 'success' });
  const resultsRef = useRef(null);

  useEffect(() => {
    if (!toast.message) return;
    const timer = window.setTimeout(() => setToast({ message: '', variant: 'success' }), 3200);
    return () => window.clearTimeout(timer);
  }, [toast.message]);

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearWorkspace = () => {
    setResumeText('');
    setAnalysis(initialAnalysis);
    setRecommendations([]);
    setRankingResults([]);
    setInterviewQuestions(initialInterview);
    setUploadProgress(0);
  };

  const handleFileChange = (file) => {
    setToast({ message: '', variant: 'success' });
    setSelectedFile(file);
    clearWorkspace();
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setToast({ message: 'Please select a PDF or DOCX resume first.', variant: 'error' });
      return;
    }

    setToast({ message: '', variant: 'success' });
    setLoading((current) => ({ ...current, upload: true }));
    setUploadProgress(0);

    try {
      const response = await uploadResume(selectedFile, (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(percent);
      });
      setResumeText(response.data.resume_text || '');
      setToast({ message: 'Resume uploaded and extracted successfully!', variant: 'success' });
      setTimeout(scrollToResults, 320);
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'Unable to upload resume. Please try again.',
        variant: 'error',
      });
    } finally {
      setLoading((current) => ({ ...current, upload: false }));
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setToast({ message: 'Upload a resume first to extract text before analysis.', variant: 'error' });
      return;
    }

    setToast({ message: '', variant: 'success' });
    setLoading((current) => ({ ...current, analyze: true }));

    try {
      const response = await analyzeResume(resumeText);
      setAnalysis(response.data);
      setToast({ message: 'AI resume analysis completed successfully.', variant: 'success' });
      setTimeout(scrollToResults, 260);
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'Resume analysis failed. Please try again.',
        variant: 'error',
      });
    } finally {
      setLoading((current) => ({ ...current, analyze: false }));
    }
  };

  const handleRecommendJobs = async () => {
    if (!resumeText.trim()) {
      setToast({ message: 'Upload and extract your resume before requesting job recommendations.', variant: 'error' });
      return;
    }

    setToast({ message: '', variant: 'success' });
    setLoading((current) => ({ ...current, recommend: true }));

    try {
      const response = await recommendJobs(resumeText);
      setRecommendations(response.data.recommended_jobs || []);
      setToast({ message: 'Job recommendations generated successfully.', variant: 'success' });
      setTimeout(scrollToResults, 240);
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'Job recommendation failed. Please try again.',
        variant: 'error',
      });
    } finally {
      setLoading((current) => ({ ...current, recommend: false }));
    }
  };

  const handleRankResumes = async () => {
    const otherResumes = competitorText
      .split(/---/)
      .map((chunk) => chunk.trim())
      .filter(Boolean);

    if (!resumeText.trim()) {
      setToast({ message: 'Upload a resume before ranking candidate fit.', variant: 'error' });
      return;
    }

    if (!otherResumes.length) {
      setToast({ message: 'Add at least one competitor resume separated by --- to rank candidates.', variant: 'error' });
      return;
    }

    if (!targetRole.trim()) {
      setToast({ message: 'Provide the target role to rank resumes against.', variant: 'error' });
      return;
    }

    setToast({ message: '', variant: 'success' });
    setLoading((current) => ({ ...current, rank: true }));

    try {
      const response = await rankResumes([resumeText, ...otherResumes], targetRole);
      setRankingResults(response.data.ranking || []);
      setToast({ message: 'Resume ranking completed successfully.', variant: 'success' });
      setTimeout(scrollToResults, 240);
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'Resume ranking failed. Please try again.',
        variant: 'error',
      });
    } finally {
      setLoading((current) => ({ ...current, rank: false }));
    }
  };

  const handleGenerateInterview = async () => {
    if (!resumeText.trim()) {
      setToast({ message: 'Upload a resume before generating interview questions.', variant: 'error' });
      return;
    }

    if (!interviewRole.trim()) {
      setToast({ message: 'Enter a job role before generating interview questions.', variant: 'error' });
      return;
    }

    setToast({ message: '', variant: 'success' });
    setLoading((current) => ({ ...current, interview: true }));

    try {
      const response = await generateInterviewQuestions(resumeText, interviewRole);
      setInterviewQuestions(response.data || initialInterview);
      setToast({ message: 'Interview questions generated successfully.', variant: 'success' });
      setTimeout(scrollToResults, 240);
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'Interview generation failed. Please try again.',
        variant: 'error',
      });
    } finally {
      setLoading((current) => ({ ...current, interview: false }));
    }
  };

  const hasInterviewData =
    interviewQuestions.technical_questions.length > 0 ||
    interviewQuestions.behavioral_questions.length > 0 ||
    interviewQuestions.project_based_questions.length > 0;

  return (
    <div className="page-shell">
      <Toast message={toast.message} variant={toast.variant} onClose={() => setToast({ message: '', variant: 'success' })} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="page-header"
      >
        <div>
          <p className="eyebrow">AI Career Intelligence</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Upload your resume, analyze it, and unlock better career opportunities.
          </h1>
          <p className="lead mt-5">
            Build confidence with AI-powered resume recommendations, role matching, interview preparation, and competitive ranking.
          </p>
        </div>
        <div className="hero-icon">
          <FaCloudUploadAlt size={36} />
        </div>
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.section
          layout
          className="glass-card p-6 sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume upload</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Drag & drop your resume</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
              <FaBriefcase /> PDF / DOCX
            </div>
          </div>

          <DragDropUpload selectedFile={selectedFile} onFileSelect={handleFileChange} onError={(text) => setToast({ variant: 'error', message: text })} />

          {selectedFile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume ready</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{selectedFile.name}</p>
              <p className="mt-1 text-sm text-slate-600">Size: {(selectedFile.size / 1024).toFixed(1)} KB</p>
            </motion.div>
          )}

          {loading.upload && <UploadProgress progress={uploadProgress} />}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              className="primary-button"
              onClick={handleUpload}
              disabled={loading.upload || !selectedFile}
            >
              {loading.upload ? `Uploading ${uploadProgress}%` : 'Upload & Extract'}
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={handleAnalyze}
              disabled={!resumeText || loading.analyze}
            >
              {loading.analyze ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </div>
        </motion.section>

        <motion.section
          layout
          className="glass-card p-6 sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="section-heading mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Career tools</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Actionable AI workflows</h2>
            </div>
          </div>

          <div className="grid gap-4">
            <button
              type="button"
              className="primary-button"
              onClick={handleRecommendJobs}
              disabled={!resumeText || loading.recommend}
            >
              {loading.recommend ? 'Recommending...' : 'Recommend Jobs'}
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={handleGenerateInterview}
              disabled={!resumeText || loading.interview}
            >
              {loading.interview ? 'Generating...' : 'Generate Interview Questions'}
            </button>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Target interview role</label>
              <input
                type="text"
                value={interviewRole}
                onChange={(event) => setInterviewRole(event.target.value)}
                placeholder="e.g. Senior Product Manager"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Target role for resume ranking</label>
              <input
                type="text"
                value={targetRole}
                onChange={(event) => setTargetRole(event.target.value)}
                placeholder="e.g. Product Manager"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Competitor resume text</label>
              <textarea
                rows={4}
                value={competitorText}
                onChange={(event) => setCompetitorText(event.target.value)}
                placeholder="Paste additional candidate resumes here, separated by ---"
                className="mt-3 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <button
              type="button"
              className="secondary-button w-full"
              onClick={handleRankResumes}
              disabled={!resumeText || loading.rank}
            >
              {loading.rank ? 'Ranking...' : 'Rank Resumes'}
            </button>
          </div>
        </motion.section>
      </div>

      <div ref={resultsRef} className="mt-10 space-y-8">
        {loading.analyze && <Loader label="Generating AI analysis..." />}

        {analysis.summary ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <AtsGauge score={analysis.ats_score} />
            <AnalysisCards analysis={analysis} />
          </motion.div>
        ) : null}

        {loading.recommend && <Loader label="Finding matched roles..." />}
        {recommendations.length > 0 && <JobCards jobs={recommendations} />}

        {loading.rank && <Loader label="Ranking resumes..." />}
        {rankingResults.length > 0 && <RankingBoard rankings={rankingResults} />}

        {loading.interview && <Loader label="Crafting interview questions..." />}
        {hasInterviewData && <InterviewTabs questions={interviewQuestions} difficulty={interviewQuestions.difficulty_level} />}
      </div>
    </div>
  );
}
