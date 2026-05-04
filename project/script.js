  function login() {
  window.location.href = "home.html";
 return false;
}


function showSection(id) {
 document.querySelectorAll('.section').forEach(section => {
   section.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}


function showSemesters(programName) {
  document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
  document.getElementById('semester-section').classList.add('active');
  document.getElementById('selected-program-title').textContent = `${programName} - Choose a Semester`;

}


function backToPrograms() {
  showSection('home');
}

function goToSemester() {
  window.location.href = "semester.html";
}





function openCoursesModal() {
  coursesModal.style.display = 'block';
  loadCourses();
}
function closeCoursesModal() {
  coursesModal.style.display = 'none';
}

// Load Courses
function loadCourses() {
  fetch('fetch_courses.php')
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector('#coursesTable tbody');
      tbody.innerHTML = '';
      data.forEach(c => {
        tbody.innerHTML += `
          <tr>
            <td>${c.course_name}</td>
            <td>${c.credits}</td>
            <td>${c.description}</td>
          </tr>`;
      });
    });
}

// Insert Course
document.getElementById('insertCourseForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  fetch('insert_course.php', { method: 'POST', body: formData })
    .then(res => res.text())
    .then(msg => {
      if (msg === 'success') {
        loadCourses();
        this.reset();
      } else {
        alert('Error inserting course');
      }
    });
});
