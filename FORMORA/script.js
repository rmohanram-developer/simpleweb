const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        age: document.getElementById("age").value,

        course: document.getElementById("course").value

    };

    if (!student.name || !student.email ||
        !student.age || !student.course) {

        document.getElementById("errorMessage").textContent =
            "Please fill all the fields.";

        return;
    }

    try {

        localStorage.setItem(
            "formoraStudent",
            JSON.stringify(student)
        );

        window.location.href = "success.html";

    } catch (error) {

        document.getElementById("errorMessage").textContent =
            "Unable to save data in this browser.";

    }

});