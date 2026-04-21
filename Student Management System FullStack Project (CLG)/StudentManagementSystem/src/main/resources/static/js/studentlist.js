const tbody = document.getElementById("studentTableBody");
const totalCountEl = document.getElementById("totalCount");

// Example: fetch from backend later
fetch("/api/students")   // adjust API if needed
    .then(response => response.json())
    .then(students => {

        // ✅ update total count
        totalCountEl.innerText = "Total Students: " + students.length;

        // clear table
        tbody.innerHTML = "";

        students.forEach(s => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.gender}</td>
                <td>${s.address ? s.address.country : "-"}</td>
                <td>
                    <button class="btn view" onclick="viewStudent(${s.id})">View</button>
                    <button class="btn update" onclick="updateStudent(${s.id})">Update</button>
                    <button class="btn delete" onclick="deleteStudent(${s.id})">Delete</button>
                </td>
            `;

            tbody.appendChild(row);
        });
    })
    .catch(err => {
        console.error("Error loading students", err);
        totalCountEl.innerText = "Total Students: 0";
    });

function viewStudent(id) {
    window.location.href = `/viewStudent?id=${id}`;
}

function updateStudent(id) {
    window.location.href = `/update?id=${id}`;
}

function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        fetch(`/api/students/${id}`, {
            method: "DELETE"
        }).then(() => {
            alert("Student deleted Successfully");
            window.location.href = "/success";
        });
    }
}
