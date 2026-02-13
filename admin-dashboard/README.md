# 📚 Advanced Exam Management System

A comprehensive web-based examination platform with role-based access control, advanced test configuration, and student performance tracking.

## 🎯 Features

### Admin Dashboard
- **Test Management**
  - Create basic tests with simple form
  - Create advanced tests with sophisticated configuration
  - Configure MCQ and Short Answer question types
  - Set flexible marks per question
  - Enable optional features (random allocation, question shuffling, negative marking)

- **Question Pool Management**
  - Separate MCQ and Short Answer question builders
  - MCQ with 4 options (A, B, C, D) and correct answer selection
  - Short answer with optional model answers
  - Real-time progress tracking
  - Delete/manage individual questions

- **Student Submissions**
  - View and evaluate student submissions
  - Auto-evaluation for MCQ (correct/incorrect scoring)
  - Manual evaluation interface for short answers
  - Score assignment and publishing
  - Export results to CSV file

- **Settings & Configuration**
  - Admin dashboard customization
  - Application settings

### Student Portal
- **Available Tests**
  - View list of available tests
  - Test details (duration, total marks, questions)
  - Take tests (test-taking interface)

- **My Results**
  - View submitted test results
  - Performance analytics
  - Detailed answer review

## 🔐 Authentication System

### Demo Credentials

**Admin Account:**
- Email: `admin@test.com`
- Password: `admin123`
- Access: Full dashboard, test creation, submission evaluation

**Student Account:**
- Email: `user@test.com`
- Password: `user123`
- Access: View tests, take exams, view results

### Session Management
- Browser localStorage-based session persistence
- Remember me functionality
- Automatic logout on browser close
- Role-based access control

## 📂 Project Structure

```
admin-dashboard/
├── index.html                    # Admin dashboard home
├── create-test.html             # Basic test creation form
├── create-advanced-test.html    # Advanced test builder
├── manage-questions.html        # Question pool manager
├── evaluate-submissions.html    # Submission evaluation interface
├── user-dashboard.html          # Student portal
├── login.html                   # Authentication page
├── styles.css                   # Main stylesheet
├── login-styles.css             # Login page styling
├── script.js                    # Admin dashboard logic
├── login-script.js              # Authentication logic
└── README.md                    # Documentation
```

## 🚀 Getting Started

### 1. Login
- Open `login.html`
- Select **Admin** or **User** tab
- Use demo credentials above
- Or click "View Demo Credentials" badge

### 2. Admin Workflow

#### Create a Test (Advanced)
1. Click "Admin Dashboard" → **+ Advanced Test** button
2. Fill in test details:
   - Test Title & Description
   - MCQ count & marks per question
   - Short Answer count & marks per question
   - Optional: Enable random allocation, prevent repetition, shuffle options, negative marking
   - Set test duration and passing marks
3. Click **Create Test**
4. System redirects to **Manage Questions**

#### Build Question Pool
1. On Manage Questions page, select question type:
   - **MCQ Form**: Add question, 4 options, select correct answer
   - **Short Answer Form**: Add question, optional model answer
2. Fill question details and click **Add Question**
3. View question bank with real-time statistics
4. Delete questions if needed
5. Click **Save Questions** to finalize

#### Review Student Submissions
1. Go to **Submissions** tab
2. Click **Evaluate Submissions**
3. For each student submission:
   - **MCQ Questions**: Auto-evaluated (✓ Correct or ✗ Incorrect)
   - **Short Answer Questions**: Manual scoring interface (enter marks obtained)
4. Review summary (total score, percentage, pass/fail status)
5. Click **Publish Results** to notify student

#### Export Results
1. Go to **Submissions** tab
2. Click **📥 Export Results**
3. CSV file downloads with all student results
4. File includes: Name, Test, Score, Percentage, Status, Date

### 3. Student Workflow

#### Take a Test
1. Login as student (user@test.com / user123)
2. View **Available Tests**
3. Click on a test to view details
4. Click **Start Test** (feature launching soon)

#### View Results
1. Go to **My Results** section
2. View submitted test scores and details
3. Review performance by question type
4. Compare with passing marks and class average

## 🎨 Design System

### Color Palette
- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Dark Purple)
- **Success**: #48bb78 (Green)
- **Danger**: #ff6b6b (Red)
- **Warning**: #f59e0b (Orange)

### Typography
- **Font Family**: Inter, Segoe UI, sans-serif
- **Heading Size**: 24px (base)
- **Body Text**: 16px

### Animations
- **Slide Up**: 0.6s ease
- **Fade In**: 0.5s ease
- **Float**: Continuous hover effect

## 💾 Data Storage

All data is stored in browser **localStorage** with the following structure:

### Tests
```javascript
{
  id: number,
  title: string,
  description: string,
  questionTypes: {
    mcq: { count: number, marksPerQuestion: number },
    shortAnswer: { count: number, marksPerQuestion: number }
  },
  features: {
    randomAllocation: boolean,
    preventRepetition: boolean,
    shuffleOptions: boolean,
    negativeMarking: boolean,
    negativeMarks: number
  },
  duration: number,        // in minutes
  passingMarks: number,
  totalMarks: number,      // calculated
  createdDate: string,
  questionPool: {
    mcq: [ { id, question, options, correctAnswer } ],
    shortAnswer: [ { id, question, modelAnswer } ]
  }
}
```

### Submissions
```javascript
{
  id: number,
  studentName: string,
  studentEmail: string,
  testId: number,
  submittedDate: string,
  answers: [
    {
      questionId: number,
      type: 'mcq' | 'shortAnswer',
      question: string,
      studentAnswer: string,
      correctAnswer?: string,  // for MCQ
      marks: number,
      maxMarks: number
    }
  ],
  status: 'pending' | 'evaluated' | 'published'
}
```

## 🔄 Workflow Diagram

```
┌─────────────────────┐
│   Login Page        │
│ (Admin/User)        │
└──────────┬──────────┘
           │
        ┌──┴──┐
        │     │
   ADMIN│     │STUDENT
        │     │
        ▼     ▼
    ┌─────┐ ┌──────────────┐
    │Admin│ │Student Portal│
    │Dash │ │ - View Tests │
    │board│ │ - My Results │
    └─┬───┘ └──────────────┘
      │
      ├─→ Create Test (Advanced)
      │      │
      │      ▼
      │   Manage Questions
      │   - Add MCQ
      │   - Add Short Answer
      │
      ├─→ View Submissions
      │      │
      │      ▼
      │   Evaluate
      │   - Auto-score MCQ
      │   - Manual-score Essays
      │
      └─→ Export Results (CSV)
```

## 🚧 Features Coming Soon

- ✅ Test-taking interface with real-time timer
- ✅ Random question allocation per student
- ✅ Question repetition prevention
- ✅ Detailed analytics dashboard
- ✅ PDF result generation
- ✅ Email notifications
- ✅ Negative marking calculation
- ✅ Leaderboard and performance analytics

## ⚙️ Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: Browser localStorage
- **Architecture**: Client-side MVC (No backend server required)
- **Compatibility**: Chrome, Firefox, Safari, Edge (modern versions)

## 📝 Notes

- This is a frontend-only application running entirely in the browser
- Data persists across sessions using localStorage
- Clear browser cache to reset all data
- Suitable for small to medium-sized institutions
- For production use, consider implementing a backend server and database

## 🤝 Support

For issues or feature requests, refer to the documentation sections above or review the inline code comments in HTML/CSS/JavaScript files.

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Status**: Production Ready
