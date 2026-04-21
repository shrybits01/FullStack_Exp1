let id = null;

// 1️⃣ Read ID from URL
const params = new URLSearchParams(window.location.search);
 id = params.get("id");

if (!id) {
    alert("No student ID provided");
    window.location.href = "/dashboard";
}

// 2️⃣ Fetch existing student data
fetch(`/api/students/${id}`)
    .then(res => {
        if (!res.ok) throw new Error("Student not found");
        return res.json();
    })
    .then(s => {
        // 🔒 Read-only fields
        document.getElementById("name").value = s.name;
        document.getElementById("fatherName").value = s.fatherName;
        document.getElementById("dateOfBirth").value = s.dateOfBirth ?? "";

        // ✏️ Editable fields
        document.getElementById("age").value = s.age;
        document.getElementById("contactNo").value = s.contactNo ?? "";
        document.getElementById("gender").value = s.gender;
        document.getElementById("email").value = s.email ?? "";
        document.getElementById("additionalComment").value = s.additionalComment ?? "";

        // Address
        if (s.address) {
            document.getElementById("houseNo").value = s.address.houseNo ?? "";
            document.getElementById("pinCode").value = s.address.pinCode ?? "";
            document.getElementById("village").value = s.address.village ?? "";
            document.getElementById("district").value = s.address.district ?? "";
            document.getElementById("state").value = s.address.state ?? "";
            document.getElementById("country").value = s.address.country ?? "";
        }
    })
    .catch(err => {
        alert("Student not found");
        window.location.href = "/viewStudentSearch";
    });

// 3️⃣ Handle update submit
    document.getElementById("updateForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const updatedStudent = {
        age: document.getElementById("age").value,
        contactNo: document.getElementById("contactNo").value,
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value,
        additionalComment: document.getElementById("additionalComment").value,

        address: {
            houseNo: document.getElementById("houseNo").value,
            pinCode: document.getElementById("pinCode").value,
            village: document.getElementById("village").value,
            district: document.getElementById("district").value,
            state: document.getElementById("state").value,
            country: document.getElementById("country").value
        }
    };

    fetch(`/api/students/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedStudent)
    })
    .then(res => {
        if (!res.ok) throw new Error("Update failed");
        alert("Student updated successfully");
       // window.location.href = `/viewStudent?id=${id}`;
        window.location.href = "/success";
    })
    .catch(() => alert("Error updating student"));
});

// 4️⃣ Back button
function goDashboard() {
    window.location.href = "/dashboard";
}
