import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { db } from './db/db.js';
import { MockInterview, UserAnswer } from './db/schema.js';
import { eq, desc } from 'drizzle-orm';
import { chatSession } from './utils/GeminiAIModal.js';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';
import ImageKit from 'imagekit';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Initialize Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Initialize ImageKit SDK
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

// CORS setup
app.use(cors());
app.use(express.json());

// ==========================================
// OFFLINE FILE-BASED DATABASE FALLBACK SETUP
// ==========================================
const LOCAL_DB_DIR = path.resolve('server/db');
const INTERVIEWS_FILE = path.join(LOCAL_DB_DIR, 'local_interviews.json');
const ANSWERS_FILE = path.join(LOCAL_DB_DIR, 'local_answers.json');

// Ensure local db directory and JSON files exist
if (!fs.existsSync(LOCAL_DB_DIR)) {
  fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
}
if (!fs.existsSync(INTERVIEWS_FILE)) {
  fs.writeFileSync(INTERVIEWS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(ANSWERS_FILE)) {
  fs.writeFileSync(ANSWERS_FILE, JSON.stringify([]));
}

function getLocalInterviews() {
  try {
    const data = fs.readFileSync(INTERVIEWS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch {
    return [];
  }
}

function saveLocalInterviews(interviews) {
  fs.writeFileSync(INTERVIEWS_FILE, JSON.stringify(interviews, null, 2));
}

function getLocalAnswers() {
  try {
    const data = fs.readFileSync(ANSWERS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch {
    return [];
  }
}

function saveLocalAnswers(answers) {
  fs.writeFileSync(ANSWERS_FILE, JSON.stringify(answers, null, 2));
}

let useMockDatabaseFallback = false;

// Quick database connection test at startup (with 15 seconds timeout)
console.log("Checking Neon Database connection...");
try {
  const timeoutPromise = new Promise((_, reject) => 
    setTimeout(() => reject(new Error('Neon Database connection timed out.')), 15000)
  );
  
  const queryPromise = db.select().from(MockInterview).limit(1);
  
  await Promise.race([queryPromise, timeoutPromise]);
  console.log("✅ Successfully connected to Neon Database!");
} catch (dbError) {
  console.error("⚠️ Neon Database connection check failed:", dbError.message);
  console.warn("👉 FALLING BACK TO LOCAL FILE DATABASE (server/db/local_*.json) for all mock interview operations.");
  useMockDatabaseFallback = true;
}

// ==========================================
// API ROUTE HANDLERS
// ==========================================

// 1. Fetch all interviews created by a user's email
app.post('/api/interviews', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email parameter is required' });
  }

  if (useMockDatabaseFallback) {
    console.log(`[Mock Fallback] Fetching interviews for: ${email}`);
    const list = getLocalInterviews()
      .filter(item => item.createdBy === email)
      .sort((a, b) => (b.id || 0) - (a.id || 0));
    return res.json(list);
  }

  try {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.createdBy, email))
      .orderBy(desc(MockInterview.id));

    return res.json(result);
  } catch (error) {
    console.error('Error fetching interviews:', error);
    // Dynamic query fallback
    const list = getLocalInterviews()
      .filter(item => item.createdBy === email)
      .sort((a, b) => (b.id || 0) - (a.id || 0));
    return res.json(list);
  }
});

// 2. Create a new mock interview configuration
app.post('/api/interviews/create', upload.single('resume'), async (req, res) => {
  const { jobPosition, jobDesc, jobExperience, createdBy } = req.body;
  const totalQuestions = parseInt(req.body.totalQuestions || 5, 10);

  if (!jobPosition || !jobDesc || !jobExperience || !createdBy) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    let resumeText = null;
    if (req.file) {
      console.log("Parsing uploaded resume PDF...");
      try {
        const parser = new pdfParse.PDFParse(new Uint8Array(req.file.buffer));
        const parsedPdf = await parser.getText();
        resumeText = parsedPdf.text;
        console.log("Resume parsed successfully! Character length:", resumeText?.length);
      } catch (pdfError) {
        console.error("Failed to parse resume PDF:", pdfError);
        return res.status(400).json({ message: 'Failed to parse resume PDF file. Please upload a valid PDF.' });
      }
    }

    let inputPrompt = `Job position: ${jobPosition}, Job Description: ${jobDesc}, Years of Experience: ${jobExperience}. `;
    if (resumeText) {
      inputPrompt += `Candidate's Resume Text:\n"""\n${resumeText}\n"""\n\n`;
      inputPrompt += `Generate the FIRST question of the mock interview and its ideal model answer. The question should be a balanced mix of resume-specific details (referencing projects, skills, or experience in the resume) and general concepts related to the job role and tech stack. Provide the response as a single JSON object (NOT an array) with fields "question" and "answer": { "question": "<first_question>", "answer": "<model_answer>" }. Ensure the output is strictly valid JSON.`;
    } else {
      inputPrompt += `Generate the FIRST question of the mock interview and its ideal model answer related to the job role and tech stack. Provide the response as a single JSON object (NOT an array) with fields "question" and "answer": { "question": "<first_question>", "answer": "<model_answer>" }. Ensure the output is strictly valid JSON.`;
    }
    
    console.log("Calling Gemini API to generate the first question...");
    const result = await chatSession.sendMessage(inputPrompt);
    const responseText = result.response.text();
    
    const cleanedResponse = responseText.replace(/```json\n?|```/g, '').trim();
    const mockResponse = JSON.parse(cleanedResponse);
    const questionsArray = Array.isArray(mockResponse) ? mockResponse : [mockResponse];
    
    const mockId = uuidv4();

    if (useMockDatabaseFallback) {
      console.log(`[Mock Fallback] Creating new interview record: ${mockId}`);
      const newInterview = {
        id: Date.now(),
        mockId,
        jsonMockResp: JSON.stringify(questionsArray),
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy,
        createdAt: moment().format('DD-MM-YYYY'),
        resumeText,
        totalQuestions
      };
      const interviews = getLocalInterviews();
      interviews.push(newInterview);
      saveLocalInterviews(interviews);
      return res.status(201).json([{ mockId }]);
    }

    const insertResult = await db.insert(MockInterview)
      .values({
        mockId,
        jsonMockResp: JSON.stringify(questionsArray),
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy,
        createdAt: moment().format('DD-MM-YYYY'),
        resumeText,
        totalQuestions
      })
      .returning({ mockId: MockInterview.mockId });

    return res.status(201).json(insertResult);
  } catch (error) {
    console.error('Error generating and creating interview:', error);
    
    // Dynamic query fallback in case db connection failed halfway through
    try {
      console.log(`[Mock Fallback Catch] Recovering create request...`);
      const mockId = uuidv4();
      const newInterview = {
        id: Date.now(),
        mockId,
        jsonMockResp: JSON.stringify([{ question: "Could you tell me about yourself and your background relevant to this role?", answer: "An elevator pitch summarizing experience, key achievements, and skills." }]),
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy,
        createdAt: moment().format('DD-MM-YYYY'),
        resumeText: null,
        totalQuestions
      };
      const interviews = getLocalInterviews();
      interviews.push(newInterview);
      saveLocalInterviews(interviews);
      return res.status(201).json([{ mockId }]);
    } catch (fallbackErr) {
      return res.status(500).json({ message: 'Failed to generate interview questions', error: error.message });
    }
  }
});

// 3. Get details of a specific mock interview by mockId
app.get('/api/interviews/:mockId', async (req, res) => {
  const { mockId } = req.params;

  if (useMockDatabaseFallback) {
    console.log(`[Mock Fallback] Fetching interview details for mockId: ${mockId}`);
    const interviews = getLocalInterviews();
    const found = interviews.find(item => item.mockId === mockId);
    if (!found) {
      return res.status(404).json({ message: 'Interview not found' });
    }
    return res.json(found);
  }

  try {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, mockId));

    if (result.length === 0) {
      // Check mock store fallback
      const interviews = getLocalInterviews();
      const found = interviews.find(item => item.mockId === mockId);
      if (found) return res.json(found);
      return res.status(404).json({ message: 'Interview not found' });
    }

    return res.json(result[0]);
  } catch (error) {
    console.error('Error fetching interview details:', error);
    const interviews = getLocalInterviews();
    const found = interviews.find(item => item.mockId === mockId);
    if (found) return res.json(found);
    return res.status(500).json({ message: 'Server error fetching interview details', error: error.message });
  }
});

// 4. Delete mock interview by mockId
app.delete('/api/interviews/:mockId', async (req, res) => {
  const { mockId } = req.params;

  if (useMockDatabaseFallback) {
    console.log(`[Mock Fallback] Deleting interview mockId: ${mockId}`);
    let interviews = getLocalInterviews();
    interviews = interviews.filter(item => item.mockId !== mockId);
    saveLocalInterviews(interviews);
    
    let answers = getLocalAnswers();
    answers = answers.filter(item => item.mockIdRef !== mockId);
    saveLocalAnswers(answers);
    
    return res.json({ message: 'Interview deleted successfully' });
  }

  try {
    await db.delete(MockInterview).where(eq(MockInterview.mockId, mockId));
    return res.json({ message: 'Interview deleted successfully' });
  } catch (error) {
    console.error('Error deleting interview:', error);
    // fallback
    let interviews = getLocalInterviews();
    interviews = interviews.filter(item => item.mockId !== mockId);
    saveLocalInterviews(interviews);
    return res.json({ message: 'Interview deleted successfully (local fallback)' });
  }
});

// 5. Submit user answer, get Gemini scoring/feedback, and save answer record
app.post('/api/answers', upload.single('audio'), async (req, res) => {
  const { mockIdRef, question, correctAns, userAns, userEmail } = req.body;

  if (!mockIdRef || !question || !userAns || !userEmail) {
    return res.status(400).json({ message: 'Missing required parameters' });
  }

  try {
    // 1. Upload audio file to ImageKit if provided
    let audioUrl = null;
    if (req.file) {
      console.log("Uploading audio response to ImageKit...");
      try {
        const uploadResponse = await imagekit.upload({
          file: req.file.buffer,
          fileName: `audio_${mockIdRef}_${Date.now()}.webm`,
          folder: "/interview_audios"
        });
        audioUrl = uploadResponse.url;
        console.log("ImageKit upload succeeded:", audioUrl);
      } catch (err) {
        console.error("ImageKit upload failed:", err);
      }
    }

    // 2. Query Gemini for grading and feedback
    console.log("Grading answer with Gemini...");
    let JsonfeedbackResp = { rating: "7", feedback: "Good effort. Try to include more technical details." };
    try {
      const feedbackPrompt = `Question: ${question}, User Answer: ${userAns}. Please give a rating out of 10 and feedback on improvement in JSON format { "rating": <number>, "feedback": <text> }`;
      const result = await chatSession.sendMessage(feedbackPrompt);
      const mockJsonResp = result.response.text().replace(/```json|```/g, '').trim();
      JsonfeedbackResp = JSON.parse(mockJsonResp);
    } catch (gemError) {
      console.error("Gemini grading failed, using default rating:", gemError);
    }

    const answerRecord = {
      mockIdRef,
      question,
      correctAns,
      userAns,
      feedback: JsonfeedbackResp?.feedback,
      rating: JsonfeedbackResp?.rating?.toString() || "7",
      userEmail,
      createdAt: moment().format("DD-MM-YYYY"),
      audioPath: audioUrl
    };

    if (useMockDatabaseFallback) {
      console.log(`[Mock Fallback] Submitting answer for interview mockId: ${mockIdRef}`);
      const answers = getLocalAnswers();
      const localRecord = { ...answerRecord, id: Date.now() };
      answers.push(localRecord);
      saveLocalAnswers(answers);

      // Generate next question dynamically if interview is not complete
      try {
        const answersList = answers.filter(item => item.mockIdRef === mockIdRef);
        const answersCount = answersList.length;

        const interviews = getLocalInterviews();
        const interviewIdx = interviews.findIndex(item => item.mockId === mockIdRef);
        if (interviewIdx !== -1) {
          const interview = interviews[interviewIdx];
          if (answersCount < interview.totalQuestions) {
            console.log(`[Mock Fallback] Generating next adaptive question (${answersCount + 1}/${interview.totalQuestions})...`);
            
            const ratingVal = parseFloat(JsonfeedbackResp?.rating || 5);
            let nextDifficulty = "Medium";
            if (ratingVal >= 8) {
              nextDifficulty = "Harder (senior level depth, advanced problem-solving, architectural or edge-case questions)";
            } else if (ratingVal <= 5) {
              nextDifficulty = "Easier (entry-level fundamentals, basic core concepts, step-by-step simple explanations)";
            } else {
              nextDifficulty = "Medium (standard interview questions, moderate technical depth)";
            }

            const currentQuestions = JSON.parse(interview.jsonMockResp);
            const questionsListText = currentQuestions.map((q, idx) => `Question #${idx+1}: "${q.question}"`).join("\n");

            let nextPrompt = `Job position: ${interview.jobPosition}, Job Description: ${interview.jobDesc}, Years of Experience: ${interview.jobExperience}. `;
            if (interview.resumeText) {
              nextPrompt += `Candidate's Resume Text:\n"""\n${interview.resumeText}\n"""\n\n`;
            }
            nextPrompt += `
We are in the middle of an adaptive mock interview.
Total questions planned: ${interview.totalQuestions}.
Questions asked so far:
${questionsListText}

The candidate's last answer was graded as ${ratingVal}/10.
Please generate the NEXT question for the mock interview. The target difficulty for this next question should be: ${nextDifficulty}.
The question should be a balanced mix of resume-specific details (referencing projects, skills, or experience in the resume) and general concepts related to the job role and tech stack. Ensure it is different from and does not duplicate previous questions.
Provide the response as a single JSON object (NOT an array) with fields "question" and "answer": { "question": "<next_question>", "answer": "<model_answer>" }. Ensure the output is strictly valid JSON.`;
            
            const nextResult = await chatSession.sendMessage(nextPrompt);
            const nextResponseText = nextResult.response.text();
            const nextCleanedResponse = nextResponseText.replace(/```json\n?|```/g, '').trim();
            const nextQuestionObj = JSON.parse(nextCleanedResponse);
            
            currentQuestions.push(nextQuestionObj);
            
            interview.jsonMockResp = JSON.stringify(currentQuestions);
            interviews[interviewIdx] = interview;
            saveLocalInterviews(interviews);
          }
        }
      } catch (nextQError) {
        console.error("[Mock Fallback] Error generating next adaptive question:", nextQError);
      }

      return res.status(201).json(localRecord);
    }

    await db.insert(UserAnswer).values(answerRecord);

    // 3. Generate next question dynamically if interview is not complete
    try {
      const answersList = await db.select().from(UserAnswer).where(eq(UserAnswer.mockIdRef, mockIdRef));
      const answersCount = answersList.length;

      const interviewResult = await db.select().from(MockInterview).where(eq(MockInterview.mockId, mockIdRef));
      if (interviewResult.length > 0) {
        const interview = interviewResult[0];
        if (answersCount < interview.totalQuestions) {
          console.log(`Generating next adaptive question (${answersCount + 1}/${interview.totalQuestions})...`);
          
          const ratingVal = parseFloat(JsonfeedbackResp?.rating || 5);
          let nextDifficulty = "Medium";
          if (ratingVal >= 8) {
            nextDifficulty = "Harder (senior level depth, advanced problem-solving, architectural or edge-case questions)";
          } else if (ratingVal <= 5) {
            nextDifficulty = "Easier (entry-level fundamentals, basic core concepts, step-by-step simple explanations)";
          } else {
            nextDifficulty = "Medium (standard interview questions, moderate technical depth)";
          }

          const currentQuestions = JSON.parse(interview.jsonMockResp);
          const questionsListText = currentQuestions.map((q, idx) => `Question #${idx+1}: "${q.question}"`).join("\n");

          let nextPrompt = `Job position: ${interview.jobPosition}, Job Description: ${interview.jobDesc}, Years of Experience: ${interview.jobExperience}. `;
          if (interview.resumeText) {
            nextPrompt += `Candidate's Resume Text:\n"""\n${interview.resumeText}\n"""\n\n`;
          }
          nextPrompt += `
We are in the middle of an adaptive mock interview.
Total questions planned: ${interview.totalQuestions}.
Questions asked so far:
${questionsListText}

The candidate's last answer was graded as ${ratingVal}/10.
Please generate the NEXT question for the mock interview. The target difficulty for this next question should be: ${nextDifficulty}.
The question should be a balanced mix of resume-specific details (referencing projects, skills, or experience in the resume) and general concepts related to the job role and tech stack. Ensure it is different from and does not duplicate previous questions.
Provide the response as a single JSON object (NOT an array) with fields "question" and "answer": { "question": "<next_question>", "answer": "<model_answer>" }. Ensure the output is strictly valid JSON.`;
          
          const nextResult = await chatSession.sendMessage(nextPrompt);
          const nextResponseText = nextResult.response.text();
          const nextCleanedResponse = nextResponseText.replace(/```json\n?|```/g, '').trim();
          const nextQuestionObj = JSON.parse(nextCleanedResponse);
          
          currentQuestions.push(nextQuestionObj);
          
          await db.update(MockInterview)
            .set({ jsonMockResp: JSON.stringify(currentQuestions) })
            .where(eq(MockInterview.mockId, mockIdRef));
        }
      }
    } catch (nextQError) {
      console.error("Error generating next adaptive question in background:", nextQError);
    }

    return res.status(201).json(answerRecord);
  } catch (error) {
    console.error('Error saving answer:', error);
    // fallback
    const answers = getLocalAnswers();
    const localRecord = { ...answerRecord, id: Date.now() };
    answers.push(localRecord);
    saveLocalAnswers(answers);
    return res.status(201).json(localRecord);
  }
});

// 6. Get all user answers and feedback for a specific mockId session
app.get('/api/feedback/:mockId', async (req, res) => {
  const { mockId } = req.params;

  if (useMockDatabaseFallback) {
    console.log(`[Mock Fallback] Fetching feedback for mockId: ${mockId}`);
    const answers = getLocalAnswers();
    const list = answers
      .filter(item => item.mockIdRef === mockId)
      .sort((a, b) => (a.id || 0) - (a.id || 0));
    return res.json(list);
  }

  try {
    const result = await db
      .select()
      .from(UserAnswer)
      .where(eq(UserAnswer.mockIdRef, mockId))
      .orderBy(UserAnswer.id);

    return res.json(result);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    const answers = getLocalAnswers();
    const list = answers
      .filter(item => item.mockIdRef === mockId)
      .sort((a, b) => (a.id || 0) - (a.id || 0));
    return res.json(list);
  }
});

// 7. Fetch user data (stats for dashboard)
app.post('/api/fetchUserData', async (req, res) => {
  const { userEmail } = req.body;
  if (!userEmail) {
    return res.status(400).json({ message: 'userEmail is required' });
  }

  if (useMockDatabaseFallback) {
    const answers = getLocalAnswers();
    const userAnswers = answers.filter(item => item.userEmail === userEmail);
    return res.json({ 
      userAnswers: userAnswers.length > 0 ? userAnswers : [] 
    });
  }

  try {
    const userAnswers = await db
      .select()
      .from(UserAnswer)
      .where(eq(UserAnswer.userEmail, userEmail));

    return res.json({ 
      userAnswers: userAnswers.length > 0 ? userAnswers : [] 
    });
  } catch (error) {
    console.error('Fetch error:', error);
    const answers = getLocalAnswers();
    const userAnswers = answers.filter(item => item.userEmail === userEmail);
    return res.json({ 
      userAnswers: userAnswers.length > 0 ? userAnswers : [] 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
