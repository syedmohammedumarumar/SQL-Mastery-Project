# 🎓 PlacementHub — Complete Live Presentation Script
### Word-for-word script for your live demo presentation

> **Legend:**
> - 🖱️ = Action to do on screen (click/navigate/type)
> - 🗣️ = Exactly what to say out loud
> - ⏱️ = Approximate time for that section

---

## ✅ BEFORE YOU START — Pre-Launch Checklist

> Do this BEFORE the presentation begins (5 mins early):

```text
1. Start MySQL server (port 3306, database: placementhub_db)
2. cd placementhub-backend  → mvn spring-boot:run   (wait for "Started PlacementHubApplication")
3. cd placementhub-admin    → npm run dev            (opens on http://localhost:5174)
4. cd placementhub-frontend → npm run dev           (opens on http://localhost:5173)
5. Open Postman with Login request (POST http://localhost:8080/api/auth/login) pre-filled
6. Open browser tabs: 
   - Tab 1: http://localhost:8080/swagger-ui/index.html (Swagger UI)
   - Tab 2: http://localhost:5174 (Admin Console)
   - Tab 3: http://localhost:5173 (Student Portal)
7. Have test student and admin accounts already created in the DB
```

---

## 🟣 SECTION 1 — Project Introduction ⏱️ 2 mins

> *Stand in front of the screen. Start talking before touching the mouse.*

---

🗣️ **Say exactly this:**

> "Good [morning/afternoon] everyone. Today I am excited to present **PlacementHub** — an enterprise-grade Campus Placement Management Platform that we designed and built from the ground up.
>
> In most colleges today, placement management is fragmented. Students struggle to keep track of upcoming company drives, eligibility criteria, preparation roadmaps, and their overall placement readiness. On the other hand, Placement Officers lack a unified platform to manage student records, drive announcements, analytics, and interview logs.
>
> We built PlacementHub to bridge this gap completely.
>
> PlacementHub consists of **three fully integrated applications**:
>
> 1. **Student Portal**: A modern web application for students to track placement opportunities, complete profile details, practice timed mock tests, follow structured roadmaps, calculate readiness scores, and share interview experiences.
> 2. **Admin Console**: A comprehensive dashboard for Placement Officers and Admins to manage student data, post company drives, configure readiness scoring rules, approve interview experiences, and export placement reports.
> 3. **Spring Boot Backend**: A robust REST API engine built with Java 21 and Spring Boot 3, providing role-based security, database persistence with MySQL, Cloudinary file uploads, and automated email notifications.
>
> I will start our live demonstration by showcasing the backend architecture and APIs, followed by the Admin Console, and concluding with the Student Portal."

---

## 🔵 SECTION 2 — Backend: Spring Boot & Architecture ⏱️ 5 mins

---

### 🖱️ Step 1: Open the Health Check Endpoint

🖱️ Open browser → navigate to `http://localhost:8080/actuator/health`

🗣️ **Say:**

> "To prove that our backend server is live, I've opened the Spring Boot Actuator health endpoint at `/actuator/health`. As you can see, it returns `status: UP`.
>
> The backend is built using **Java 21 LTS** and **Spring Boot 3.4**, connected to a **MySQL 8.0** relational database. In production environment deployments, health checks like this are monitored by container orchestrators like Docker and Kubernetes."

---

### 🖱️ Step 2: Open Swagger UI Documentation

🖱️ Navigate to `http://localhost:8080/swagger-ui/index.html`

🗣️ **Say:**

> "Next, I'm opening our **Swagger UI console**, auto-generated via Springdoc OpenAPI v3. Every single REST API endpoint built into the platform is documented here interactively.
>
> Anyone on the engineering or QA team can read the endpoint contracts, view sample request/response payloads, and execute live API calls right from the browser."

🖱️ Scroll down slowly through the Swagger tag sections

🗣️ **Say:**

> "Our backend is architected into **13 modular domain packages**:
>
> - **Auth Module**: Registration, JWT login, forgot password, and reset password flows.
> - **Student Module**: Student profile management, paginated listings, search, and department filtering.
> - **Company Module**: Placement drive listings, eligibility criteria validation, and hiring process steps.
> - **Roadmaps & Mock Tests Module**: Learning tracks, topic progress tracking, and timed quiz evaluations.
> - **Interview Experience Module**: Student-submitted interview logs and moderation endpoints.
> - **Calendar Module**: Campus placement events and drive deadline schedulers.
> - **Readiness AI Module**: Multi-pillar student readiness score algorithm engine.
> - **Discussion Forum Module**: Community Q&A, answer threads, and upvoting endpoints.
> - **Dashboard Module**: KPI statistics calculation for student and admin portals.
> - **Reports Module**: Department-wise and company-wise placement analytics generators.
> - **Notification Module**: In-app alert badges and Spring Boot Starter Mail integration.
> - **Settings Module**: System-wide configuration and score weightage tuners.
>
> That gives us a complete suite of **13 production-grade API modules**."

---

### 🖱️ Step 3: Demonstrate Security & JWT Token in Postman

🖱️ Switch to Postman → select `POST /api/auth/login` → click **Send**

🗣️ **Say:**

> "Security is a core pillar of PlacementHub. We implemented **Spring Security 6 with stateless JWT (JSON Web Token) authentication**.
>
> In Postman, I've just sent a login request to `/api/auth/login`. Notice the response: it returns a `Bearer` access token. 
>
> This signed token contains encoded user claims such as User ID and assigned Roles (`ROLE_STUDENT` or `ROLE_ADMIN`). For all secured endpoints, our custom `JwtAuthenticationFilter` intercepts incoming HTTP requests, validates the signature, and sets the Security Context before allowing access.
>
> Passwords are encrypted using **BCrypt Password Encoding** before storing in MySQL — plain text passwords are never stored anywhere.
>
> We also integrated **Spring Boot Mail with Thymeleaf HTML templates** for account welcome emails and password reset links."

---

### 🗣️ Mention Key Backend Technical Practices

🗣️ **Say:**

> "Additional technical highlights on the backend include:
> - **Spring Data JPA & Hibernate**: Object-relational mapping without writing manual SQL queries.
> - **GlobalExceptionHandler**: `@RestControllerAdvice` that catches custom exceptions (`ResourceNotFoundException`, `BadRequestException`) and formats them into uniform JSON responses.
> - **Cloudinary SDK**: Direct cloud storage integration for uploading and serving student PDF resumes.
> - **MapStruct**: Zero-boilerplate DTO to Entity mapper.
> - **Lombok**: Eliminates getters, setters, and constructors.
> - **JPA Auditing**: Automatically populates `createdAt`, `updatedAt`, `createdBy`, and `lastModifiedBy` fields across all tables."

---

## 🟢 SECTION 3 — Admin Console: placementhub-admin ⏱️ 10 mins

---

### 🖱️ Step 1: Open Admin Console & Login

🖱️ Switch browser to `http://localhost:5174`

🗣️ **Say:**

> "Now let us switch to the **Admin Console**. This is a dedicated React 19 single-page application tailored for Placement Officers and College Administrators.
>
> It features a sleek **Dark Glassmorphism aesthetic** built using Vanilla CSS tokens, glass panels, and CSS variables."

🖱️ Enter admin credentials → Click **Login**

🗣️ **Say:**

> "Upon login, the admin JWT token is saved in React Context and LocalStorage, securing all subsequent API communications."

---

### 🖱️ Step 2: Admin Dashboard Overview

🖱️ Show the Dashboard page (`/dashboard`)

🗣️ **Say:**

> "This is the **Admin Dashboard** — the central command hub.
>
> At the top, we have the **Welcome Banner** with quick action triggers for 'New Drive' and 'Export Data'.
>
> Below that are four **Key Metric Stat Cards**:
> 1. **Total Registered Students**: Currently tracking 1,240 students (+12.4% vs last batch).
> 2. **Active Campus Drives**: 24 active recruitment drives running.
> 3. **Highest Package Offered**: ₹44.5 LPA offered by Amazon.
> 4. **Placement Rate**: 78.5% overall placement completion rate.
>
> Next, we have **interactive data visualization charts**:
> - **Department Placement Chart**: Bar graph breaking down placement percentages across CSE, ISE, ECE, EEE, and Mechanical.
> - **Placement Status Donut Chart**: Visual distribution of Placed, In Process, and Unplaced students.
>
> Below the charts, you can see the **Active & Upcoming Placement Drives list** (Google, Microsoft, Amazon, Goldman Sachs) with role details, CTC, application deadline dates, and status badges (`Active`, `Upcoming`, `Closing Soon`).
>
> Alongside it is the **Monthly Recruitment Trends chart**, a **Live Recent Activity Feed**, and **Admin Quick Actions** to navigate directly to student management, drive creation, or learning modules."

---

### 🖱️ Step 3: Student Management Module

🖱️ Click on **Students** in the sidebar (`/students`)

🗣️ **Say:**

> "Next is the **Student Management Module**.
>
> This data table lists all registered students across departments. The officer can:
> - **Search** in real-time by student Name or USN.
> - **Filter** by Department (CSE, ISE, ECE, etc.), CGPA range, Batch year, or Placement Status (`Placed`, `In Process`, `Unplaced`).
> - **Pagination**: Clean paginated navigation with configurable rows per page.
>
> Clicking on any student opens their **Student Details View**, displaying their full academic record, skill tags, resume PDF link, and contact details.
>
> Officers can update placement status, edit student details, or perform soft deletions."

---

### 🖱️ Step 4: Company & Drive Management

🖱️ Click on **Companies** in the sidebar (`/companies`)

🗣️ **Say:**

> "Here in **Company & Drive Management**, placement officers control the complete hiring drive lifecycle.
>
> The main view shows all company drives formatted as cards with company logos, roles, CTC packages, company type (`Product` vs `Service`), and status badges.
>
> Officers can click **Add Company Drive** to open a comprehensive drive creation form. Let us view an existing company detail."

🖱️ Click on **Google** or any company card

🗣️ **Say:**

> "Inside the **Company Detail Page**, we have:
> - **Drive Overview**: Job description, role title, package CTC, job location, and official website link.
> - **Eligibility Criteria Card**: Minimum CGPA required, maximum allowed backlogs, eligible target branches, and batch years. This criteria is automatically enforced by the backend when students attempt to apply.
> - **Hiring Process Steps**: Round 1 Online Assessment, Round 2 Technical Interview, Round 3 System Design, Round 4 HR.
> - **Applicants Tab**: List of all students who have applied for this drive."

---

### 🖱️ Step 5: Learning Management (LMS)

🖱️ Click on **Learning** in the sidebar (`/learning`)

🗣️ **Say:**

> "The **Learning LMS Module** allows admins to curate student preparation content.
>
> Admins can create and edit **Learning Roadmaps** (DSA, System Design, Aptitude), add topics, attach video links, upload reference guides, and configure **Timed Mock Tests** with multiple-choice questions, answer keys, and passing thresholds."

---

### 🖱️ Step 6: Interview Experience Moderation

🖱️ Click on **Interview** in the sidebar (`/interview`)

🗣️ **Say:**

> "In **Interview Experience Moderation**, when students submit their interview experiences after completing drive rounds, submissions appear here for admin review.
>
> Admins review the interview summary and round breakdown, then click **Approve** or **Reject**. Only approved experiences become published and visible to the student community."

---

### 🖱️ Step 7: Placement Calendar

🖱️ Click on **Calendar** in the sidebar (`/calendar`)

🗣️ **Say:**

> "The **Placement Calendar** provides a monthly grid view of all campus events.
>
> Admins can schedule new events by selecting an event type (`Company Drive`, `Technical Interview`, `Application Deadline`, or `Pre-Placement Talk`), setting dates, venue, target batches, and eligible branches. Events automatically sync to eligible student calendars."

---

### 🖱️ Step 8: Reports & Analytics (CSV Export)

🖱️ Click on **Reports** in the sidebar (`/reports`)

🗣️ **Say:**

> "The **Reports & Analytics Module** provides comprehensive reporting for management review:
> - **Department-wise Reports**: Placement ratios, highest/average packages per branch.
> - **Company Hiring Reports**: Breakdown of students hired per recruiting partner.
> - **CSV Data Exporter**: With a single click on 'Export CSV', tabular report data is formatted and downloaded for offline Excel analysis."

---

### 🖱️ Step 9: Readiness Score Rules Config

🖱️ Click on **Readiness** in the sidebar (`/readiness`)

🗣️ **Say:**

> "In **Readiness Rules**, administrators can fine-tune the weightages used by our AI Readiness Engine:
> - CGPA Weightage (e.g., 25%)
> - Coding & Problem Solving Progress (25%)
> - Mock Test Scores (25%)
> - Resume ATS Score (25%)
>
> Adjusting these rules recalculates placement readiness percentages across the entire student population dynamically."

---

### 🖱️ Step 10: Settings & UI Component Architecture

🖱️ Click on **Settings** in the sidebar (`/settings`)

🗣️ **Say:**

> "The **Settings Module** manages system-wide variables, role mappings, and platform flags.
>
> Notice that throughout the Admin Console, we have built modular reusable UI components:
> - Custom **Toast Notification Provider** for real-time success/error alerts.
> - Custom **Modal Dialogs** for confirmation workflows.
> - **DataTable** component with dynamic sorting, filtering, and pagination.
> - **Glassmorphism design system** implemented entirely using Vanilla CSS variables without heavy third-party CSS framework dependencies."

---

## 🟡 SECTION 4 — Student Portal: placementhub-frontend ⏱️ 10 mins

---

### 🖱️ Step 1: Switch to Student Portal & Auth Flow

🖱️ Switch browser tab to `http://localhost:5173`

🗣️ **Say:**

> "Now let us transition to the **Student Portal** — the dedicated client web app for students.
>
> The authentication flow includes:
> - **Register Page**: Student sign-up with real-time field validations.
> - **Login Page**: JWT token retrieval and automated context setup.
> - **Forgot & Reset Password**: Tokenized email recovery flow."

🖱️ Log in as a student

---

### 🖱️ Step 2: Profile Setup Wizard

🖱️ Navigate to `/profile-setup` (or view profile page)

🗣️ **Say:**

> "Upon first login, students complete their **Profile Setup**.
>
> They enter their USN, Department, Batch, CGPA, Backlog count, Phone, and utilize our interactive **SkillEditor** component to add and remove technical skill tags dynamically. This profile data forms the baseline input for readiness scoring and drive eligibility checking."

---

### 🖱️ Step 3: Student Dashboard

🖱️ Navigate to Dashboard (`/dashboard`)

🗣️ **Say:**

> "This is the **Student Dashboard**.
>
> Key sections include:
> - **Welcome Banner**: Personal greeting with status updates.
> - **Readiness Score Card**: Displays current readiness percentage with a completion checklist.
> - **Quick Actions Grid**: Quick navigation cards to Companies, Calendar, Roadmaps, Mock Tests, Discussions, and Resume Analysis.
> - **Progress Line Chart**: Visualizes weekly preparation growth.
> - **Recent Activity Timeline**: Shows completed topics, mock test attempts, and drive applications.
> - **Notifications & Alert Cards**: Color-coded alerts for approaching application deadlines.
> - **Skeleton Loading UI**: Custom skeleton cards render while fetching API data to eliminate layout shifts."

---

### 🖱️ Step 4: Company Placement Drives & Eligibility Engine

🖱️ Click on **Companies** in navigation (`/companies`)

🗣️ **Say:**

> "The **Companies Page** lists all campus recruitment drives.
>
> Students can search by company name and filter by package CTC, company type (`Product` vs `Service`), and branch eligibility. Let us click on a company drive."

🖱️ Click on a company card (e.g., Google or Microsoft)

🗣️ **Say:**

> "On the **Company Detail Page**:
> - Full job description, role, CTC package, and hiring process rounds are displayed.
> - When the student clicks **Apply Now**, our frontend and backend eligibility engines validate the student's profile (CGPA, backlogs, branch) against the drive requirements. If ineligible, a clear notification displays the exact reason. If eligible, the application is registered instantly.
> - **Company Tip Modal**: Clicking 'View Tips' opens targeted interview guidance specific to that company's hiring style."

---

### 🖱️ Step 5: Placement Calendar

🖱️ Click on **Calendar** in navigation (`/calendar`)

🗣️ **Say:**

> "The **Placement Calendar** displays a full monthly interactive calendar view.
>
> Events are color-coded:
> - **Blue**: Company Placement Drives
> - **Orange**: Technical & HR Interviews
> - **Red**: Application Deadlines
> - **Green**: Pre-placement talks & Workshops
>
> Clicking any calendar event reveals a detailed modal with venue, timing, and eligibility specs."

---

### 🖱️ Step 6: Placement Preparation & Roadmaps Hub ⭐ (Detailed Script)

🖱️ Click on **Roadmaps** in navigation (`/roadmaps`)

🗣️ **Say:**

> "This is the **Placement Preparation & Roadmaps Hub** — a comprehensive LMS built directly into PlacementHub.
>
> At the top, the **Readiness Index card** displays the student's overall topic completion percentage and total topics completed.
>
> The hub is organized into **five interactive tabs**. Let us explore each one."

---

#### 📌 Tab 1: Beginner Roadmap

🖱️ Click on **Beginner Roadmap** tab

🗣️ **Say:**

> "The **Beginner Roadmap** tab provides a structured, step-by-step learning path designed to take students from foundational concepts to interview readiness.
>
> Content is structured into chronological **Milestones** (e.g., Milestone 1: Programming Fundamentals, Milestone 2: Data Structures, Milestone 3: Advanced Algorithms, Milestone 4: System Design).
>
> Each milestone contains interactive **Topic Checkboxes**. As students check off completed topics (like Binary Search or Dynamic Programming), the Readiness Index bar updates dynamically in real-time, persisting completion states to the backend."

---

#### 📌 Tab 2: Company Tracks

🖱️ Click on **Company Tracks** tab

🗣️ **Say:**

> "The **Company Tracks** tab categorizes learning topics by specific company requirements.
>
> For example, the **Google Track** emphasizes Graph Algorithms, Dynamic Programming, and System Design; while the **TCS / Infosys Track** focuses on Quantitative Aptitude, Logical Reasoning, and Core Java fundamentals.
>
> Students can select their target dream company and follow a tailored curriculum."

---

#### 📌 Tab 3: Resources Library

🖱️ Click on **Resources Library** tab

🗣️ **Say:**

> "The **Resources Library** tab is a repository of curated learning assets: downloadable PDF study guides, video lecture links, cheat sheets, and recommended practice problem links sorted by subject."

---

#### 📌 Tab 4: Progress Analytics

🖱️ Click on **Progress Analytics** tab

🗣️ **Say:**

> "The **Progress Analytics** tab provides visual breakdowns of topic completion across categories (DSA, System Design, Web Technologies, Aptitude), giving students clear visibility into their strengths and areas requiring revision."

---

#### 📌 Tab 5: Mock Tests Portal

🖱️ Click on **Mock Tests Portal** tab

🗣️ **Say:**

> "The **Mock Tests Portal** tab features an online assessment engine.
>
> Students can select timed quizzes categorized by topic or difficulty. Clicking **Start Test** opens an interactive **Timed Quiz Interface** with a countdown timer, multiple-choice questions, and radio selection.
>
> Upon submitting, the system automatically evaluates answers, calculates the score percentage, determines pass/fail status, records attempt history, and displays detailed question-by-question explanations."

---

### 🖱️ Step 7: Placement Readiness AI Score Page ⭐ (Detailed Script)

🖱️ Click on **Readiness Score** in navigation (`/readiness`)

🗣️ **Say:**

> "This is the **Placement Readiness Score Page** — powered by our automated scoring engine.
>
> Let us look at the top section:
> - **Animated SVG Score Gauge**: When the page loads, an animated circular SVG gauge fills smoothly from 0 to the calculated score (e.g., **84 out of 100**).
> - **Rating Pill & Percentile Rank**: Displays 'Very Good' rating and highlights that the student ranks in the **top 10% of candidates (91st Percentile)**.
> - **Stat Cards**: Displays Percentile Rank, Assessed Skills count, Weekly Score Growth (+5.2%), and Company Readiness count.
> - **Recent Activity Feed**: Logs recent milestones like completed LeetCode problems or finished mock interviews.
>
> Below that:
> - **Skill Breakdown**: Animated progress bars for Algorithms, System Design, Coding Speed, Communication, Problem Solving, and Data Structures. The progress fills smooth using CSS cubic-bezier transitions.
> - **Company-wise Readiness Grid**: Shows target company readiness percentages (Google 90%, Amazon 85%, Microsoft 78%, Meta 72%). Each card includes a color-coded indicator, score rating, actionable advice, and a **View Tips** button that opens a tailored company guidance modal.
> - **Refresh Action**: Clicking the 'Refresh' button triggers a spinning animation while recalculating scores against updated profile metrics."

---

### 🖱️ Step 8: Resume Analysis & Cloud Storage

🖱️ Click on **Resume Analysis** in navigation (`/resume-analysis`)

🗣️ **Say:**

> "In **Resume Analysis**, students can upload their PDF resume.
>
> The file is uploaded directly to **Cloudinary cloud storage** via our Spring Boot storage service, returning a secure HTTPS URL stored on the student profile.
>
> The system evaluates the resume against standard formatting standards, generates an **ATS Compatibility Score**, provides section-by-section feedback, and allows live PDF document previews."

---

### 🖱️ Step 9: Discussion Forum

🖱️ Click on **Discussions** in navigation (`/discussions`)

🗣️ **Say:**

> "The **Discussion Forum** is an in-platform Q&A community:
> - Students browse questions categorized by tags (`DSA`, `System Design`, `HR Prep`, `Interview Experience`).
> - Real-time keyword search filters question threads.
> - Students can view question details, post answers, and **upvote** helpful responses.
> - **Ask Question**: A full page form allowing students to post new queries.
> - **My Questions Tab**: Tracks all questions submitted by the logged-in student."

---

### 🖱️ Step 10: Peer Interview Experiences

🖱️ Click on **Experiences** in navigation (`/experiences`)

🗣️ **Say:**

> "The **Interview Experiences Module** facilitates peer-to-peer knowledge sharing.
>
> Placed students submit detailed accounts of their recruitment rounds (Company, Role, Package, Difficulty, Selection Result, and Round-by-Round Question Details).
>
> Students can search and filter experiences by company name, difficulty level, or selection outcome to prepare effectively for upcoming interview loops. All entries pass through admin approval before publication."

---

### 🖱️ Step 11: Suggestions Page

🖱️ Click on **Suggestions** in navigation (`/suggestions`)

🗣️ **Say:**

> "Finally, the **Suggestions Page** generates automated, personalized improvement recommendations based on weak areas identified in the student's readiness breakdown."

---

## 🏆 SECTION 5 — Summary & Wrap-Up ⏱️ 3 mins

---

🗣️ **Say exactly this to finish your presentation:**

> "To summarize our presentation today on **PlacementHub**:
>
> 1. **Complete Ecosystem**: We built 3 distinct applications working in unison — Student Portal (React 19), Admin Console (React 19), and Spring Boot Backend (Java 21 + MySQL).
> 2. **13 Backend REST Modules**: Auth, Students, Companies, Roadmaps, Mock Tests, Interview Experiences, Calendar, Readiness AI, Discussions, Dashboard, Reports, Notifications, and Settings.
> 3. **Enterprise Security**: Spring Security 6 with stateless JWT Bearer token authentication, BCrypt password hashing, and role-based authorization.
> 4. **Cloud & Communication Integration**: Cloudinary SDK for resume cloud storage and Spring Boot Mail for automated HTML transactional emails.
> 5. **Data-Driven Placement Engine**: Automated eligibility checking, AI-based Readiness Scoring with company match percentages, and CSV analytics exports.
> 6. **Modern Frontend UX**: Dark Glassmorphism theme, Vanilla CSS tokens, responsive layouts, toast notifications, skeleton loaders, and interactive SVG/CSS animations.
>
> PlacementHub transforms campus placement management into an automated, transparent, and data-driven experience for both students and institution administrators.
>
> Thank you for your time and attention. We are now open to take any questions!"

---

## 💡 Quick Reference: Answering Potential Panel Questions

| Panel Question | Your Answer |
|----------------|-------------|
| **How are passwords secured?** | "Passwords are encrypted using BCrypt password encoder in Spring Security 6 before database insertion. Raw passwords are never stored." |
| **How does JWT work in your project?** | "On login, `/api/auth/login` generates a signed JWT access token using HMAC-SHA512. The client stores it and attaches `Authorization: Bearer <token>` header to all request calls. `JwtAuthenticationFilter` validates it on every request." |
| **Where are resumes stored?** | "Resumes are uploaded directly to Cloudinary cloud storage via Cloudinary Java SDK in `CloudinaryStorageServiceImpl`. The cloud URL and public ID are stored in MySQL." |
| **Why Vanilla CSS instead of Tailwind/Bootstrap?** | "Vanilla CSS gave us full control over CSS variables, custom glassmorphism effects, flex/grid layouts, and lightweight bundles without third-party framework overhead." |
| **How is Readiness Score calculated?** | "Our readiness engine averages 4 metrics: CGPA (25%), Coding progress (25%), Mock Test scores (25%), and Resume ATS score (25%). Weightages can be dynamically reconfigured by admins." |
