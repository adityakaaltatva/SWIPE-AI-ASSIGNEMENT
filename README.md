SWIPE — AI-Powered Interview Assistant

SWIPE is an AI-powered interview assistant built as part of the Swipe Internship Assignment.

The app is designed to streamline technical interviews for full-stack (React/Node) candidates. It provides two synchronized views:

👤 Interviewee (Chat)

Candidate uploads a resume (PDF/DOCX).

The system automatically extracts Name, Email, Phone.

If details are missing, the chatbot collects them before the interview starts.

A timed interview begins:

6 questions (2 Easy → 2 Medium → 2 Hard).

Each question has its own timer (20s, 60s, 120s).

Answers auto-submit when time runs out.

After completion, the AI calculates a final score and generates a short candidate summary.

If interrupted, the candidate can resume with a “Welcome Back” modal.

🧑‍💼 Interviewer (Dashboard)

Displays a list of all candidates, ordered by score.

Each candidate’s profile, chat history, scores, and AI summary can be viewed.

Includes search and sort functionality.

Acts as a single place for the interviewer to review all performance data.

🔒 Authentication

Basic login for now:

Username: admin

Password: admin

Allows secure access to the dashboard.

💾 Persistence

All progress (timers, answers, candidate data) is saved locally.

Closing or refreshing the browser restores everything seamlessly.

🎯 Goal

SWIPE demonstrates how AI can be used to:

Automate candidate evaluation.

Standardize interviews with structured difficulty levels.

Provide interviewers with clear, data-backed summaries.

Ensure continuity with resume upload + local persistence.
