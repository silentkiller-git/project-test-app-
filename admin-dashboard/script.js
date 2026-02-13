// Admin Dashboard Script

// Initialize data from localStorage
function initializeData() {
    if (!localStorage.getItem('tests')) {
        const sampleTests = [
            {
                id: 1,
                title: 'Mathematics Midterm',
                description: 'Algebra and Geometry Fundamentals',
                questions: 15,
                createdDate: new Date().toLocaleDateString(),
                duration: 60,
                totalMarks: 100,
                passingMarks: 40,
                questionPool: {
                    mcq: [
                        { id: 101, question: 'What is 2+2?', options: ['3', '4', '5', '6'], correctAnswer: '4' },
                        { id: 102, question: 'What is the square of 5?', options: ['20', '25', '30', '35'], correctAnswer: '25' },
                        { id: 103, question: 'What is 10/2?', options: ['4', '5', '6', '7'], correctAnswer: '5' },
                        { id: 104, question: 'What is 3*4?', options: ['10', '11', '12', '13'], correctAnswer: '12' },
                        { id: 105, question: 'What is 100-50?', options: ['40', '50', '60', '70'], correctAnswer: '50' }
                    ],
                    shortAnswer: [
                        { id: 201, question: 'Explain the concept of algebra.', modelAnswer: 'Algebra is a branch of mathematics...' },
                        { id: 202, question: 'What are prime numbers? Give examples.', modelAnswer: 'Prime numbers are numbers greater than 1...' }
                    ]
                }
            },
            {
                id: 2,
                title: 'English Literature Quiz',
                description: 'Understanding Shakespeare',
                questions: 20,
                createdDate: new Date().toLocaleDateString(),
                duration: 45,
                totalMarks: 80,
                passingMarks: 32,
                questionPool: {
                    mcq: [
                        { id: 201, question: 'Who wrote Hamlet?', options: ['Mark Twain', 'William Shakespeare', 'Jane Austen', 'Charles Dickens'], correctAnswer: 'William Shakespeare' },
                        { id: 202, question: 'What is the full name of the trilogy starting with Pride and Prejudice?', options: ['Unknown', 'Pride and Prejudice Series', 'Austen Collection', 'Not a series'], correctAnswer: 'Not a series' },
                        { id: 203, question: 'In Romeo and Juliet, what city is the setting?', options: ['Venice', 'Florence', 'Verona', 'Rome'], correctAnswer: 'Verona' }
                    ],
                    shortAnswer: [
                        { id: 301, question: 'Analyze the theme of love in Romeo and Juliet.', modelAnswer: 'Romeo and Juliet explores various aspects of love...' },
                        { id: 302, question: 'What is the significance of the balcony scene?', modelAnswer: 'The balcony scene is one of the most famous scenes...' }
                    ]
                }
            },
            {
                id: 3,
                title: 'Science Final Exam',
                description: 'Physics and Chemistry Concepts',
                questions: 30,
                createdDate: new Date().toLocaleDateString(),
                duration: 90,
                totalMarks: 150,
                passingMarks: 60,
                questionPool: {
                    mcq: [
                        { id: 301, question: 'What is the chemical symbol for Gold?', options: ['Go', 'Gd', 'Au', 'Ag'], correctAnswer: 'Au' },
                        { id: 302, question: 'What is the speed of light?', options: ['3x10^8 m/s', '3x10^6 m/s', '3x10^7 m/s', '3x10^9 m/s'], correctAnswer: '3x10^8 m/s' },
                        { id: 303, question: 'What is the atomic number of Oxygen?', options: ['6', '7', '8', '9'], correctAnswer: '8' }
                    ],
                    shortAnswer: [
                        { id: 401, question: 'Explain the law of conservation of energy.', modelAnswer: 'Energy cannot be created or destroyed...' },
                        { id: 402, question: 'What are the three states of matter?', modelAnswer: 'The three states of matter are solid, liquid, and gas...' }
                    ]
                }
            }
        ];
        localStorage.setItem('tests', JSON.stringify(sampleTests));
        
        // Only create sample submissions if this is the first time
        if (!localStorage.getItem('submissions')) {
            const sampleSubmissions = [
                {
                    id: 1,
                    testId: 1,
                    studentName: 'John Doe',
                    studentEmail: 'demo@test.com',
                    submittedDate: new Date().toLocaleDateString(),
                    status: 'pending',
                    totalMarks: 65,
                    maxMarks: 100,
                    percentage: 65,
                    answers: []
                },
                {
                    id: 2,
                    testId: 1,
                    studentName: 'Jane Smith',
                    studentEmail: 'demo@test.com',
                    submittedDate: new Date().toLocaleDateString(),
                    status: 'published',
                    totalMarks: 85,
                    maxMarks: 100,
                    percentage: 85,
                    answers: []
                }
            ];
            localStorage.setItem('submissions', JSON.stringify(sampleSubmissions));
        }
    } else {
        // If tests already exist but submissions don't, initialize submissions
        if (!localStorage.getItem('submissions')) {
            localStorage.setItem('submissions', JSON.stringify([]));
        }
    }
}

// Load and display tests
function loadTests() {
    try {
        const tests = JSON.parse(localStorage.getItem('tests')) || [];
        const testsList = document.getElementById('tests-list');
        if (!testsList) return;
        testsList.innerHTML = '';

        if (tests.length === 0) {
            testsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No tests created yet.</p>';
            return;
        }

        tests.forEach(test => {
            const testCard = document.createElement('div');
            testCard.className = 'test-card';
            const totalQuestions = (test.questionPool?.mcq?.length || 0) + (test.questionPool?.shortAnswer?.length || 0);
            testCard.innerHTML = `
                <h3>${test.title}</h3>
                <p>${test.description}</p>
                <p><strong>Duration:</strong> ${test.duration || 'N/A'} mins | <strong>Marks:</strong> ${test.totalMarks || 0} | <strong>Questions:</strong> ${totalQuestions}</p>
                <p><strong>Created:</strong> ${test.createdDate}</p>
                <div class="test-card-actions">
                    <button class="edit-btn" onclick="editTest(${test.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteTest(${test.id})">Delete</button>
                </div>
            `;
            testsList.appendChild(testCard);
        });
    } catch (error) {
        console.error('Error loading tests:', error);
    }
}

// Show sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    const navBtns = document.querySelectorAll('.nav-btn');

    sections.forEach(section => section.classList.remove('active'));
    navBtns.forEach(btn => btn.classList.remove('active'));

    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// Navigate to different pages
function navigateTo(page) {
    window.location.href = page;
}

// Edit test (navigate to upload questions)
function editTest(testId) {
    localStorage.setItem('currentTestId', testId);
    navigateTo('upload-questions.html');
}

// Delete test
function deleteTest(testId) {
    if (confirm('Are you sure you want to delete this test?')) {
        let tests = JSON.parse(localStorage.getItem('tests')) || [];
        tests = tests.filter(t => t.id !== testId);
        localStorage.setItem('tests', JSON.stringify(tests));
        loadTests();
    }
}

// New test form submission
function handleNewTestForm(event) {
    var event_prevent = event;
    if (event_prevent) {
        event_prevent.preventDefault();
    }

    const title = document.getElementById('test-title').value;
    const description = document.getElementById('test-description').value;
    const questionsCount = parseInt(document.getElementById('test-questions').value);

    if (title && description && questionsCount) {
        const tests = JSON.parse(localStorage.getItem('tests')) || [];
        const newTest = {
            id: Math.max(...tests.map(t => t.id || 0), 0) + 1,
            title,
            description,
            questions: questionsCount,
            createdDate: new Date().toLocaleDateString(),
            duration: 60,
            totalMarks: 100,
            passingMarks: 40,
            questionPool: {
                mcq: [],
                shortAnswer: []
            },
            questionTypes: {
                mcq: { count: 0, marksPerQuestion: 1 },
                shortAnswer: { count: 0, marksPerQuestion: 2 }
            }
        };
        tests.push(newTest);
        localStorage.setItem('tests', JSON.stringify(tests));
        alert('Test created successfully!');
        window.location.href = 'index.html';
    } else {
        alert('Please fill in all fields');
    }
}

// Upload questions form submission
function handleUploadQuestionsForm(event) {
    var event_prevent = event;
    if (event_prevent) {
        event_prevent.preventDefault();
    }

    const fileInput = document.getElementById('questions-file');
    const testIdInput = document.getElementById('test-id');

    if (fileInput.files.length === 0) {
        alert('Please select a CSV file');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        const content = e.target.result;
        const testId = parseInt(testIdInput.value);
        const tests = JSON.parse(localStorage.getItem('tests')) || [];
        
        const test = tests.find(t => t.id === testId);
        if (test) {
            // Parse CSV content
            const lines = content.trim().split('\n');
            const questions = [];
            
            // Skip header line and parse questions
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue; // Skip empty lines
                
                // Parse CSV line (handle quoted fields)
                const fields = parseCSVLine(line);
                
                if (fields.length >= 6) {
                    const question = {
                        id: 1000 + i, // Generate unique ID
                        question: fields[0].trim(),
                        options: {
                            'A': fields[1].trim(),
                            'B': fields[2].trim(),
                            'C': fields[3].trim(),
                            'D': fields[4].trim()
                        },
                        correctAnswer: fields[5].trim()
                    };
                    questions.push(question);
                }
            }
            
            // Initialize questionPool if not exists
            if (!test.questionPool) {
                test.questionPool = { mcq: [], shortAnswer: [] };
            }
            if (!test.questionTypes) {
                test.questionTypes = {
                    mcq: { count: 0, marksPerQuestion: 1 },
                    shortAnswer: { count: 0, marksPerQuestion: 2 }
                };
            }
            
            // Store questions as MCQ (CSV format is MCQ only)
            test.questionPool.mcq = questions;
            test.questionTypes.mcq.count = questions.length;
            test.csvContent = content;
            test.questionsUploaded = true;
            
            localStorage.setItem('tests', JSON.stringify(tests));
            alert('Questions uploaded successfully! (' + questions.length + ' questions imported)');
            window.location.href = 'index.html';
        } else {
            alert('Test not found!');
        }
    };

    reader.readAsText(file);
}

// Helper function to parse CSV line (handles quoted fields with commas)
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let insideQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];
        
        if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === ',' && !insideQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current);
    return result;
}

// View submissions
function loadSubmissions() {
    try {
        const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
        const submissionsList = document.getElementById('submissions-list');
        
        if (!submissionsList) return;
        
        submissionsList.innerHTML = '';

        if (submissions.length === 0) {
            submissionsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No submissions yet.</p>';
            return;
        }

        submissions.forEach(submission => {
            try {
                const submissionItem = document.createElement('div');
                submissionItem.className = 'submission-item';
                const statusBadge = submission.status === 'published' ? '✓ Published' : '⏳ Pending';
                submissionItem.innerHTML = `
                    <div class="submission-info">
                        <h4>${submission.studentName || submission.studentEmail || 'Unknown Student'}</h4>
                        <p>Submitted: ${submission.submittedDate}</p>
                        <p>Status: ${statusBadge}</p>
                    </div>
                    <div>
                        <p style="font-weight: 600; font-size: 16px; color: #667eea;">
                            ${submission.percentage || 0}%
                        </p>
                        <p style="font-size: 12px; color: #6b7280;">
                            Score: ${submission.totalMarks || 0} / ${submission.maxMarks || 0}
                        </p>
                    </div>
                `;
                submissionsList.appendChild(submissionItem);
            } catch (itemError) {
                console.error('Error rendering submission item:', itemError);
            }
        });
    } catch (error) {
        console.error('Error loading submissions:', error);
    }
}

// Assign score
function assignScore(submissionId) {
    const scoreInput = document.getElementById(`score-${submissionId}`);
    const score = parseInt(scoreInput.value);

    if (isNaN(score) || score < 0 || score > 100) {
        alert('Please enter a valid score between 0 and 100');
        return;
    }

    const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    const submission = submissions.find(s => s.id === submissionId);
    
    if (submission) {
        submission.score = score;
        submission.scored = true;
        localStorage.setItem('submissions', JSON.stringify(submissions));
        alert('Score assigned successfully!');
    }
}

// Publish submission
function publishSubmission(submissionId) {
    const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    const submission = submissions.find(s => s.id === submissionId);

    if (submission && submission.score !== null) {
        submission.published = true;
        localStorage.setItem('submissions', JSON.stringify(submissions));
        alert('Submission published successfully!');
        loadSubmissions();
    } else {
        alert('Please assign a score before publishing');
    }
}

// Export results to CSV
function exportResults() {
    const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    const tests = JSON.parse(localStorage.getItem('tests')) || [];

    if (submissions.length === 0) {
        alert('No submissions to export');
        return;
    }

    // Prepare CSV data
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Student Name,Test Name,Score,Total,Percentage,Status,Submitted Date\n';

    submissions.forEach(submission => {
        const test = tests.find(t => t.id === submission.testId);
        const testName = test ? test.title : 'Unknown';
        const totalMarks = 100;
        const percentage = submission.score !== null ? (submission.score / totalMarks) * 100 : 'Pending';
        const status = submission.score !== null ? (submission.score >= 40 ? 'PASSED' : 'FAILED') : 'PENDING';

        const row = [
            `"${submission.studentName}"`,
            `"${testName}"`,
            submission.score || 'N/A',
            totalMarks,
            typeof percentage === 'number' ? percentage.toFixed(2) : percentage,
            status,
            submission.submittedDate
        ].join(',');

        csvContent += row + '\n';
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `exam_results_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert('Results exported successfully!');
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#48bb78' : '#ff6b6b'};
        color: white;
        border-radius: 8px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
    `;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(currentUser);

    // Check if user is admin
if (!user) {
    alert('Please login first.');
    window.location.href = 'login.html';
    return;
}



    // Display admin info
    const adminInfo = document.querySelector('.admin-info');
    if (adminInfo) {
        adminInfo.innerHTML = `<p>Welcome, ${user.email}</p>`;
    }

    initializeData();
    loadTests();
    loadSubmissions();
});
