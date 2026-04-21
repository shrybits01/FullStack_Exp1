let currentId = null;

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Since this page is opened only after validation,
// we directly fetch without "not found" handling
fetch(`/api/students/${id}`)
    .then(res => res.json())
    .then(s => {
        currentId = s.id;

        document.getElementById("sid").innerText = s.id;
        document.getElementById("name").innerText = s.name;
        document.getElementById("father").innerText = s.fatherName;
        document.getElementById("age").innerText = s.age;
        document.getElementById("dob").innerText = s.dateOfBirth ?? "-";
        document.getElementById("gender").innerText = s.gender;
        document.getElementById("contact").innerText = s.contactNo;
        document.getElementById("email").innerText = s.email;
        document.getElementById("comment").innerText = s.additionalComment ?? "-";

        if (s.address) {
            document.getElementById("house").innerText = s.address.houseNo ?? "-";
            document.getElementById("pin").innerText = s.address.pinCode ?? "-";
            document.getElementById("village").innerText = s.address.village ?? "-";
            document.getElementById("district").innerText = s.address.district ?? "-";
            document.getElementById("state").innerText = s.address.state ?? "-";
            document.getElementById("country").innerText = s.address.country ?? "-";
        }
    });

function deleteStudent() {
    if (confirm("Delete this student?")) {
        fetch(`/api/students/${currentId}`, { method: "DELETE" })
            .then(() => {
                alert("Student deleted Successfully");
                window.location.href = "/success";
            });
    }
}

function updateStudent() {
    window.location.href = `/update?id=${currentId}`;
}

function goDashboard() {
    window.location.href = "/dashboard";
}
