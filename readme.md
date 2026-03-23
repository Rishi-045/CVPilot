# 🚀 AI Resume Analyzer Backend

Backend service for an AI-powered platform that analyzes resumes against job descriptions, optimizes them for ATS (Applicant Tracking Systems), and generates interview questions.

---

## 📌 Features

- 📄 Upload & parse resumes (PDF/DOCX)
- 🧠 Analyze resume vs job description using AI
- 🎯 Generate ATS-friendly suggestions
- 📝 Create tailored interview questions
- 🔐 User authentication (JWT-based)
- 📊 Store user data & analysis history

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (for file uploads)
- Gemini API / LLM

---

## 📁 Project Structure
backend/  
│── src/  
│ ├── config/ # DB & environment config  
│ ├── controllers/ # Business logic  
│ ├── models/ # Mongoose schemas  
│ ├── routes/ # API routes  
│ ├── middlewares/ # Auth, error handling  
│ ├── services/ # AI integration logic  
│ └── utils/ # Helper functions  
│  
│── uploads/ # Uploaded resumes  
│── .env  
│── server.js  
│── package.json  

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
- git clone https://github.com/your-username/your-repo-name.git
- cd backend

### 2️⃣ Install Dependencies
- npm install

### 3️⃣ Setup environment variables
- PORT=5000
- MONGO_URL=your_mongodb_connection
- JWT_SECRET=your_secret_key
- GEMINI_API_KEY=your_openai_key
- CLIENT_URL=http://localhost:5173

### 🚀 Run the Server
- npm run dev
