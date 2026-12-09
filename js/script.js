 let students = JSON.parse(localStorage.getItem("students")) || [];

function renderStudents() {
    let tbody = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    tbody.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search) ||
            student.course.toLowerCase().includes(search)
        ) {
            tbody.innerHTML += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                    <td>
                        <button onclick="editStudent(${index})">Edit</button>
                        <button onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
        }
    });

    document.getElementById("total").innerText = students.length;

    localStorage.setItem("students", JSON.stringify(students));
}

document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value.trim();

    if (!name || !email || !course) {
        alert("Please fill all fields");
        return;
    }

    students.push({ name, email, course });

    this.reset();
    renderStudents();
});

function deleteStudent(index) {
    students.splice(index, 1);
    renderStudents();
}

function editStudent(index) {
    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    students.splice(index, 1);
    renderStudents();
}

document.getElementById("search").addEventListener("input", renderStudents);

renderStudents();
