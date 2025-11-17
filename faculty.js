// ========================================
// SMART STUDENT MANAGEMENT SYSTEM - FACULTY.JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    setupFacultyDashboard();
    setupEventListeners();
});

function loadUserData() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'faculty') {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('userName').textContent = user.name || 'Professor';
}

function setupFacultyDashboard() {
    // Initialize faculty-specific features
    console.log('Faculty dashboard initialized');
}

function setupEventListeners() {
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('onclick') === 'logout()') return;
            e.preventDefault();
            
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const section = link.getAttribute('href');
            loadFacultySection(section);
        });
    });
}

function loadFacultySection(section) {
    const mainContent = document.querySelector('.main-content');
    
    switch(section) {
        case '#classes':
            loadMyClasses();
            break;
        case '#grades':
            loadGradeManagement();
            break;
        case '#attendance':
            loadAttendanceManagement();
            break;
        case '#assignments':
            loadAssignmentManagement();
            break;
        case '#communication':
            loadFacultyCommunication();
            break;
        case '#students':
            loadStudentsManagement();
            break;
        case '#profile':
            loadFacultyProfile();
            break;
    }
}

function loadMyClasses() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>👥 My Classes</h1>
                <p>Manage your courses and students</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>All Classes</h2>
                <button onclick="addClass()" class="submit-button" style="padding: 8px 16px;">+ Add New Class</button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Course Name</th>
                            <th>Section</th>
                            <th>Students</th>
                            <th>Schedule</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS301</td>
                            <td>Data Structures</td>
                            <td>A</td>
                            <td>28</td>
                            <td>MWF 09:00-10:00</td>
                            <td>
                                <button onclick="editClass(1)" style="padding: 4px 8px; margin-right: 4px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">Edit</button>
                                <button onclick="viewClass(1)" style="padding: 4px 8px; background: #059669; color: white; border: none; border-radius: 4px; cursor: pointer;">View</button>
                            </td>
                        </tr>
                        <tr>
                            <td>CS302</td>
                            <td>Web Development</td>
                            <td>A</td>
                            <td>32</td>
                            <td>TTh 10:30-11:45</td>
                            <td>
                                <button onclick="editClass(2)" style="padding: 4px 8px; margin-right: 4px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">Edit</button>
                                <button onclick="viewClass(2)" style="padding: 4px 8px; background: #059669; color: white; border: none; border-radius: 4px; cursor: pointer;">View</button>
                            </td>
                        </tr>
                        <tr>
                            <td>CS303</td>
                            <td>Database Management</td>
                            <td>B</td>
                            <td>30</td>
                            <td>MWF 14:00-15:00</td>
                            <td>
                                <button onclick="editClass(3)" style="padding: 4px 8px; margin-right: 4px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">Edit</button>
                                <button onclick="viewClass(3)" style="padding: 4px 8px; background: #059669; color: white; border: none; border-radius: 4px; cursor: pointer;">View</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadGradeManagement() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📊 Grade Management</h1>
                <p>Enter and manage student grades</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Enter Grades</h2>
                <div style="display: flex; gap: 12px;">
                    <select class="form-input" style="width: 200px;">
                        <option>Select Course</option>
                        <option>CS301 - Data Structures</option>
                        <option>CS302 - Web Development</option>
                        <option>CS303 - Database Management</option>
                    </select>
                    <button onclick="uploadGradeFile()" class="submit-button" style="padding: 8px 16px;">📤 Upload Excel</button>
                </div>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Roll No</th>
                            <th>Student Name</th>
                            <th>Continuous Assessment</th>
                            <th>Mid Term</th>
                            <th>End Term</th>
                            <th>Total</th>
                            <th>Grade</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS2021001</td>
                            <td>Rahul Singh</td>
                            <td><input type="number" min="0" max="20" value="15" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="30" value="26" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="50" value="44" style="width: 60px; padding: 4px;"></td>
                            <td>85</td>
                            <td><span class="badge success">A</span></td>
                        </tr>
                        <tr>
                            <td>CS2021002</td>
                            <td>Priya Sharma</td>
                            <td><input type="number" min="0" max="20" value="18" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="30" value="28" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="50" value="46" style="width: 60px; padding: 4px;"></td>
                            <td>92</td>
                            <td><span class="badge success">A</span></td>
                        </tr>
                        <tr>
                            <td>CS2021003</td>
                            <td>Amit Patel</td>
                            <td><input type="number" min="0" max="20" value="14" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="30" value="22" style="width: 60px; padding: 4px;"></td>
                            <td><input type="number" min="0" max="50" value="38" style="width: 60px; padding: 4px;"></td>
                            <td>74</td>
                            <td><span class="badge info">B</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div style="margin-top: 20px; display: flex; gap: 12px;">
                <button class="submit-button" style="padding: 10px 24px; background: #059669;">💾 Save Grades</button>
                <button class="submit-button" style="padding: 10px 24px; background: #6b7280;">❌ Cancel</button>
            </div>
        </div>
    `;
}

function loadAttendanceManagement() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📅 Attendance Management</h1>
                <p>Mark and manage student attendance</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Mark Attendance</h2>
                <div style="display: flex; gap: 12px;">
                    <select class="form-input" style="width: 200px;">
                        <option>Select Course</option>
                        <option>CS301 - Data Structures</option>
                        <option>CS302 - Web Development</option>
                    </select>
                    <input type="date" class="form-input" style="width: 150px;">
                </div>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Roll No</th>
                            <th>Student Name</th>
                            <th>Status</th>
                            <th>Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS2021001</td>
                            <td>Rahul Singh</td>
                            <td>
                                <select class="form-input" style="width: 120px;">
                                    <option selected>Present</option>
                                    <option>Absent</option>
                                    <option>Leave</option>
                                </select>
                            </td>
                            <td><input type="text" placeholder="Add remarks" class="form-input"></td>
                        </tr>
                        <tr>
                            <td>CS2021002</td>
                            <td>Priya Sharma</td>
                            <td>
                                <select class="form-input" style="width: 120px;">
                                    <option selected>Present</option>
                                    <option>Absent</option>
                                    <option>Leave</option>
                                </select>
                            </td>
                            <td><input type="text" placeholder="Add remarks" class="form-input"></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div style="margin-top: 20px;">
                <button class="submit-button" style="padding: 10px 24px; background: #059669;">✓ Submit Attendance</button>
            </div>
        </div>
    `;
}

function loadAssignmentManagement() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>📝 Assignment Management</h1>
                <p>Create and manage assignments</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Create New Assignment</h2>
                <button onclick="createNewAssignment()" class="submit-button" style="padding: 8px 16px;">+ Create Assignment</button>
            </div>

            <form style="display: flex; flex-direction: column; gap: 16px; padding: 20px;">
                <div class="form-group">
                    <label>Course</label>
                    <select class="form-input">
                        <option>Select Course</option>
                        <option>CS301 - Data Structures</option>
                        <option>CS302 - Web Development</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Assignment Title</label>
                    <input type="text" class="form-input" placeholder="Enter assignment title">
                </div>

                <div class="form-group">
                    <label>Description</label>
                    <textarea class="form-input" placeholder="Enter assignment description" rows="4"></textarea>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                    <div class="form-group">
                        <label>Due Date</label>
                        <input type="date" class="form-input">
                    </div>
                    <div class="form-group">
                        <label>Due Time</label>
                        <input type="time" class="form-input">
                    </div>
                </div>

                <div class="form-group">
                    <label>Max Points</label>
                    <input type="number" class="form-input" placeholder="100" min="0">
                </div>

                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="submit-button" style="flex: 1; background: #059669;">📤 Create Assignment</button>
                    <button type="reset" class="submit-button" style="flex: 1; background: #6b7280;">Clear</button>
                </div>
            </form>
        </div>

        <div class="card mt-lg">
            <div class="card-header">
                <h2>Active Assignments</h2>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Course</th>
                            <th>Due Date</th>
                            <th>Submissions</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Project 1: Data Visualization</td>
                            <td>CS301</td>
                            <td>2025-11-10</td>
                            <td>22/28</td>
                            <td><button class="submit-button" style="padding: 4px 12px;">View</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadFacultyCommunication() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>💬 Communication</h1>
                <p>Send messages and announcements to students</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Send Announcement</h2>
                <button onclick="sendNewAnnouncement()" class="submit-button" style="padding: 8px 16px;">+ New Announcement</button>
            </div>

            <form style="display: flex; flex-direction: column; gap: 16px; padding: 20px;">
                <div class="form-group">
                    <label>Select Class</label>
                    <select class="form-input">
                        <option>All Classes</option>
                        <option>CS301 - Data Structures - A</option>
                        <option>CS302 - Web Development - A</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Subject</label>
                    <input type="text" class="form-input" placeholder="Announcement subject">
                </div>

                <div class="form-group">
                    <label>Message</label>
                    <textarea class="form-input" placeholder="Write your announcement here..." rows="6"></textarea>
                </div>

                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="submit-button" style="flex: 1; background: #d97706;">📢 Send Announcement</button>
                    <button type="reset" class="submit-button" style="flex: 1; background: #6b7280;">Clear</button>
                </div>
            </form>
        </div>
    `;
}

function loadStudentsManagement() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>👨‍🎓 Student Management</h1>
                <p>View and manage student information</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Student List</h2>
                <select class="form-input" style="width: 200px;">
                    <option>All Students</option>
                    <option>CS301 Students</option>
                    <option>CS302 Students</option>
                </select>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Roll No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Courses</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS2021001</td>
                            <td>Rahul Singh</td>
                            <td>rahul@student.edu</td>
                            <td>+91-9876543210</td>
                            <td>CS301, CS303</td>
                        </tr>
                        <tr>
                            <td>CS2021002</td>
                            <td>Priya Sharma</td>
                            <td>priya@student.edu</td>
                            <td>+91-9876543211</td>
                            <td>CS302, CS304</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function loadFacultyProfile() {
    const user = JSON.parse(localStorage.getItem('user'));
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <header class="header">
            <div class="header-left">
                <h1>👤 Faculty Profile</h1>
                <p>Manage your profile information</p>
            </div>
        </header>

        <div class="card">
            <div class="card-header">
                <h2>Profile Information</h2>
            </div>

            <form style="display: flex; flex-direction: column; gap: 16px; padding: 20px;">
                <div style="display: grid; grid-template-columns: 200px 1fr; gap: 24px; align-items: start;">
                    <div style="text-align: center;">
                        <div style="width: 180px; height: 180px; background: linear-gradient(135deg, #1e3a8a, #7c3aed); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 60px; margin-bottom: 16px;">
                            👨‍🏫
                        </div>
                        <button type="button" class="submit-button" style="padding: 8px 16px; width: 100%;">Change Photo</button>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" class="form-input" value="${user.name}">
                        </div>

                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" class="form-input" value="${user.email}">
                        </div>

                        <div class="form-group">
                            <label>Department</label>
                            <input type="text" class="form-input" value="Computer Science">
                        </div>

                        <div class="form-group">
                            <label>Specialization</label>
                            <input type="text" class="form-input" value="Data Structures & Algorithms">
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 12px;">
                    <button type="submit" class="submit-button" style="flex: 1;">Save Changes</button>
                    <button type="reset" class="submit-button" style="flex: 1; background: #6b7280;">Cancel</button>
                </div>
            </form>
        </div>
    `;
}

// Utility functions
function addClass() {
    alert('Opening Add Class dialog');
}

function manageClass(id) {
    alert('Managing class ' + id);
}

function viewClass(id) {
    alert('Viewing class ' + id);
}

function editClass(id) {
    alert('Editing class ' + id);
}

function uploadGradeFile() {
    alert('Opening file upload for grades');
}

function createNewAssignment() {
    alert('Creating new assignment');
}

function createAssignment() {
    alert('Redirecting to assignment creation');
}

function markAttendance() {
    alert('Opening attendance marking');
}

function uploadGrades() {
    alert('Opening grade upload');
}

function sendAnnouncement() {
    alert('Opening announcement dialog');
}

function sendNewAnnouncement() {
    alert('Creating new announcement');
}

function viewAllSubmissions() {
    alert('Viewing all submissions');
}

function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    window.location.href = 'index.html';
}