function searchStudent() {
    const id = document.getElementById("studentId").value.trim();
    const error = document.getElementById("error");

    error.innerText = "";

    if (!id) {
        error.innerText = "Please enter student ID";
        return;
    }

    // 🔍 Check if student exists first
    fetch(`/api/students/${id}`)
        .then(res => {
            if (res.ok) {
                // ✅ Student exists → redirect
                window.location.href = `/viewStudent?id=${id}`;
            } else {
                // ❌ Student not found → stay on page
                error.innerText = "Student not found";
            }
        })
        .catch(() => {
            error.innerText = "Error checking student";
        });
}

function goDashboard() {
    window.location.href = "/dashboard";
}
