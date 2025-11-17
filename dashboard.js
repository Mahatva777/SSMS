// ========================================
// SMART STUDENT MANAGEMENT SYSTEM - DASHBOARD.JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    initializeDashboard();
    setupEventListeners();
});

function loadUserData() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('userName').textContent = user.name || 'Student';
}

function initializeDashboard() {
    // Load mock data (without backend)
    const dashboardData = {
        gpa: 3.85,
        attendance: 92,
        pendingAssignments: 3,
        upcomingClasses: 5,
        announcements: [
            {
                title: 'Mid-Semester Exam Schedule Released',
                description: 'The mid-semester exams will begin from next week.',
                time: '2 hours ago'
            },
            {
                title: 'New Library Hours',
                description: 'The library will now be open from 7 AM to 10 PM.',
                time: '1 day ago'
            }
        ],
        courses: [
            { name: 'Data Structures', progress: 85, grade: 'A' },
            { name: 'Web Development', progress: 78, grade: 'B+' },
            { name: 'Database Management', progress: 92, grade: 'A' },
            { name: 'Software Engineering', progress: 88, grade: 'A' }
        ]
    };

    // Update stats
    document.getElementById('gpaValue').textContent = dashboardData.gpa;
    document.getElementById('attendanceValue').textContent = dashboardData.attendance + '%';
    document.getElementById('assignmentsValue').textContent = dashboardData.pendingAssignments;
    document.getElementById('classesValue').textContent = dashboardData.upcomingClasses;
}

function setupEventListeners() {
    // Sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('onclick') === 'logout()') return;
            e.preventDefault();
            
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const section = link.getAttribute('href');
            loadSection(section);
        });
    });

    // Calendar interactions
    const calendarDays = document.querySelectorAll('.calendar-day:not(.calendar-day-header)');
    calendarDays.forEach(day => {
        day.addEventListener('click', function() {
            if (this.textContent) {
                console.log('Clicked date:', this.textContent);
            }
        });
    });
}

function loadSection(section) {
    console.log('Loading section:', section);
    
    const mainContent = document.querySelector('.main-content');
    
    switch(section) {
        case '#dashboard':
            loadDashboard();
            break;
        case '#grades':
            loadGrades();
            break;
        case '#attendance':
            loadAttendance();
            break;
        case '#schedule':
            loadSchedule();
            break;
        case '#assignments':
            loadAssignments();
            break;
        case '#communication':
            loadCommunication();
            break;
        case '#profile':
            loadProfile();
            break;
        case '#settings':
            loadSettings();
            break;
    }
}

function loadDashboard() {
    console.log('Dashboard loaded');
    // Main content is already displayed
}

function loadGrades() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📈 Academic Performance</h1>
                <p>Track your grades and academic progress</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Cumulative GPA: 3.85</h2>
                <select onchange="filterGrades(this.value)" class="form-input">
                    <option value="all">All Semesters</option>
                    <option value="current">Current Semester</option>
                    <option value="previous">Previous Semesters</option>
                </select>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Course Name</th>
                            <th>Instructor</th>
                            <th>Progress</th>
                            <th>Grade</th>
                            <th>Percentage</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS301</td>
                            <td>Data Structures</td>
                            <td>Dr. Smith</td>
                            <td><div class="progress-bar"><div class="progress-fill" style="width: 85%"></div></div></td>
                            <td><span class="badge success">A</span></td>
                            <td>85%</td>
                        </tr>
                        <tr>
                            <td>CS302</td>
                            <td>Web Development</td>
                            <td>Prof. Johnson</td>
                            <td><div class="progress-bar"><div class="progress-fill" style="width: 78%"></div></div></td>
                            <td><span class="badge info">B+</span></td>
                            <td>78%</td>
                        </tr>
                        <tr>
                            <td>CS303</td>
                            <td>Database Management</td>
                            <td>Dr. Brown</td>
                            <td><div class="progress-bar"><div class="progress-fill" style="width: 92%"></div></div></td>
                            <td><span class="badge success">A</span></td>
                            <td>92%</td>
                        </tr>
                        <tr>
                            <td>CS304</td>
                            <td>Software Engineering</td>
                            <td>Prof. Davis</td>
                            <td><div class="progress-bar"><div class="progress-fill" style="width: 88%"></div></div></td>
                            <td><span class="badge success">A</span></td>
                            <td>88%</td>
                        </tr>
                        <tr>
                            <td>CS305</td>
                            <td>Machine Learning</td>
                            <td>Dr. Wilson</td>
                            <td><div class="progress-bar"><div class="progress-fill" style="width: 82%"></div></div></td>
                            <td><span class="badge info">B+</span></td>
                            <td>82%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadAttendance() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📅 Attendance Tracker</h1>
                <p>Monitor your attendance and track your presence</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Attendance Overview</h2>
                <div style="font-size: 24px; font-weight: 700; color: #059669;">92%</div>
            </div>

            <div class="calendar-container">
                <div class="calendar-header">
                    <button onclick="previousMonth()">← Previous</button>
                    <h3>November 2025</h3>
                    <button onclick="nextMonth()">Next →</button>
                </div>
                <div class="calendar-grid">
                    <div class="calendar-day-header">Sun</div>
                    <div class="calendar-day-header">Mon</div>
                    <div class="calendar-day-header">Tue</div>
                    <div class="calendar-day-header">Wed</div>
                    <div class="calendar-day-header">Thu</div>
                    <div class="calendar-day-header">Fri</div>
                    <div class="calendar-day-header">Sat</div>
                    
                    ${generateCalendarDays()}
                </div>
            </div>

            <div style="margin-top: 24px; display: flex; gap: 16px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background-color: #059669; border-radius: 4px;"></div>
                    <span>Present</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background-color: #dc2626; border-radius: 4px;"></div>
                    <span>Absent</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background-color: #d97706; border-radius: 4px;"></div>
                    <span>Leave</span>
                </div>
            </div>
        </div>

        <div class="card mt-lg">
            <div class="card-header">
                <h2>Attendance by Course</h2>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Course Name</th>
                            <th>Total Classes</th>
                            <th>Attended</th>
                            <th>Percentage</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Data Structures</td>
                            <td>30</td>
                            <td>28</td>
                            <td><span class="badge success">93%</span></td>
                        </tr>
                        <tr>
                            <td>Web Development</td>
                            <td>28</td>
                            <td>26</td>
                            <td><span class="badge success">93%</span></td>
                        </tr>
                        <tr>
                            <td>Database Management</td>
                            <td>25</td>
                            <td>24</td>
                            <td><span class="badge success">96%</span></td>
                        </tr>
                        <tr>
                            <td>Software Engineering</td>
                            <td>22</td>
                            <td>20</td>
                            <td><span class="badge warning">91%</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadSchedule() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>🕐 Course Schedule</h1>
                <p>Your weekly timetable and class details</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Weekly Schedule</h2>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Monday</th>
                            <th>Tuesday</th>
                            <th>Wednesday</th>
                            <th>Thursday</th>
                            <th>Friday</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>09:00 - 10:00</td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Data Structures</strong><br>
                                    <small>Room 301</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Database Mgmt</strong><br>
                                    <small>Lab 102</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Data Structures</strong><br>
                                    <small>Room 301</small>
                                </div>
                            </td>
                            <td>-</td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Web Dev</strong><br>
                                    <small>Lab 201</small>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>10:15 - 11:15</td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Web Development</strong><br>
                                    <small>Room 205</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Software Eng</strong><br>
                                    <small>Room 310</small>
                                </div>
                            </td>
                            <td>-</td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Database Mgmt</strong><br>
                                    <small>Lab 102</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Machine Learn</strong><br>
                                    <small>Room 401</small>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>11:30 - 12:30</td>
                            <td>-</td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Machine Learn</strong><br>
                                    <small>Room 401</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Software Eng</strong><br>
                                    <small>Room 310</small>
                                </div>
                            </td>
                            <td>
                                <div style="padding: 8px; background: #f3f4f6; border-radius: 6px;">
                                    <strong>Web Development</strong><br>
                                    <small>Room 205</small>
                                </div>
                            </td>
                            <td>-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadAssignments() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📝 Assignments</h1>
                <p>Submit and track your assignments</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Pending Assignments</h2>
                <button onclick="showUploadModal()">+ New Submission</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Assignment</th>
                            <th>Course</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Project 1: Data Visualization</td>
                            <td>Data Structures</td>
                            <td>2025-11-05</td>
                            <td><span class="badge warning">Pending</span></td>
                            <td><button onclick="submitAssignment(1)" class="submit-button" style="padding: 6px 12px; font-size: 12px;">Submit</button></td>
                        </tr>
                        <tr>
                            <td>Lab Report: Database Design</td>
                            <td>Database Management</td>
                            <td>2025-11-08</td>
                            <td><span class="badge warning">Pending</span></td>
                            <td><button onclick="submitAssignment(2)" class="submit-button" style="padding: 6px 12px; font-size: 12px;">Submit</button></td>
                        </tr>
                        <tr>
                            <td>Assignment 3: API Development</td>
                            <td>Web Development</td>
                            <td>2025-11-10</td>
                            <td><span class="badge warning">Pending</span></td>
                            <td><button onclick="submitAssignment(3)" class="submit-button" style="padding: 6px 12px; font-size: 12px;">Submit</button></td>
                        </tr>
                        <tr>
                            <td>Quiz: Software Design Patterns</td>
                            <td>Software Engineering</td>
                            <td>2025-11-03</td>
                            <td><span class="badge success">Submitted</span></td>
                            <td><button onclick="viewFeedback(4)" class="submit-button" style="padding: 6px 12px; font-size: 12px;">View</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadCommunication() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>💬 Communication Hub</h1>
                <p>Connect with professors and classmates</p>
            </div>
        </header>

        <div class="content-grid">
            <div class="card">
                <div class="card-header">
                    <h2>Messages</h2>
                </div>
                <div id="messagesList">
                    <div class="announcement-item">
                        <h4>Dr. Smith</h4>
                        <p>Hi, regarding the project deadline...</p>
                        <span class="announcement-date">Today at 2:30 PM</span>
                    </div>
                    <div class="announcement-item">
                        <h4>Prof. Johnson</h4>
                        <p>Great submission on the web development assignment!</p>
                        <span class="announcement-date">Yesterday</span>
                    </div>
                    <div class="announcement-item">
                        <h4>Study Group</h4>
                        <p>When should we meet for the exam prep?</p>
                        <span class="announcement-date">2 days ago</span>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Announcements</h2>
                </div>
                <div id="announcementsList">
                    <div class="announcement-item">
                        <h4>Final Exam Schedule</h4>
                        <p>The final exams will be held from Dec 1-15, 2025</p>
                        <span class="announcement-date">Updated today</span>
                    </div>
                    <div class="announcement-item">
                        <h4>Library Resources</h4>
                        <p>New online database access for research papers</p>
                        <span class="announcement-date">Updated yesterday</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadProfile() {
    const user = JSON.parse(localStorage.getItem('user'));
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>👤 User Profile</h1>
                <p>Manage your profile and account settings</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Profile Information</h2>
            </div>

            <form id="profileForm" style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: grid; grid-template-columns: 200px 1fr; gap: 24px; align-items: start;">
                    <div style="text-align: center;">
                        <div style="width: 180px; height: 180px; background: linear-gradient(135deg, #1e3a8a, #7c3aed); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 60px; margin-bottom: 16px;">
                            👤
                        </div>
                        <button type="button" onclick="changeProfilePic()" class="submit-button" style="padding: 8px 16px; font-size: 14px; width: 100%;">Change Photo</button>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" class="form-input" value="${user.name}" />
                        </div>

                        <div class="form-group">
                            <label>Roll Number</label>
                            <input type="text" class="form-input" value="CS2021001" />
                        </div>

                        <div class="form-group">
                            <label>Student ID</label>
                            <input type="text" class="form-input" value="SMS-2021-001" />
                        </div>

                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" class="form-input" value="${user.email}" />
                        </div>

                        <div class="form-group">
                            <label>Phone Number</label>
                            <input type="tel" class="form-input" value="+91-9876543210" />
                        </div>

                        <div class="form-group">
                            <label>Department</label>
                            <input type="text" class="form-input" value="Computer Science" />
                        </div>

                        <div class="form-group">
                            <label>Semester</label>
                            <select class="form-input">
                                <option>3rd Semester</option>
                                <option>4th Semester</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="submit-button" style="flex: 1;">Save Changes</button>
                    <button type="button" class="submit-button" style="flex: 1; background: #6b7280; cursor: pointer;">Cancel</button>
                </div>
            </form>
        </div>
    `;
}

function loadSettings() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>⚙️ Settings</h1>
                <p>Manage your account preferences</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Security Settings</h2>
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div class="form-group">
                    <label>Change Password</label>
                    <input type="password" class="form-input" placeholder="Current Password" />
                </div>

                <div class="form-group">
                    <input type="password" class="form-input" placeholder="New Password" />
                </div>

                <div class="form-group">
                    <input type="password" class="form-input" placeholder="Confirm Password" />
                </div>

                <button class="submit-button" style="align-self: flex-start;">Update Password</button>
            </div>
        </div>

        <div class="card mt-lg">
            <div class="card-header">
                <h2>Notification Preferences</h2>
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
                <div class="form-group checkbox">
                    <input type="checkbox" id="emailNotif" checked />
                    <label for="emailNotif">Email Notifications for new announcements</label>
                </div>

                <div class="form-group checkbox">
                    <input type="checkbox" id="assignNotif" checked />
                    <label for="assignNotif">Assignment deadline reminders</label>
                </div>

                <div class="form-group checkbox">
                    <input type="checkbox" id="gradeNotif" checked />
                    <label for="gradeNotif">Grade updates notification</label>
                </div>

                <div class="form-group checkbox">
                    <input type="checkbox" id="messageNotif" checked />
                    <label for="messageNotif">New message notifications</label>
                </div>
            </div>
        </div>

        <div class="card mt-lg">
            <div class="card-header">
                <h2>Privacy & Data</h2>
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
                <button class="submit-button" style="align-self: flex-start;">Download My Data</button>
                <button class="submit-button" style="align-self: flex-start; background: #warning-orange;">Delete Account</button>
            </div>
        </div>
    `;
}

// Utility functions
function generateCalendarDays() {
    let html = '';
    const statuses = ['present', 'present', 'present', 'absent', 'present', 'present', 'present'];
    
    for (let i = 0; i < 30; i++) {
        const day = i + 1;
        const status = statuses[i % statuses.length];
        html += `<div class="calendar-day ${status}">${day}</div>`;
    }
    return html;
}

function filterGrades(value) {
    console.log('Filtering grades by:', value);
}

function previousMonth() {
    console.log('Previous month');
}

function nextMonth() {
    console.log('Next month');
}

function submitAssignment(id) {
    alert('Opening submission form for assignment ' + id);
}

function viewFeedback(id) {
    alert('Viewing feedback for assignment ' + id);
}

function showUploadModal() {
    alert('Opening assignment upload dialog');
}

function changeProfilePic() {
    alert('Open file picker to change profile picture');
}

function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    window.location.href = 'index.html';
}