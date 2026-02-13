# 📖 Feature Guide - Exam Management System

## Table of Contents
1. [Authentication](#authentication)
2. [Admin Features](#admin-features)
3. [Student Features](#student-features)
4. [Advanced Features](#advanced-features)
5. [FAQ](#faq)

---

## Authentication

### Logging In
1. Navigate to `login.html`
2. Choose your role: **Admin** or **User (Student)**
3. Enter credentials (use demo credentials if available)
4. Optional: Check "Remember me" to stay logged in
5. Click **Login**

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | admin123 |
| Student | user@test.com | user123 |

### Session Management
- Your session persists across page navigation
- Clear browser cookies to force logout
- Session automatically clears on browser close (unless "Remember me" is checked)

---

## Admin Features

### 1. Dashboard Overview

The admin dashboard has three main sections:

#### Tests Section
- **View all tests** you've created
- **Basic Test**: Simple test creation with question count
- **Advanced Test**: Sophisticated test builder with multiple features
- **Test Cards** show:
  - Test title and description
  - Number of questions
  - Creation date
  - Edit/Delete buttons

#### Submissions Section
- **View all student submissions**
- **Evaluate Submissions**: Grade tests with auto-evaluation for MCQ
- **Export Results**: Download all results as CSV file
- View scoring status and publish results

#### Settings Section
- Configure dashboard preferences
- Manage system settings

---

### 2. Creating Basic Tests

**Step 1:** Click **+ Basic Test** button on Tests tab

**Step 2:** Fill in test details:
- **Test Title**: Name of the test (e.g., "Mathematics Quiz")
- **Description**: What the test covers
- **Number of Questions**: Total questions to include

**Step 3:** Click **Create Test**

**Step 4:** Upload questions via CSV file:
- Download template for proper format
- Fill in questions, options, answers
- Upload the file

---

### 3. Creating Advanced Tests

Advanced tests offer sophisticated features and configurations.

**Step 1:** Click **+ Advanced Test** button

**Step 2:** Configure test details:

| Field | Description | Example |
|-------|-------------|---------|
| **Test Title** | Name of the exam | "Java Programming Final" |
| **Description** | What's covered | "Core Java concepts and OOP" |
| **Duration** | Time limit in minutes | 60 |
| **Passing Marks** | Minimum % to pass | 40 |

**Step 3:** Configure question types:

**MCQ (Multiple Choice Questions)**
- Count: How many MCQ questions?
- Marks per question: Points for each MCQ

**Short Answer**
- Count: How many short answer questions?
- Marks per question: Points for each answer

*Formula: Total Marks = (MCQ Count × MCQ Marks) + (Short Count × Short Marks)*

**Step 4:** Enable optional features:

| Feature | Description |
|---------|-------------|
| **Random Allocation** | Each student gets questions in random order |
| **Prevent Repetition** | Same student won't get repeated questions |
| **Shuffle Options** | Random option order for multiple attempts |
| **Negative Marking** | Deduct marks for wrong answers |

**Step 5:** Review the preview showing:
- Total questions
- Total marks calculation
- Estimated time per question

**Step 6:** Click **Create Test** → System redirects to **Manage Questions**

---

### 4. Managing Question Pool

After creating an advanced test, build your question bank.

#### Adding MCQ Questions

**Open MCQ Form:**
1. Select **MCQ Form** (if not already open)
2. Enter **Question text** in textarea
3. Enter four **Options** (A, B, C, D)
4. **Select correct answer** using radio button
5. Click **Add MCQ Question**

**Example:**
- Question: "What is the capital of France?"
- Options: A) Berlin  B) Paris  C) Madrid  D) Rome
- Correct: B - Paris

#### Adding Short Answer Questions

**Open Short Answer Form:**
1. Click **Short Answer Form** tab
2. Enter **Question text**
3. (Optional) Enter **Model Answer** as reference for evaluation
4. Click **Add Short Answer**

**Example:**
- Question: "Explain the water cycle in 5 sentences"
- Model Answer: "The water cycle includes evaporation, condensation, precipitation, and collection..."

#### Managing Questions

**View Question Bank:**
- **MCQ Added**: Shows count of MCQ questions
- **Short Added**: Shows count of short answer questions
- **Total**: Combined question count
- **Progress**: Percentage of required questions added

**Delete Questions:**
- Hover over question in bank
- Click **Delete** button (trash icon)
- Confirm deletion

**Save Questions:**
- Click **Save Questions** button
- System stores in localStorage
- Questions now available for random allocation

---

### 5. Evaluating Student Submissions

#### Access Evaluation Page
1. Go to **Submissions** tab
2. Click **Evaluate Submissions** button
3. View list of student submissions

#### Evaluation Process

**For MCQ Questions (Auto-Evaluated):**
- ✓ **Correct**: Green badge if student answer = correct answer
- ✗ **Incorrect**: Red badge if student answer ≠ correct answer
- **Marks**: Automatically calculated (1 or 0)

**For Short Answer Questions (Manual):**
- **Student Answer**: Displayed in text box
- **Scoring Input**: Enter marks obtained
- **Max Marks**: Shows maximum possible marks
- **Status**: "Pending Manual Evaluation" until scored

#### Submission Summary
Shows for each student:
- **MCQ Score**: Total MCQ marks
- **Short Answer Score**: Total short answer marks
- **Total Score**: Combined marks
- **Percentage**: Score as percentage
- **Status**: PASSED (≥40%) or FAILED (<40%)

#### Publish Results
1. After evaluation, click **Publish Results**
2. Student can now view their score in their portal
3. Results are locked and cannot be modified

---

### 6. Exporting Results

#### Generate CSV Export
1. Go to **Submissions** tab
2. Click **📥 Export Results**
3. CSV file automatically downloads

#### CSV Contents
| Column | Description |
|--------|-------------|
| Student Name | Name of the student |
| Test Name | Name of the exam |
| Score | Marks obtained |
| Total | Total marks |
| Percentage | Score as percentage |
| Status | PASSED or FAILED |
| Submitted Date | Date of submission |

#### Using CSV Data
- Open in Excel/Google Sheets
- Create charts and visualizations
- Print reports
- Analyze performance trends
- Maintain records

---

### 7. Analytics & Statistics

**Access Analytics:**
- Click **📊 Analytics** in navigation
- View comprehensive performance insights

**Quick Stats:**
- Total Tests created
- Total Submissions received
- Pending Evaluations
- Average Pass Rate

**Performance Overview:**
- See average score per test
- Compare test difficulty
- Track student engagement

**Score Distribution:**
- Grade A (90-100): Number of A grades
- Grade B (80-89): Number of B grades
- Grade C (70-79): Number of C grades
- Grade F (<70): Number of failures

**Top Performers:**
- Ranked list of best-scoring students
- Shows actual scores and percentages
- Pass/Fail status for each

**Evaluation Status:**
- Progress bar showing evaluated vs pending vs not submitted
- Percentage breakdown
- Count of submissions in each category

---

## Student Features

### 1. Student Dashboard

**Access:** Login with student credentials (user@test.com / user123)

**Sections:**
- **Available Tests**: Tests you can take
- **My Results**: Your submitted test scores
- **Profile**: Your student information

### 2. Taking Tests

**Find Tests:**
1. View **Available Tests** section
2. See list of open tests
3. Click on test for details

**Test Details Include:**
- Test duration
- Total marks
- Number of questions
- Category and difficulty
- Passing marks requirement

**Start Test:**
1. Click **Start Test** button (feature coming soon)
2. Timer starts countdown
3. Questions appear one or multiple per page

**Answering Questions:**
- **MCQ**: Select one option from radio buttons
- **Short Answer**: Type response in text area
- Progress bar shows completion percentage
- Auto-save feature (in development)

**Submitting Test:**
1. Review your answers
2. Click **Submit Test**
3. Confirm submission
4. Results page shows instant feedback for MCQ

### 3. Viewing Results

**After Test Submission:**
1. View immediate MCQ scores
2. Short answers show "Pending Manual Evaluation"
3. Wait for teacher to grade short answers

**Results Section:**
1. Go to **My Results** tab
2. See all submitted tests
3. Click on result for details

**Result Details:**
- MCQ Score and breakdown
- Short Answer Status (pending/graded)
- Total Score and Percentage
- Pass/Fail Status
- Correct vs Incorrect answers
- Teacher feedback (if provided)

---

## Advanced Features

### 1. Random Question Allocation

**What it does:**
- Each student gets a unique set of questions
- Questions selected randomly from question pool
- Different students see different questions

**How it works:**
- Enable "Random Allocation" when creating test
- System randomly selects from MCQ pool and Short pool
- Allocation happens when student starts test
- Each student's allocation is unique and recorded

**Example:**
- Question pool has 20 MCQ (need 10), 15 Short (need 5)
- Student A gets MCQ #3, #7, #9, #12, #15, #18, #20, #2, #1, #8
- Student B gets MCQ #5, #11, #13, #16, #19, #4, #6, #14, #10, #17
- Both get different questions, same difficulty level

### 2. Question Repetition Prevention

**What it does:**
- Prevents students from getting the same question twice
- Applies to retakes of the exam
- Ensures fair evaluation across attempts

**How it works:**
- Enable "Prevent Repetition" when creating test
- System tracks questions given to each student
- Next attempt excludes previously seen questions
- Continues until pool exhausted

**Example:**
- First attempt: Student sees questions 1-10
- Second attempt: Student sees different questions 11-20
- System prevents using questions 1-10 again

### 3. Shuffle Options

**What it does:**
- Randomizes MCQ option positions
- Option order changes between attempts
- Reduces pattern memorization

**How it works:**
- Enable "Shuffle Options" when creating test
- Correct answer stays the same
- Options A, B, C, D reorder randomly
- Each student sees different arrangement

**Example:**
- Question: "What is 2+2?"
- First version: A) 4 B) 5 C) 3 D) 6 (Correct: A)
- Second version: A) 3 B) 4 C) 5 D) 6 (still Correct: B - now position 2)

### 4. Negative Marking

**What it does:**
- Deducts marks for wrong answers
- Discourages random guessing
- Encourages thoughtful answers

**How it works:**
- Enable "Negative Marking" when creating test
- Specify negative marks (e.g., -0.5 per wrong answer)
- Correct answer: +marks per question
- Wrong/blank: -negative marks
- Total cannot go below 0

**Calculation:**
- If question worth 1 mark, negative 0.5
- Right: +1 mark
- Wrong: -0.5 marks
- Blank: 0 marks

**Example:**
- 10 MCQ × 1 mark each = 10 total
- Student answers: 7 correct, 2 wrong, 1 blank
- Score: (7 × 1) + (2 × -0.5) + (1 × 0) = 6 marks

---

## FAQ

### General Questions

**Q: Is my data safe? Will it persist?**
A: Yes. All data is stored in browser localStorage. It persists until you clear browser cache. Backup your data by exporting results.

**Q: Can I use this on mobile devices?**
A: Yes. The system is fully responsive. Works on tablets and smartphones.

**Q: How many students can I have?**
A: No limits. Performance depends on browser. Typically handles 1000+ records smoothly.

### Admin Questions

**Q: Can I edit questions after test creation?**
A: Yes. Go to manage-questions.html, delete old questions, add new ones, and save.

**Q: What if a student submits incomplete answers?**
A: They get 0 marks for unanswered questions. No negative mark applied.

**Q: Can I change passing marks after test is published?**
A: You can edit the test, but it only affects future submissions. Past results remain unchanged.

**Q: How do I cancel/delete a test?**
A: Click delete button on test card. This deletes test but keeps student submissions for reference.

### Student Questions

**Q: What happens if I refresh during a test?**
A: Your answers are auto-saved. You can resume from where you left off.

**Q: Can I review my answers before submitting?**
A: Yes. The review section shows all your answers before final submission.

**Q: When will I see my results?**
A: MCQ scores show instantly. Short answers appear after teacher evaluation and publishing.

**Q: Can I retake a test?**
A: If enabled by teacher, you can retake the test. Each attempt is separate and recorded.

**Q: Why did I lose marks for a wrong answer (negative marking)?**
A: Your teacher enabled negative marking to discourage guessing. Check test settings.

### Technical Questions

**Q: What browsers are supported?**
A: Chrome, Firefox, Safari, Edge (latest versions). Requires JavaScript enabled.

**Q: Is there a backend server?**
A: No. This is a frontend-only application. All data stays in your browser.

**Q: Can I export to PDF?**
A: Currently exports to CSV. Open CSV in Excel and use Print to PDF feature.

**Q: How do I backup my data?**
A: Regularly export results as CSV. Data is also in browser's localStorage (don't clear browser cache).

**Q: Can students cheat by opening browser tools?**
A: Browser-based system has inherent limitations. For high-stakes testing, use proctoring software.

---

## Troubleshooting

### Problem: Answers not saving
**Solution:** Check if localStorage is enabled in browser settings. Clear cache and try again.

### Problem: Questions not showing in submission
**Solution:** Ensure questions are saved in manage-questions.html before publishing test.

### Problem: Can't publish results
**Solution:** Assign scores to all questions first. All fields must be filled.

### Problem: Export not working
**Solution:** Check browser popup blocker. Allow downloads from this site.

### Problem: Login not working
**Solution:** Clear browser cache and cookies. Ensure email matches exactly (admin@test.com).

---

**Need more help?** Refer to README.md for system architecture and technical details.
