// Fetch and display students
function fetchStudents() {
  fetch("/students")
    .then(res => res.json())
    .then(data => {
      const ul = document.getElementById("studentList");
      ul.innerHTML = "";

      data.forEach(s => {
        const li = document.createElement("li");
        li.textContent = `${s.id}. ${s.name} - ${s.grade || "N/A"}`;

        // Add delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteStudent(s.id);

        li.appendChild(delBtn);
        ul.appendChild(li);
      });
    });
}

// Add a new student
function addStudent() {
  const name = document.getElementById("name").value;
  const grade = document.getElementById("grade").value;

  if (!name || !grade) {
    alert("Please enter both name and grade!");
    return;
  }

  fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, grade })
  })
    .then(res => res.json())
    .then(() => {
      fetchStudents();
      document.getElementById("name").value = "";
      document.getElementById("grade").value = "";
    });
}

// Delete student
function deleteStudent(id) {
  fetch(`/delete/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => fetchStudents());
}

// Load students on page load
fetchStudents();
