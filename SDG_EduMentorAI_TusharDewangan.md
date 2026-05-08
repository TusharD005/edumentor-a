# SDG 4: Quality Education — EduMentor AI
### AI-Powered Personalized Learning Platform
#### Artificial Intelligence Final Project — Capstone Submission

**Student Name:** Tushar Dewangan  
**GitHub Repository:** [https://github.com/TusharD005/edumentor-a](https://github.com/TusharD005/edumentor-a)  
**Live Demo:** Open `index.html` in any modern browser  
**Date:** May 2026

---

## Table of Contents
1. [Selected SDG and Reason for Selection](#1-selected-sdg-and-reason-for-selection)
2. [Problem Statement](#2-problem-statement)
3. [Project Objective](#3-project-objective)
4. [Proposed Solution](#4-proposed-solution)
5. [Project Features](#5-project-features)
6. [Technology Stack](#6-technology-stack)
7. [Application Screenshots](#7-application-screenshots)
8. [Open Source Repository](#8-open-source-repository)
9. [Future Scope](#9-future-scope)

---

## 1. Selected SDG and Reason for Selection

### Selected SDG: Goal 4 — Quality Education

**What SDG 4 focuses on:**  
United Nations Sustainable Development Goal 4 aims to *"Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all"* by 2030. It addresses access to education at all levels, the quality of education provided, and the availability of trained teachers and adequate facilities.

**Why this issue is important:**  
Education is the foundation of individual empowerment and societal progress. Without quality education, poverty cycles continue, economic inequality widens, and communities are unable to develop sustainable solutions to their challenges. Despite progress, major disparities persist globally:

- **617 million children** worldwide lack minimum proficiency in reading and mathematics (UNESCO, 2023)
- **244 million children** between ages 6–18 are out of school globally
- Less than **40%** of girls in Sub-Saharan Africa complete lower secondary school
- The COVID-19 pandemic caused the **largest disruption to education in history**, affecting 1.6 billion learners

Quality education is not just about access — it's about ensuring that every student receives **personalized, effective instruction** that helps them understand and retain knowledge. Traditional one-size-fits-all classroom models fail many students, and private tutoring is expensive and inaccessible to the vast majority of learners worldwide.

**Why I chose this SDG:**  
As a student myself, I understand the challenges of learning without adequate support. Many students struggle silently because they don't have access to a personal tutor who can explain concepts in a way they understand. With the rapid advancement of AI technology, particularly Large Language Models (LLMs) like Google Gemini, we now have the ability to provide **free, personalized, 24/7 tutoring** to any student with internet access. This is a powerful opportunity to directly address SDG 4.

---

## 2. Problem Statement

### What is the problem?
Millions of students globally lack access to **personalized, quality tutoring**. Traditional education follows a rigid, one-size-fits-all approach where a single teacher must cater to an entire classroom of students with varying learning speeds, styles, and comprehension levels. Students who need extra help are left behind, while those who learn faster are not adequately challenged.

### Where does this problem exist?
This problem exists **everywhere** — from developing nations where teacher-to-student ratios can exceed 1:80, to developed countries where private tutoring costs $40-100 per hour, making it a privilege for wealthy families. The issue is particularly severe in:

- **Rural and remote areas** with limited educational infrastructure
- **Low-income communities** where families cannot afford supplementary education
- **Post-pandemic learning environments** where students have accumulated significant learning gaps
- **Self-learners and adult learners** who don't have formal institutional support

### Who is affected?
- **Students (K-12 and higher education)** who struggle with concepts and have no one to ask
- **Parents** who cannot afford private tutoring for their children
- **Teachers** who are overburdened and cannot give individual attention to every student
- **Self-taught learners** who lack structured guidance and feedback mechanisms
- **Students in developing countries** where access to qualified teachers is limited

### Why is it serious?
- Students who fall behind early in their education rarely catch up, creating a **cumulative learning deficit**
- Poor educational outcomes lead to **limited career opportunities** and perpetuate poverty cycles
- The **global learning crisis** threatens economic growth — the World Bank estimates that learning poverty could cost countries up to **$10 trillion in future earnings**
- Without personalized support, students lose motivation, develop **negative attitudes toward learning**, and drop out of school

### What could happen if it is not solved?
If this problem is not addressed:
- The gap between well-resourced and under-resourced students will continue to **widen exponentially**
- Millions of potential scientists, engineers, and innovators will never realize their capabilities
- Countries will fail to meet their SDG 4 targets by 2030
- The **digital divide** will deepen as technology-enabled learning becomes standard but remains inaccessible to many

---

## 3. Project Objective

The objective of **EduMentor AI** is to provide a **free, AI-powered personalized learning platform** that acts as an intelligent tutor for students of all levels. The platform leverages Google's Gemini AI to:

1. **Provide instant, personalized explanations** — Students can ask any academic question and receive clear, detailed answers tailored to their level of understanding
2. **Generate adaptive quizzes** — AI creates customized multiple-choice quizzes on any topic at varying difficulty levels, helping students test and reinforce their knowledge
3. **Recommend curated learning resources** — The platform suggests the best videos, articles, courses, and exercises from reputable educational platforms
4. **Track learning progress** — Visual analytics, charts, streaks, and achievements help students stay motivated and understand their growth
5. **Make learning accessible** — The entire platform runs in a web browser with no installation required, making it accessible to anyone with internet access

**In essence, EduMentor AI democratizes access to quality tutoring by making AI-powered personalized education free and available to every student, everywhere.**

---

## 4. Proposed Solution

### What is EduMentor AI?
EduMentor AI is a **web-based AI learning platform** consisting of 6 interconnected pages, each serving a specific educational purpose. The platform uses Google's Gemini 2.0 Flash AI model to provide intelligent tutoring, quiz generation, and resource recommendation capabilities.

### How does the system work?

The system operates through the following workflow:

```
Student visits EduMentor AI
        ↓
Selects a subject/topic of interest
        ↓
┌──────────────────────────────────┐
│  Option 1: AI Chatbot Tutor     │ → Ask questions → Gemini AI responds
│  Option 2: AI Quiz Generator    │ → Select topic + difficulty → AI generates quiz
│  Option 3: Resource Finder      │ → Search topic → AI recommends resources
└──────────────────────────────────┘
        ↓
Progress is tracked and stored locally
        ↓
Dashboard shows stats, streaks, and achievements
```

### How it helps solve the problem:
- **24/7 Availability** — Unlike human tutors, the AI is available anytime
- **Zero Cost** — The platform is completely free to use
- **Personalized** — Each student gets unique responses based on their questions
- **Multi-Subject** — Covers Mathematics, Science, Physics, Chemistry, Biology, Computer Science, English, History, and more
- **Self-Assessment** — AI-generated quizzes help students identify knowledge gaps
- **Motivation** — Streaks, achievements, and progress tracking keep students engaged

### Who will use the application?
- **School students (grades 6–12)** who need help understanding concepts
- **College/university students** seeking explanations on complex topics
- **Self-learners** teaching themselves new subjects
- **Teachers** who want to generate quiz questions for their students
- **Parents** looking for a free educational tool for their children

---

## 5. Project Features

### 5.1 Landing Page / Homepage
The landing page introduces EduMentor AI with an animated hero section, SDG 4 information cards explaining the problem, solution, and impact, and a features showcase. It includes a clear call-to-action guiding users to start their learning journey.

### 5.2 AI Chatbot Tutor
The core feature of the platform. Students can select from 9 academic subjects (Mathematics, Science, English, History, Computer Science, Physics, Chemistry, Biology, General) and ask any question. The AI provides detailed, educational explanations with examples, analogies, and formatted responses. Chat history is preserved, and students can start multiple chat sessions on different topics.

### 5.3 AI Quiz Generator
Students enter a topic, select a difficulty level (Easy, Medium, Hard), and choose the number of questions (3, 5, or 10). The AI generates unique multiple-choice questions with four options each. After answering, students see immediate feedback with correct/wrong indicators and explanations. A score summary with percentage is shown at the end, with confetti animation for good performance.

### 5.4 Learning Resources
Students can search for any topic, and the AI recommends 6 curated learning resources including videos, articles, exercises, and courses from platforms like Khan Academy, Coursera, YouTube, and MIT OpenCourseWare. Resources can be filtered by type and bookmarked for later access.

### 5.5 Progress Dashboard
A comprehensive dashboard showing:
- **Stats Cards** — Total chat sessions, quizzes taken, accuracy percentage, and learning streak
- **Quick Actions** — One-click access to all major features
- **Activity Feed** — Recent learning activities with timestamps
- **Achievements** — Badges for milestones (first chat, quiz streaks, perfect scores)
- **Learning Tips** — Educational study techniques

### 5.6 Progress Analytics
Detailed analytics page with:
- **Quiz Score Trends** — Line chart showing score progression over time (Chart.js)
- **Subject Performance** — Bar chart comparing performance across subjects
- **Streak Calendar** — 28-day calendar showing daily learning activity
- **Achievements Grid** — Visual display of earned and locked badges
- **Data Export/Import** — Download or clear learning data

### 5.7 Dark/Light Mode
A premium theme toggle that switches between dark mode (default) and light mode, with smooth CSS transitions and persistent preference storage.

---

## 6. Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **HTML5** | - | Semantic page structure and content |
| **CSS3** | - | Styling, animations, glassmorphism, responsive design |
| **JavaScript (ES6+)** | - | Application logic, DOM manipulation, API integration |
| **Google Gemini AI** | 2.0 Flash | AI chatbot, quiz generation, resource recommendations |
| **Chart.js** | 4.4.4 (CDN) | Interactive data visualization for progress analytics |
| **Google Fonts** | Inter, JetBrains Mono | Typography |
| **LocalStorage API** | - | Client-side data persistence (no backend needed) |
| **Git & GitHub** | - | Version control and source code hosting |

### AI / NLP Technology:
- **Generative AI:** Google Gemini 2.0 Flash API (free tier)
- **System Prompts:** Custom-engineered prompts for tutor mode, quiz generation mode, and resource recommendation mode
- **Response Parsing:** JSON parsing for structured quiz and resource data

### Architecture:
- **Pure client-side** — No backend server required
- **Static site** — Can be hosted on GitHub Pages, Netlify, or any static hosting
- **Modular code** — Separated into 7 JS files and 7 CSS files for maintainability

---

## 7. Application Screenshots

### 7.1 Landing Page (Dark Mode)
The hero section features an animated gradient background with floating particle effects, the SDG 4 badge, gradient text highlighting "AI-Powered", call-to-action buttons, and feature icons.

![Landing Page](screenshots/01_landing.png)

### 7.2 Dashboard
The main dashboard showing the welcome banner, personalization setup, stats cards (Chat Sessions, Quizzes Taken, Accuracy, Day Streak), quick action cards, and learning tips.

![Dashboard](screenshots/02_dashboard.png)

### 7.3 AI Chatbot Tutor
The chat interface with a left sidebar containing the "New Chat" button, subject selector pills (9 subjects), and chat history. The main area shows the welcome message, suggestion chips, and the message input area.

![AI Chatbot Tutor](screenshots/03_chat.png)

### 7.4 AI Quiz Generator
The quiz setup form with subject dropdown, topic input field, difficulty selector (Easy/Medium/Hard), and question count selector. Below it shows the quiz history section.

![AI Quiz Generator](screenshots/04_quiz.png)

### 7.5 Learning Resources
The resource search interface with a search bar, filter pills (All, Videos, Articles, Exercises, Courses), and the bookmarks section.

![Learning Resources](screenshots/05_resources.png)

### 7.6 Progress Tracking
The progress analytics page showing overview stats cards, Quiz Score Trends chart area, Subject Performance bars, Learning Streak calendar, and Achievements grid.

![Progress Tracking](screenshots/06_progress.png)

### 7.7 Dark/Light Mode Toggle
The application supports both dark and light themes with smooth transitions, demonstrating responsive theming.

![Light Mode](screenshots/07_lightmode.png)

---

## 8. Open Source Repository

**GitHub Repository:** [https://github.com/TusharD005/edumentor-a](https://github.com/TusharD005/edumentor-a)

The repository contains:
- ✅ Complete source code (22 files, ~95KB)
- ✅ README.md with setup instructions
- ✅ .gitignore for clean version control
- ✅ All HTML, CSS, and JavaScript files
- ✅ Application screenshots

### How to Run:
1. Clone the repository: `git clone https://github.com/TusharD005/edumentor-a.git`
2. Open `index.html` in any modern web browser
3. The Gemini API key is pre-configured — the app works immediately
4. No installation, no npm, no build tools required

---

## 9. Future Scope

EduMentor AI has significant potential for future enhancement:

### Short-term Improvements
1. **Voice Interface** — Add speech-to-text and text-to-speech capabilities for hands-free learning, making the platform accessible to visually impaired students
2. **Multi-language Support** — Translate the interface and AI responses into Hindi, Spanish, French, and other languages to serve non-English speaking students
3. **Offline Mode** — Implement service workers and on-device AI models to enable learning without internet connectivity

### Medium-term Enhancements
4. **Mobile Application** — Develop native Android and iOS applications using React Native or Flutter for better mobile experience
5. **Collaborative Learning** — Add study groups, shared notes, peer discussions, and collaborative quiz competitions
6. **Teacher Dashboard** — Create a separate interface for teachers to assign topics, create custom quizzes, and monitor student progress
7. **Adaptive Learning Paths** — Use ML algorithms to analyze student performance patterns and automatically suggest optimal learning sequences

### Long-term Vision
8. **LMS Integration** — Connect with Learning Management Systems like Moodle, Google Classroom, and Canvas for seamless institutional adoption
9. **Advanced Analytics** — Implement predictive models that identify at-risk students before they fall behind, enabling early intervention
10. **AR/VR Learning** — Integrate augmented and virtual reality experiences for immersive learning in subjects like science, geography, and history
11. **Blockchain Certificates** — Issue verifiable digital certificates for completed learning milestones
12. **Gamification Engine** — Full leaderboards, XP system, daily challenges, and multiplayer quiz competitions to maximize engagement

### Scalability
The platform's architecture (pure client-side with API integration) makes it inherently scalable. By migrating to a serverless backend (Firebase/Supabase), it could serve millions of students simultaneously while maintaining zero infrastructure costs through free-tier cloud services.

---

## Conclusion

**EduMentor AI** demonstrates how Artificial Intelligence can be leveraged to address one of humanity's most pressing challenges — equitable access to quality education. By combining the power of Google's Gemini AI with a modern, user-friendly web interface, this platform provides **free, personalized tutoring** that adapts to each student's needs.

The project directly contributes to **UN SDG 4: Quality Education** by:
- ✅ Making quality tutoring **accessible** to all students regardless of economic status
- ✅ Providing **personalized** learning experiences through AI
- ✅ Enabling **self-assessment** through adaptive quizzes
- ✅ Recommending **curated resources** for deeper learning
- ✅ Tracking **progress** to maintain motivation and accountability

With future enhancements in mobile access, multi-language support, and institutional integration, EduMentor AI has the potential to positively impact millions of learners worldwide.

---

*SDG_EduMentorAI_TusharDewangan — Submitted May 2026*
